"use client";

import Image from "next/image";
import Link from "next/link";
import { type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";
import { Boxes, Check, ChevronDown, CircleAlert, LoaderCircle, PackageOpen, Plus, X } from "lucide-react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
};

export function Button({ variant = "primary", loading = false, disabled, className = "", children, ...props }: ButtonProps) {
  return <button className={`ui-button ui-button--${variant} ${className}`} disabled={disabled || loading} {...props}>
    {loading ? <LoaderCircle aria-hidden="true" className="ui-spin" size={18} /> : null}{children}
  </button>;
}

type FieldProps = { label: string; hint?: string; error?: string; required?: boolean; id?: string };
export function Input({ label, hint, error, required, id, ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const fieldId = id ?? `input-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return <label className="ui-field" htmlFor={fieldId}><span className="ui-field__label">{label}{required ? " (required)" : ""}</span>
    <input className={`ui-control${error ? " is-error" : ""}`} id={fieldId} aria-invalid={Boolean(error)} aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined} {...props} />
    {error ? <span className="ui-field__error" id={`${fieldId}-error`}><CircleAlert size={15} aria-hidden="true" />{error}</span> : hint ? <span className="ui-field__hint" id={`${fieldId}-hint`}>{hint}</span> : null}</label>;
}

export function Select({ label, hint, error, required, id, children, ...props }: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const fieldId = id ?? `select-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return <label className="ui-field" htmlFor={fieldId}><span className="ui-field__label">{label}{required ? " (required)" : ""}</span>
    <span className="ui-select-wrap"><select className={`ui-control${error ? " is-error" : ""}`} id={fieldId} aria-invalid={Boolean(error)} {...props}>{children}</select><ChevronDown size={17} aria-hidden="true" /></span>
    {error ? <span className="ui-field__error" role="alert">{error}</span> : hint ? <span className="ui-field__hint">{hint}</span> : null}</label>;
}

export function QuantityField({ value, onChange, unit, onUnitChange, units }: { value: string; onChange: (value: string) => void; unit: string; onUnitChange: (unit: string) => void; units: string[] }) {
  return <div className="ui-quantity"><label className="sr-only" htmlFor="quantity-value">Quantity</label><input id="quantity-value" inputMode="decimal" value={value} onChange={(event) => onChange(event.target.value)} placeholder="0" />
    <label className="sr-only" htmlFor="quantity-unit">Unit</label><select id="quantity-unit" value={unit} onChange={(event) => onUnitChange(event.target.value)}>{units.map((item) => <option key={item}>{item}</option>)}</select></div>;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "success" | "sample" }) { return <span className={`ui-badge ui-badge--${tone}`}>{children}</span>; }
export function Chip({ children, selected = false, onRemove, onClick }: { children: ReactNode; selected?: boolean; onRemove?: () => void; onClick?: () => void }) {
  if (onRemove) return <span className="ui-chip"><span>{children}</span><button type="button" className="ui-chip__remove" onClick={onRemove} aria-label="Remove chip"><X size={14} /></button></span>;
  return <button type="button" aria-pressed={onClick ? selected : undefined} onClick={onClick} className={`ui-chip${selected ? " is-selected" : ""}`}>{children}</button>;
}

export function Tabs({ items, value, onChange, label }: { items: { value: string; label: string }[]; value: string; onChange: (value: string) => void; label: string }) {
  const choose = (index: number) => onChange(items[(index + items.length) % items.length].value);
  return <div className="ui-tabs" role="tablist" aria-label={label}>{items.map((item, index) => <button key={item.value} className="ui-tabs__tab" role="tab" id={`tab-${item.value}`} aria-selected={value === item.value} aria-controls={`panel-${item.value}`} tabIndex={value === item.value ? 0 : -1} onClick={() => onChange(item.value)} onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); choose(index + 1); } if (event.key === "ArrowLeft") { event.preventDefault(); choose(index - 1); } }}>{item.label}</button>)}</div>;
}

export function Skeleton({ className = "" }: { className?: string }) { return <span aria-hidden="true" className={`ui-skeleton ${className}`} />; }
export function Toast({ message, onClose, tone = "success" }: { message: string; onClose: () => void; tone?: "success" | "error" }) {
  return <div className={`ui-toast ui-toast--${tone}`} role={tone === "error" ? "alert" : "status"} aria-live={tone === "error" ? "assertive" : "polite"}><span className="ui-toast__icon">{tone === "success" ? <Check size={18} /> : <CircleAlert size={18} />}</span><span>{message}</span><button type="button" onClick={onClose} aria-label="Dismiss notification"><X size={18} /></button></div>;
}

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
