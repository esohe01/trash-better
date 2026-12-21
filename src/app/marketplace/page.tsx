import Link from "next/link";
import { Suspense } from "react";
import { SearchX } from "lucide-react";
import { ListingCard } from "@/components/ui";
import { listingCategories, sampleListings, type ListingCategory, type ListingUnit } from "@/data/sample-listings";
import { filterListings, type ListingSort } from "@/lib/filter-listings";
import { CategoryTile } from "@/components/ui";
import { MarketplaceActiveFilters, MarketplaceFilters, type MarketplaceFilterValues } from "@/components/marketplace/marketplace-filters";
import { SiteFooter } from "@/components/sections/site-footer";

const pageSize = 12;
const categoryImages: Record<ListingCategory, string | undefined> = {
  "Plastic bottles": "/images/cat-plastic-bottles.webp",
  "Aluminium cans": "/images/cat-aluminium-cans.webp",
  "Paper & cardboard": "/images/cat-paper-cardboard.webp",
  "Glass bottles": "/images/cat-glass-bottles.webp",
  "Plastic containers": "/images/cat-plastic-containers.webp",
  "Tin cans": "/images/cat-tin-cans.webp",
  "Scrap metal": undefined,
};

type SearchParams = Promise<{ page?: string; category?: string | string[]; state?: string; priceType?: "fixed" | "negotiable"; minQuantity?: string; minUnit?: string; q?: string; sort?: ListingSort }>;

async function MarketplaceResults({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const currentPage = Math.max(1, Number(params.page) || 1);
  const categories = params.category ? (Array.isArray(params.category) ? params.category : [params.category]) : [];
  const units: ListingUnit[] = ["kg", "tonne", "piece", "bag", "bundle"];
  const minQuantity = params.minQuantity && Number.isFinite(Number(params.minQuantity)) ? Number(params.minQuantity) : undefined;
  const filters = { categories, state: params.state || undefined, priceType: params.priceType, minQuantity, minUnit: units.find((unit) => unit === params.minUnit), q: params.q, sort: params.sort } as const;
  const filteredListings = filterListings(sampleListings, filters);
  const listings = filteredListings.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const pageCount = Math.max(1, Math.ceil(filteredListings.length / pageSize));
  const pageHref = (page: number) => {
    const query = new URLSearchParams();
    categories.forEach((category) => query.append("category", category));
    if (params.state) query.set("state", params.state);
    if (params.priceType) query.set("priceType", params.priceType);
    if (params.minQuantity) query.set("minQuantity", params.minQuantity);
    if (params.minUnit) query.set("minUnit", params.minUnit);
    if (params.q) query.set("q", params.q);
    if (params.sort && params.sort !== "newest") query.set("sort", params.sort);
    query.set("page", String(page));
    return `/marketplace?${query}`;
  };

  return <>
    <div className="marketplace-results-heading"><h2>Sample materials</h2><p>{filteredListings.length} sample listings · Page {currentPage} of {pageCount}</p></div>
    {filteredListings.length ? <div className="marketplace-grid">{listings.map((item) => <ListingCard key={item.id} title={item.title} category={item.category} image={item.image} href={`/marketplace/${item.id}`} sample={item.isSample} quantity={`${item.quantity} ${item.unit}`} negotiable={item.priceType === "negotiable"} price={item.pricePerUnit ? `₦${item.pricePerUnit.toLocaleString("en-NG")} / ${item.unit}` : "Negotiable"} location={item.city} sellerType={item.sellerType} sellerName={item.sellerName} />)}</div> : <section className="marketplace-empty" aria-labelledby="marketplace-empty-title"><div className="marketplace-empty__icon" aria-hidden="true"><SearchX size={56} /></div><h2 id="marketplace-empty-title">No materials match these filters</h2><p>Try clearing a filter or searching for another material.</p><Link className="ui-button ui-button--primary" href="/marketplace">Clear filters</Link></section>}
    {filteredListings.length ? <nav className="marketplace-pagination" aria-label="Sample listings pages">
      {currentPage > 1 ? <Link className="ui-button ui-button--secondary" href={pageHref(currentPage - 1)}>Previous</Link> : <span />}
      <span>Page {currentPage} of {pageCount}</span>
      {currentPage < pageCount ? <Link className="ui-button ui-button--primary" href={pageHref(currentPage + 1)}>Load more listings</Link> : <span />}
    </nav> : null}
  </>;
}

async function MarketplaceControls({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const categories = params.category ? (Array.isArray(params.category) ? params.category : [params.category]) : [];
  const sort: ListingSort = params.sort === "quantity-desc" || params.sort === "price-asc" ? params.sort : "newest";
  const values: MarketplaceFilterValues = { categories, state: params.state, priceType: params.priceType, minQuantity: params.minQuantity, minUnit: params.minUnit, q: params.q, sort };
  return <aside className="marketplace-sidebar" aria-label="Marketplace filters"><MarketplaceFilters values={values} /></aside>;
}

async function MarketplaceActiveFilterBar({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const categories = params.category ? (Array.isArray(params.category) ? params.category : [params.category]) : [];
  const sort: ListingSort = params.sort === "quantity-desc" || params.sort === "price-asc" ? params.sort : "newest";
  const values: MarketplaceFilterValues = { categories, state: params.state, priceType: params.priceType, minQuantity: params.minQuantity, minUnit: params.minUnit, q: params.q, sort };
  return <MarketplaceActiveFilters values={values} />;
}

export default function MarketplacePage({ searchParams }: { searchParams: SearchParams }) {
  return <><main className="marketplace-page">
    <header className="marketplace-heading">
      <p className="marketplace-eyebrow">Browse sample listings</p>
      <h1>Find materials to give a better destination.</h1>
      <p>Compare sample materials, quantities and asking prices. Contact the seller to discuss details.</p>
    </header>
    <section className="marketplace-category-strip" aria-label="Browse by material category">{listingCategories.map((category) => <CategoryTile key={category} title={category} image={categoryImages[category]} missing={!categoryImages[category]} href={`/marketplace?category=${encodeURIComponent(category)}`} />)}</section>
    <Suspense fallback={<div className="marketplace-results-loading" role="status">Loading filters and sample listings…</div>}>
      <div className="marketplace-layout">
        <MarketplaceControls searchParams={searchParams} />
        <section className="marketplace-content" aria-label="Marketplace results"><MarketplaceActiveFilterBar searchParams={searchParams} /><MarketplaceResults searchParams={searchParams} /></section>
      </div>
    </Suspense>
  </main><SiteFooter /></>;
}
