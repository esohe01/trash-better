import Link from "next/link";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { ListingCard } from "@/components/ui";
import { sampleListings } from "@/data/sample-listings";

const pageSize = 12;

async function MarketplaceResults({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const params = await searchParams;
  const currentPage = Math.max(1, Number(params.page) || 1);
  const listings = sampleListings.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const pageCount = Math.ceil(sampleListings.length / pageSize);

  return <>
    <div className="marketplace-results-heading"><h2>Sample materials</h2><p>{sampleListings.length} sample listings · Page {currentPage} of {pageCount}</p></div>
    <div className="marketplace-grid">{listings.map((item) => <ListingCard key={item.id} title={item.title} category={item.category} image={item.image} href={`/marketplace/${item.id}`} sample={item.isSample} quantity={`${item.quantity} ${item.unit}`} negotiable={item.priceType === "negotiable"} price={item.pricePerUnit ? `₦${item.pricePerUnit.toLocaleString("en-NG")} / ${item.unit}` : "Negotiable"} location={item.city} sellerType={item.sellerType} sellerName={item.sellerName} />)}</div>
    <nav className="marketplace-pagination" aria-label="Sample listings pages">
      {currentPage > 1 ? <Link className="ui-button ui-button--secondary" href={`/marketplace?page=${currentPage - 1}`}>Previous</Link> : <span />}
      <span>Page {currentPage} of {pageCount}</span>
      {currentPage < pageCount ? <Link className="ui-button ui-button--primary" href={`/marketplace?page=${currentPage + 1}`}>Load more listings</Link> : <span />}
    </nav>
  </>;
}

export default function MarketplacePage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return <main className="marketplace-page">
    <header className="marketplace-heading">
      <p className="marketplace-eyebrow">Browse sample listings</p>
      <h1>Find materials to give a better destination.</h1>
      <p>Compare sample materials, quantities and asking prices. Contact the seller to discuss details.</p>
    </header>
    <form className="marketplace-filter-bar" action="/marketplace" role="search">
      <label className="marketplace-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Search materials</span><input name="q" placeholder="Search materials" /></label>
      <button className="ui-button ui-button--secondary" type="submit">Search</button>
      <span className="marketplace-filter-note">Filters will be available in the next update.</span>
    </form>
    <Suspense fallback={<div className="marketplace-results-loading" role="status">Loading sample listings…</div>}><MarketplaceResults searchParams={searchParams} /></Suspense>
  </main>;
}
