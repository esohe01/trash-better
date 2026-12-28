import { loadEnvConfig } from "@next/env";
import { neon } from "@neondatabase/serverless";
import { and, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { listings, materialCategories, users } from "@/db/schema";

loadEnvConfig(process.cwd());

const integrationEnabled = process.env.RUN_DATABASE_INTEGRATION === "true";
const databaseUrl = process.env.DATABASE_URL;
const db = integrationEnabled && databaseUrl ? drizzle(neon(databaseUrl)) : null;

describe.skipIf(!integrationEnabled)("listing database constraints", () => {
  it("rejects a listing with a fixed price and is_negotiable true", async () => {
    if (!db) throw new Error("Database integration test requires DATABASE_URL.");

    const [seller] = await db.select({ id: users.id }).from(users).where(eq(users.isSample, true)).limit(1);
    const [category] = await db.select({ id: materialCategories.id }).from(materialCategories).where(eq(materialCategories.name, "Plastic bottles")).limit(1);
    if (!seller || !category) throw new Error("Seed the Neon database before running the constraint integration test.");

    const listingId = randomUUID();
    try {
      await db.insert(listings).values({
        id: listingId,
        sellerId: seller.id,
        categoryId: category.id,
        title: "Constraint integration test",
        quantity: 1,
        unit: "kg",
        pricePerUnitKobo: 100,
        isNegotiable: true,
        status: "draft",
        state: "Lagos",
        city: "Ikeja",
        description: "Temporary database constraint test row.",
        sellerType: "Individual",
        isSample: true,
      });
      throw new Error("The database accepted a listing with both a fixed price and negotiable status.");
    } catch (error) {
      const databaseError = error as { code?: string; constraint?: string };
      expect(databaseError.code).toBe("23514");
      expect(databaseError.constraint).toBe("listings_price_negotiable_check");
    } finally {
      await db.delete(listings).where(and(eq(listings.id, listingId), eq(listings.title, "Constraint integration test")));
    }
  });
});
