import { describe, expect, it } from "vitest";
import { sampleListings } from "@/data/sample-listings";
import { filterListings } from "@/lib/filter-listings";

describe("filterListings", () => {
  it("filters by category", () => {
    expect(filterListings(sampleListings, { categories: ["Glass bottles"] }).every((item) => item.category === "Glass bottles")).toBe(true);
  });

  it("filters by state", () => {
    expect(filterListings(sampleListings, { state: "Lagos" }).map((item) => item.state)).toEqual(["Lagos"]);
  });

  it("filters by price type", () => {
    expect(filterListings(sampleListings, { priceType: "negotiable" }).every((item) => item.priceType === "negotiable")).toBe(true);
  });

  it("filters by minimum quantity and its unit without converting units", () => {
    expect(filterListings(sampleListings, { minQuantity: 200, minUnit: "kg" }).every((item) => item.unit === "kg" && item.quantity >= 200)).toBe(true);
  });

  it("searches listing titles case-insensitively", () => {
    expect(filterListings(sampleListings, { q: "pet" }).every((item) => item.title.toLowerCase().includes("pet"))).toBe(true);
  });

  it("combines all filters", () => {
    const result = filterListings(sampleListings, { categories: ["Plastic bottles"], state: "Lagos", priceType: "fixed", minQuantity: 200, minUnit: "kg", q: "clear PET", sort: "quantity-desc" });
    expect(result.map((item) => item.id)).toEqual(["sample-01"]);
  });

  it("returns no results when filters do not match", () => {
    expect(filterListings(sampleListings, { q: "unlisted material name" })).toEqual([]);
  });

  it("sorts by newest, quantity and fixed price", () => {
    const newest = filterListings(sampleListings, { sort: "newest" });
    const quantity = filterListings(sampleListings, { sort: "quantity-desc" });
    const price = filterListings(sampleListings, { sort: "price-asc" });
    expect(newest[0].id).toBe("sample-01");
    expect(quantity[0].quantity).toBeGreaterThanOrEqual(quantity[1].quantity);
    expect(price[0].pricePerUnit).toBeLessThanOrEqual(price[1].pricePerUnit ?? Number.POSITIVE_INFINITY);
  });
});
