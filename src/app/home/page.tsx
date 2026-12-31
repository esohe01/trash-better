import Link from "next/link";
import { and, desc, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { ArrowRight, Boxes, Building2, ListPlus, MessageCircle, Search } from "lucide-react";
import { HomeGreeting } from "@/components/home/home-greeting";
import { CategoryTile, ListingCard, MaterialPlaceholder } from "@/components/ui";
import { categoryReferenceImages, listingCategories } from "@/data/sample-listings";
import { db } from "@/db/client";
import { businessProfiles, listings, materialCategories } from "@/db/schema";
import { getSession } from "@/lib/session";

export const metadata = { title: "Home — Trash Better" };
export const instant = false;

const categorySlugs: Record<(typeof listingCategories)[number], string> = {
  "Plastic bottles": "plastic-bottles",
  "Aluminium cans": "aluminium-cans",
  "Paper & cardboard": "paper-cardboard",
  "Glass bottles": "glass-bottles",
  "Plastic containers": "plastic-containers",
  "Tin cans": "tin-cans",
  "Scrap metal": "scrap-metal",
};

export default async function HomePage() {
  const session = await getSession();
  if (!session) redirect("/sign-in?next=/home");

  const [business] = await db.select({ id: businessProfiles.id }).from(businessProfiles).where(eq(businessProfiles.userId, session.user.id)).limit(1);
  const [firstListing] = await db.select({ id: listings.id }).from(listings).where(and(eq(listings.sellerId, session.user.id), eq(listings.isSample, false), eq(listings.status, "active"))).limit(1);
  const myListings = await db.select({
    id: listings.id,
    title: listings.title,
    category: materialCategories.name,
    quantity: listings.quantity,
    unit: listings.unit,
    pricePerUnitKobo: listings.pricePerUnitKobo,
    isNegotiable: listings.isNegotiable,
    state: listings.state,
    city: listings.city,
    sellerType: listings.sellerType,
    status: listings.status,
  }).from(listings).innerJoin(materialCategories, eq(listings.categoryId, materialCategories.id))
    .where(and(eq(listings.sellerId, session.user.id), eq(listings.isSample, false)))
    .orderBy(desc(listings.createdAt)).limit(4);
  const quickActions = [
    { label: "List materials", href: "/sell", icon: ListPlus, primary: true },
    { label: "Browse materials", href: "/marketplace", icon: Search },
    { label: "Messages", href: "/messages", icon: MessageCircle },
    business ? { label: "Post a bulk request", href: "/requests", icon: Boxes } : { label: "Add a business profile", href: "/account#business-profile", icon: Building2 },
  ];

  return <main className="home-v1">
    <div className="home-v1__layout">
      <section className="home-v1__main">
        <HomeGreeting name={session.user.name} />
        <nav className="home-v1__quick-actions" aria-label="Quick actions">
          {quickActions.map(({ label, href, icon: Icon, primary }) => <Link key={label} className={`home-v1__action${primary ? " home-v1__action--primary" : ""}`} href={href}><Icon size={24} aria-hidden="true" /><span>{label}</span></Link>)}
        </nav>

        {!firstListing ? <section className="home-v1__start-card" aria-labelledby="home-start-title"><div className="home-v1__start-content"><p className="home-v1__eyebrow">START HERE</p><h2 id="home-start-title">List your first <em>material</em></h2><ol><li>Take a photo</li><li>Add quantity and price</li><li>Publish your listing</li></ol><Link className="ui-button ui-button--primary" href="/sell">List materials <ArrowRight size={17} aria-hidden="true" /></Link></div><div className="home-v1__start-image"><MaterialPlaceholder label="How sellers list materials" /></div></section> : null}

        <section className="home-v1__materials" aria-labelledby="home-materials-title"><div className="home-v1__section-heading"><h2 id="home-materials-title">Browse by material</h2><Link href="/marketplace">View marketplace <ArrowRight size={16} aria-hidden="true" /></Link></div><div className="home-v1__material-row">{listingCategories.map((category) => <CategoryTile key={category} title={category} image={categoryReferenceImages[category]} missing={!categoryReferenceImages[category]} href={`/marketplace?category=${categorySlugs[category]}`} />)}</div></section>

        <section className="home-v1__listings" aria-labelledby="home-listings-title"><div className="home-v1__section-heading"><h2 id="home-listings-title">Your listings</h2><Link href="/sell">View all <ArrowRight size={16} aria-hidden="true" /></Link></div>{myListings.length ? <div className="home-v1__listing-grid">{myListings.map((listing) => <article className="home-v1__listing" key={listing.id}><span className="ui-badge ui-badge--neutral">{listing.status === "active" ? "Active" : listing.status === "paused" ? "Paused" : listing.status === "sold" ? "Sold" : "Draft"}</span><ListingCard title={listing.title} category={listing.category} href={`/marketplace/${listing.id}`} sample={false} quantity={`${Number(listing.quantity).toLocaleString("en-NG")} ${listing.unit}`} availability={listing.status === "active" ? "Available" : listing.status[0].toUpperCase() + listing.status.slice(1)} price={listing.pricePerUnitKobo ? `₦${(listing.pricePerUnitKobo / 100).toLocaleString("en-NG")} / ${listing.unit}` : "Negotiable"} negotiable={listing.isNegotiable} location={`${listing.city}, ${listing.state}`} sellerType={listing.sellerType} /></article>)}</div> : <div className="home-v1__empty-listings"><div className="home-v1__empty-icon"><ListPlus size={28} aria-hidden="true" /></div><h3>You have no listings yet</h3><p>When you publish a material, it will appear here.</p><Link className="ui-button ui-button--primary" href="/sell">List materials</Link></div>}</section>
      </section>

      <aside className="home-v1__activity" aria-labelledby="home-activity-title"><h2 id="home-activity-title">Your activity</h2><div className="home-v1__activity-empty"><MessageCircle size={25} aria-hidden="true" /><p>Nothing yet. Enquiries and messages will show up here.</p></div></aside>
    </div>
  </main>;
}
