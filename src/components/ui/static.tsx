import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Boxes, PackageOpen, Plus } from "lucide-react";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "success" | "sample" }) { return <span className={`ui-badge ui-badge--${tone}`}>{children}</span>; }

export function MaterialPlaceholder({ label, className = "" }: { label: string; className?: string }) { return <div className={`ui-material-placeholder ${className}`} role="img" aria-label={`${label} image unavailable`}><span><PackageOpen size={42} strokeWidth={1.75} aria-hidden="true" /><small>{label}</small></span></div>; }

export function ListingCard({ title, category, image, href = "/marketplace", sample = true }: { title: string; category: string; image?: string; href?: string; sample?: boolean }) {
  return <Link className="ui-listing-card" href={href}><div className="ui-listing-card__image">{image ? <Image src={image} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px" /> : <MaterialPlaceholder label={category} />}{sample ? <Badge tone="sample">Sample</Badge> : null}</div><div className="ui-listing-card__body"><span className="ui-listing-card__category">{category}</span><h3>{title}</h3><span className="ui-listing-card__link">View material <span aria-hidden="true">→</span></span></div></Link>;
}

export function CategoryTile({ title, image, href = "/marketplace", missing = false }: { title: string; image?: string; href?: string; missing?: boolean }) {
  const hasImage = Boolean(image && !missing);
  return <Link className={`ui-category-tile${hasImage ? "" : " ui-category-tile--missing"}`} href={href}>
    {hasImage ? <><Image src={image!} alt="" fill sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 240px" /><span className="ui-category-tile__scrim" /><span className="ui-category-tile__icon"><Boxes size={19} aria-hidden="true" /></span><span className="ui-category-tile__title">{title}</span><span className="ui-category-tile__arrow" aria-hidden="true"><Plus size={18} /></span></> : <MaterialPlaceholder label={`${title} · image missing`} />}
  </Link>;
}
