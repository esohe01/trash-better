import Link from "next/link";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { ListingCard } from "@/components/ui";
import { listingCategories, nigerianStates, sampleListings, type ListingUnit } from "@/data/sample-listings";
import { filterListings, type ListingSort } from "@/lib/filter-listings";

const pageSize = 12;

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

  return <>
    <div className="marketplace-results-heading"><h2>Sample materials</h2><p>{filteredListings.length} sample listings · Page {currentPage} of {pageCount}</p></div>
    <div className="marketplace-grid">{listings.map((item) => <ListingCard key={item.id} title={item.title} category={item.category} image={item.image} href={`/marketplace/${item.id}`} sample={item.isSample} quantity={`${item.quantity} ${item.unit}`} negotiable={item.priceType === "negotiable"} price={item.pricePerUnit ? `₦${item.pricePerUnit.toLocaleString("en-NG")} / ${item.unit}` : "Negotiable"} location={item.city} sellerType={item.sellerType} sellerName={item.sellerName} />)}</div>
    <nav className="marketplace-pagination" aria-label="Sample listings pages">
      {currentPage > 1 ? <Link className="ui-button ui-button--secondary" href={`/marketplace?page=${currentPage - 1}`}>Previous</Link> : <span />}
      <span>Page {currentPage} of {pageCount}</span>
      {currentPage < pageCount ? <Link className="ui-button ui-button--primary" href={`/marketplace?page=${currentPage + 1}`}>Load more listings</Link> : <span />}
    </nav>
  </>;
}

async function MarketplaceFilterForm({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const categories = params.category ? (Array.isArray(params.category) ? params.category : [params.category]) : [];
  const units: ListingUnit[] = ["kg", "tonne", "piece", "bag", "bundle"];
  return <form className="marketplace-filter-bar" action="/marketplace" role="search">
    <label className="marketplace-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Search materials</span><input name="q" placeholder="Search materials" defaultValue={params.q} /></label>
    <div className="marketplace-filter-controls">
      <fieldset className="marketplace-category-options"><legend>Material category</legend>{listingCategories.map((category) => <label key={category}><input type="checkbox" name="category" value={category} defaultChecked={categories.includes(category)} />{category}</label>)}</fieldset>
      <label>State<select name="state" defaultValue={params.state ?? ""}><option value="">All states</option>{nigerianStates.map((state) => <option key={state}>{state}</option>)}</select></label>
      <label>Price type<select name="priceType" defaultValue={params.priceType ?? ""}><option value="">Any price type</option><option value="fixed">Fixed</option><option value="negotiable">Negotiable</option></select></label>
      <label>Minimum quantity<input type="number" name="minQuantity" min="0" step="any" inputMode="decimal" defaultValue={params.minQuantity} placeholder="Any" /></label>
      <label>Unit<select name="minUnit" defaultValue={params.minUnit ?? "kg"}>{units.map((unit) => <option key={unit}>{unit}</option>)}</select></label>
      <label>Sort by<select name="sort" defaultValue={params.sort ?? "newest"}><option value="newest">Newest</option><option value="quantity-desc">Quantity high to low</option><option value="price-asc">Price low to high</option></select></label>
    </div>
    <div className="marketplace-filter-actions"><button className="ui-button ui-button--primary" type="submit">Apply filters</button><Link href="/marketplace" className="marketplace-clear">Clear filters</Link></div>
  </form>;
}

export default function MarketplacePage({ searchParams }: { searchParams: SearchParams }) {
  return <main className="marketplace-page">
    <header className="marketplace-heading">
      <p className="marketplace-eyebrow">Browse sample listings</p>
      <h1>Find materials to give a better destination.</h1>
      <p>Compare sample materials, quantities and asking prices. Contact the seller to discuss details.</p>
    </header>
    <Suspense fallback={<div className="marketplace-results-loading" role="status">Loading filters and sample listings…</div>}>
      <MarketplaceFilterForm searchParams={searchParams} />
      <MarketplaceResults searchParams={searchParams} />
    </Suspense>
  </main>;
}
