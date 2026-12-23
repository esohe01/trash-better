import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Boxes, MapPin, Recycle, UserRound } from "lucide-react";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "success" | "sample" }) { return <span className={`ui-badge ui-badge--${tone}`}>{children}</span>; }

export function MaterialPlaceholder({ label, className = "" }: { label: string; className?: string }) { return <div className={`ui-material-placeholder ${className}`} role="img" aria-label={`${label}: photo coming soon`}><Recycle className="ui-material-placeholder__icon" size={64} strokeWidth={1.75} aria-hidden="true" /><small>Photo coming soon</small></div>; }

export function ListingCard({ title, category, image, imageAlt, imageObjectPosition, href = "/marketplace", sample = true, quantity = "250 kg", availability = "Available", price = "₦180 / kg", negotiable = true, location = "Lagos", sellerType = "Individual", sellerName }: { title: string; category: string; image?: string; imageAlt?: string; imageObjectPosition?: string; href?: string; sample?: boolean; quantity?: string; availability?: string; price?: string; negotiable?: boolean; location?: string; sellerType?: "Individual" | "Aggregator" | "Recycler"; sellerName?: string }) {
  const SellerIcon = sellerType === "Aggregator" ? Boxes : sellerType === "Recycler" ? Recycle : UserRound;
  return <Link className="ui-listing-card" href={href}>
    <div className="ui-listing-card__image">{image ? <Image src={image} alt={imageAlt ?? `${category} available in this listing`} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px" style={imageObjectPosition ? { objectPosition: imageObjectPosition } : undefined} /> : <MaterialPlaceholder label={category} />}{sample ? <Badge tone="sample">Sample</Badge> : null}</div>
    <div className="ui-listing-card__body"><span className="ui-listing-card__category">{category}</span><h3>{title}</h3>
      <div className="ui-listing-card__quantity"><strong>{quantity}</strong><span>{availability}</span></div>
      <div className="ui-listing-card__price">{negotiable ? <span className="ui-listing-card__negotiable">Negotiable</span> : <strong>{price}</strong>}</div>
      <div className="ui-listing-card__footer"><span><MapPin size={16} aria-hidden="true" />{location}</span><span><SellerIcon size={16} aria-hidden="true" />{sellerName ? `${sellerName} · ` : ""}{sellerType}</span></div>
    </div>
  </Link>;
}

export function CategoryTile({ title, image, href = "/marketplace", missing = false }: { title: string; image?: string; href?: string; missing?: boolean }) {
  const hasImage = Boolean(image && !missing);
  return <Link className={`ui-category-tile${hasImage ? "" : " ui-category-tile--missing"}`} href={href}>
    {hasImage ? <><Image src={image!} alt="" fill sizes="(max-width: 640px) 220px, (max-width: 1024px) 30vw, 240px" /><span className="ui-category-tile__scrim" /><span className="ui-category-tile__title">{title}</span><span className="ui-category-tile__arrow" aria-hidden="true"><ArrowRight size={18} /></span></> : <><MaterialPlaceholder label={title} /><span className="ui-category-tile__title">{title}</span></>}
  </Link>;
}
