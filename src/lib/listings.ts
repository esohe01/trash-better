import "server-only";
import { asc, eq } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import type { ListingCategory, ListingUnit, SellerType } from "@/data/sample-listings";
import { listingImages, listings, materialCategories, users } from "@/db/schema";
import { env } from "@/lib/env";
import { filterListings, type ListingFilters } from "@/lib/filter-listings";
import { readSellerPhoneForSignedInUser } from "@/lib/listing-contact-access";

const db = drizzle(neon(env.DATABASE_URL));

export type MarketplaceListing = {
  id: string;
  title: string;
  category: ListingCategory;
  quantity: number;
  unit: ListingUnit;
  priceType: "fixed" | "negotiable";
  pricePerUnit?: number;
  state: string;
  city: string;
  description: string;
  sellerName: string;
  sellerType: SellerType;
  image?: string;
  imageAlt?: string;
  imageObjectPosition?: string;
  createdAt: string;
  isSample: boolean;
};

async function readActiveListings(): Promise<MarketplaceListing[]> {
  const rows = await db
    .select({
      id: listings.id,
      title: listings.title,
      category: materialCategories.name,
      quantity: listings.quantity,
      unit: listings.unit,
      pricePerUnitKobo: listings.pricePerUnitKobo,
      isNegotiable: listings.isNegotiable,
      state: listings.state,
      city: listings.city,
      description: listings.description,
      sellerName: users.fullName,
      sellerType: listings.sellerType,
      image: listingImages.storageKey,
      imageAlt: listingImages.altText,
      createdAt: listings.createdAt,
      isSample: listings.isSample,
    })
    .from(listings)
    .innerJoin(materialCategories, eq(listings.categoryId, materialCategories.id))
    .innerJoin(users, eq(listings.sellerId, users.id))
    .leftJoin(listingImages, eq(listings.id, listingImages.listingId))
    .where(eq(listings.status, "active"))
    .orderBy(asc(listings.createdAt), asc(listings.id));

  const byId = new Map<string, MarketplaceListing>();
  for (const row of rows) {
    if (!byId.has(row.id)) {
      byId.set(row.id, {
        id: row.id,
        title: row.title,
        category: row.category as ListingCategory,
        quantity: Number(row.quantity),
        unit: row.unit,
        priceType: row.isNegotiable ? "negotiable" : "fixed",
        ...(row.pricePerUnitKobo === null ? {} : { pricePerUnit: row.pricePerUnitKobo / 100 }),
        state: row.state,
        city: row.city,
        description: row.description,
        sellerName: row.isSample ? "Sample seller" : row.sellerName,
        sellerType: row.sellerType,
        ...(row.image ? { image: row.image } : {}),
        ...(row.imageAlt ? { imageAlt: row.imageAlt } : {}),
        ...(row.image === "/images/sample-glass-bottles-reusable.webp" ? { imageObjectPosition: "center 65%" } : {}),
        ...(row.image === "/images/sample-pet-bottles-cage.webp" ? { imageObjectPosition: "center 40%" } : {}),
        createdAt: row.createdAt.toISOString(),
        isSample: row.isSample,
      });
    }
  }
  return [...byId.values()];
}

export async function getListings(filters: ListingFilters = {}): Promise<MarketplaceListing[]> {
  return filterListings(await readActiveListings(), filters);
}

export async function getListingById(id: string): Promise<MarketplaceListing | undefined> {
  return (await readActiveListings()).find((listing) => listing.id === id);
}

export async function getListingSellerPhone(id: string, isSignedIn: boolean): Promise<string | null> {
  return readSellerPhoneForSignedInUser(isSignedIn, async () => {
    const [seller] = await db
      .select({ phone: users.phone })
      .from(listings)
      .innerJoin(users, eq(listings.sellerId, users.id))
      .where(eq(listings.id, id))
      .limit(1);
    return seller?.phone ?? null;
  });
}
