import { createHash } from "node:crypto";
import { loadEnvConfig } from "@next/env";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { listingCategories, sampleListings } from "../src/data/sample-listings";
import { listingImages, listings, materialCategories, users } from "../src/db/schema";

loadEnvConfig(process.cwd());

const envResult = z.object({ DATABASE_URL: z.url() }).safeParse({ DATABASE_URL: process.env.DATABASE_URL });
if (!envResult.success) {
  throw new Error("Invalid server environment: DATABASE_URL must be a PostgreSQL connection URL.");
}

const databaseUrl = new URL(envResult.data.DATABASE_URL);
if (databaseUrl.protocol !== "postgres:" && databaseUrl.protocol !== "postgresql:") {
  throw new Error("Invalid server environment: DATABASE_URL must be a PostgreSQL connection URL.");
}

const db = drizzle(neon(envResult.data.DATABASE_URL));

function stableUuid(key: string): string {
  const hex = createHash("sha256").update(`trash-better:${key}`).digest("hex").slice(0, 32).split("");
  hex[12] = "5";
  hex[16] = ((Number.parseInt(hex[16], 16) & 0x3) | 0x8).toString(16);
  return `${hex.slice(0, 8).join("")}-${hex.slice(8, 12).join("")}-${hex.slice(12, 16).join("")}-${hex.slice(16, 20).join("")}-${hex.slice(20).join("")}`;
}

function categorySlug(name: string): string {
  return name
    .toLowerCase()
    .replaceAll("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function seed(): Promise<void> {
  const sampleSellerId = stableUuid("sample-seller");
  await db
    .insert(users)
    .values({
      id: sampleSellerId,
      email: "sample-seller@trash-better.invalid",
      fullName: "Sample seller",
      isSample: true,
    })
    .onConflictDoUpdate({
      target: users.email,
      set: { fullName: "Sample seller", isSample: true, updatedAt: new Date() },
    });

  const categoryRows = await db
    .insert(materialCategories)
    .values(listingCategories.map((name) => ({ id: stableUuid(`category:${name}`), name, slug: categorySlug(name) })))
    .onConflictDoUpdate({ target: materialCategories.slug, set: { name: sql`excluded.name` } })
    .returning({ id: materialCategories.id, slug: materialCategories.slug });
  const categoryIdByName = new Map(
    categoryRows.map((row) => [listingCategories.find((name) => categorySlug(name) === row.slug) ?? "", row.id]),
  );

  const listingRows = sampleListings.map((listing) => {
    const categoryId = categoryIdByName.get(listing.category);
    if (!categoryId) throw new Error("Sample category seed did not return all expected categories.");

    return {
      id: stableUuid(`listing:${listing.id}`),
      sellerId: sampleSellerId,
      categoryId,
      title: listing.title,
      quantity: listing.quantity,
      unit: listing.unit,
      pricePerUnitKobo:
        listing.priceType === "fixed" && listing.pricePerUnit !== undefined
          ? Math.round(listing.pricePerUnit * 100)
          : null,
      isNegotiable: listing.priceType === "negotiable",
      status: "active" as const,
      state: listing.state,
      city: listing.city,
      description: listing.description,
      sellerType: listing.sellerType,
      isSample: true,
      createdAt: new Date(listing.createdAt),
      updatedAt: new Date(listing.createdAt),
    };
  });

  await db
    .insert(listings)
    .values(listingRows)
    .onConflictDoUpdate({
      target: listings.id,
      set: {
        sellerId: sql`excluded.seller_id`,
        categoryId: sql`excluded.category_id`,
        title: sql`excluded.title`,
        quantity: sql`excluded.quantity`,
        unit: sql`excluded.unit`,
        pricePerUnitKobo: sql`excluded.price_per_unit_kobo`,
        isNegotiable: sql`excluded.is_negotiable`,
        status: sql`excluded.status`,
        state: sql`excluded.state`,
        city: sql`excluded.city`,
        description: sql`excluded.description`,
        sellerType: sql`excluded.seller_type`,
        isSample: sql`excluded.is_sample`,
        createdAt: sql`excluded.created_at`,
        updatedAt: sql`excluded.updated_at`,
      },
    });

  const imageRows = sampleListings.flatMap((listing) =>
    listing.image
      ? [{
          id: stableUuid(`listing-image:${listing.id}:0`),
          listingId: stableUuid(`listing:${listing.id}`),
          storageKey: listing.image,
          altText: listing.imageAlt ?? `${listing.title} sample photo`,
          position: 0,
        }]
      : [],
  );
  if (imageRows.length) {
    await db
      .insert(listingImages)
      .values(imageRows)
      .onConflictDoUpdate({
        target: listingImages.id,
        set: {
          listingId: sql`excluded.listing_id`,
          storageKey: sql`excluded.storage_key`,
          altText: sql`excluded.alt_text`,
          position: sql`excluded.position`,
        },
      });
  }

  console.info(`Seed complete: ${listingCategories.length} categories, ${listingRows.length} sample listings, ${imageRows.length} sample listing images.`);
}

void seed().catch(() => {
  console.error("Database seed failed. Connection details were suppressed.");
  process.exitCode = 1;
});
