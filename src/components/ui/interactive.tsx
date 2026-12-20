"use client";

import { type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";
import { Check, CircleAlert, ChevronDown, LoaderCircle, X } from "lucide-react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
  icon?: ReactNode;
};

export function Button({ variant = "primary", loading = false, disabled, className = "", icon, children, ...props }: ButtonProps) {
  return <button className={`ui-button ui-button--${variant} ${className}`} disabled={disabled || loading} {...props}>
    {loading ? <LoaderCircle aria-hidden="true" className="ui-spin" size={16} /> : icon}{children}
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

export function Chip({ children, selected = false, onRemove, onClick }: { children: ReactNode; selected?: boolean; onRemove?: () => void; onClick?: () => void }) {
  if (onRemove) return <span className="ui-chip"><span className="ui-chip__surface">{children}</span><button type="button" className="ui-chip__remove" onClick={onRemove} aria-label="Remove chip"><X size={14} /></button></span>;
  return <button type="button" aria-pressed={onClick ? selected : undefined} onClick={onClick} className={`ui-chip${selected ? " is-selected" : ""}`}><span className="ui-chip__surface">{children}</span></button>;
}

export function Tabs({ items, value, onChange, label }: { items: { value: string; label: string }[]; value: string; onChange: (value: string) => void; label: string }) {
  return <div className="ui-tabs" role="tablist" aria-label={label}>{items.map((item, index) => <button key={item.value} className="ui-tabs__tab" role="tab" id={`tab-${item.value}`} aria-selected={value === item.value} aria-controls={`panel-${item.value}`} tabIndex={value === item.value ? 0 : -1} onClick={() => onChange(item.value)} onKeyDown={(event) => {
    const next = event.key === "ArrowRight" ? (index + 1) % items.length : event.key === "ArrowLeft" ? (index + items.length - 1) % items.length : event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    onChange(items[next].value);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }}>{item.label}</button>)}</div>;
}

export function Skeleton({ className = "" }: { className?: string }) { return <span aria-hidden="true" className={`ui-skeleton ${className}`} />; }
export function Toast({ message, onClose, tone = "success" }: { message: string; onClose: () => void; tone?: "success" | "error" }) {
  return <div className={`ui-toast ui-toast--${tone}`} role={tone === "error" ? "alert" : "status"} aria-live={tone === "error" ? "assertive" : "polite"}><span className="ui-toast__icon">{tone === "success" ? <Check size={18} /> : <CircleAlert size={18} />}</span><span>{message}</span><button type="button" onClick={onClose} aria-label="Dismiss notification"><X size={18} /></button></div>;
}
