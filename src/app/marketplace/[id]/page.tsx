import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, Boxes, MapPin, MessageCircle, Recycle, UserRound } from "lucide-react";
import { ListingGallery } from "@/components/marketplace/listing-gallery";
import { SiteFooter } from "@/components/sections/site-footer";
import { categoryReferenceImages } from "@/data/sample-listings";
import { getListingById, getListingSellerPhone } from "@/lib/listings";
import { getSession } from "@/lib/session";

async function ListingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await getListingById(id);
  if (!listing) return <><main className="listing-detail"><section className="listing-empty"><div className="marketplace-empty__icon" aria-hidden="true"><Boxes size={52} /></div><h1>Listing unavailable</h1><p>This listing could not be found in the marketplace.</p><Link className="ui-button ui-button--primary" href="/marketplace">Browse materials</Link></section></main><SiteFooter /></>;
  const SellerIcon = listing.sellerType === "Aggregator" ? Boxes : listing.sellerType === "Recycler" ? Recycle : UserRound;
  const displayPrice = listing.priceType === "negotiable" ? "Negotiable" : `₦${listing.pricePerUnit?.toLocaleString("en-NG")} / ${listing.unit}`;
  const session = await getSession();
  const sellerPhone = await getListingSellerPhone(id, Boolean(session));
  const whatsappNumber = sellerPhone?.replace(/\D/g, "");
  const whatsappHref = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi, I'm interested in your listing on Trash Better: ${listing.title}`)}` : null;

  return <><main className="listing-detail">
    <Link className="listing-detail__back" href="/marketplace"><ArrowLeft size={18} aria-hidden="true" />Back to sample listings</Link>
    <div className="listing-detail__layout">
      <ListingGallery key={listing.id} title={listing.title} category={listing.category} primaryImage={listing.image} primaryImageAlt={listing.imageAlt} primaryImageObjectPosition={listing.imageObjectPosition} referenceImage={categoryReferenceImages[listing.category]} />
      <article className="listing-detail__information">
        <p className="marketplace-eyebrow">{listing.category}</p>
        <div className="listing-detail__title-row"><h1>{listing.title}</h1>{listing.isSample ? <span className="ui-badge ui-badge--sample">Sample</span> : null}</div>
        {listing.isSample ? <p className="listing-detail__sample-note">Demonstration listing</p> : null}
        <div className="listing-detail__facts">
          <div><span>{listing.isSample ? "Sample quantity" : "Quantity"}</span><strong>{listing.quantity} {listing.unit}</strong></div>
          <div><span>{listing.isSample ? "Sample asking price" : "Asking price"}</span><strong>{displayPrice}</strong></div>
          <div><span>Location</span><strong><MapPin size={17} aria-hidden="true" />{listing.city}, {listing.state}</strong></div>
        </div>
        <section className="listing-detail__description"><h2>About this material</h2><p>{listing.description}</p></section>
        <section className="listing-seller"><div className="listing-seller__icon"><SellerIcon size={22} aria-hidden="true" /></div><div><p>{listing.sellerName}</p><strong>{listing.sellerType}</strong><span>{listing.city}, {listing.state}</span></div></section>
        <div className="listing-detail__contact">{whatsappHref ? <a className="ui-button ui-button--primary" href={whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />Contact on WhatsApp</a> : <button className="ui-button ui-button--primary" type="button" disabled aria-describedby="contact-sign-in-note"><MessageCircle size={18} aria-hidden="true" />Contact on WhatsApp</button>}{!session ? <p id="contact-sign-in-note"><Link href={`/sign-in?next=${encodeURIComponent(`/marketplace/${id}`)}`}>Sign in to contact sellers</Link></p> : !whatsappHref ? <p id="contact-sign-in-note">This seller has not added a WhatsApp number.</p> : null}</div>
        <p className="listing-detail__safety" id="safety-note">Agree on price, material quality and handover details before making arrangements. <Link href="/safety">Read the safety guidance</Link>.</p>
      </article>
    </div>
  </main><SiteFooter /></>;
}

export default function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<><main className="listing-detail"><div className="listing-detail-loading" role="status">Loading sample listing…</div></main><SiteFooter /></>}><ListingDetail params={params} /></Suspense>;
}
