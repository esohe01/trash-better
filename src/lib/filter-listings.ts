import type { ListingUnit } from "@/data/sample-listings";

export type FilterableListing = {
  id: string;
  title: string;
  category: string;
  quantity: number;
  unit: ListingUnit;
  priceType: "fixed" | "negotiable";
  pricePerUnit?: number;
  state: string;
  createdAt: string;
};

export type ListingSort = "newest" | "quantity-desc" | "price-asc";

export type ListingFilters = {
  categories?: readonly string[];
  state?: string;
  priceType?: "fixed" | "negotiable";
  minQuantity?: number;
  minUnit?: ListingUnit;
  q?: string;
  sort?: ListingSort;
};

export function filterListings<T extends FilterableListing>(listings: readonly T[], filters: ListingFilters): T[] {
  const search = filters.q?.trim().toLocaleLowerCase();
  const filtered = listings.filter((item) => {
    if (filters.categories?.length && !filters.categories.includes(item.category)) return false;
    if (filters.state && item.state !== filters.state) return false;
    if (filters.priceType && item.priceType !== filters.priceType) return false;
    if (filters.minQuantity !== undefined && filters.minQuantity > 0) {
      if (filters.minUnit && item.unit !== filters.minUnit) return false;
      if (item.quantity < filters.minQuantity) return false;
    }
    if (search && !item.title.toLocaleLowerCase().includes(search)) return false;
    return true;
  });

  switch (filters.sort ?? "newest") {
    case "quantity-desc":
      return filtered.sort((a, b) => b.quantity - a.quantity || a.id.localeCompare(b.id));
    case "price-asc":
      return filtered.sort((a, b) => (a.pricePerUnit ?? Number.POSITIVE_INFINITY) - (b.pricePerUnit ?? Number.POSITIVE_INFINITY) || a.id.localeCompare(b.id));
    default:
      return filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt) || a.id.localeCompare(b.id));
  }
}
