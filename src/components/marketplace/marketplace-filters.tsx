"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { listingCategories, nigerianStates, type ListingUnit } from "@/data/sample-listings";
import type { ListingSort } from "@/lib/filter-listings";

export type MarketplaceFilterValues = {
  categories: string[];
  state?: string;
  priceType?: "fixed" | "negotiable";
  minQuantity?: string;
  minUnit?: string;
  q?: string;
  sort?: ListingSort;
};

function queryWithout(values: MarketplaceFilterValues, remove: string, removedCategory?: string) {
  const query = new URLSearchParams();
  values.categories.filter((category) => remove !== "category" || category !== removedCategory).forEach((category) => query.append("category", category));
  if (remove !== "state" && values.state) query.set("state", values.state);
  if (remove !== "priceType" && values.priceType) query.set("priceType", values.priceType);
  if (remove !== "minQuantity" && values.minQuantity) {
    query.set("minQuantity", values.minQuantity);
    if (values.minUnit) query.set("minUnit", values.minUnit);
  }
  if (remove !== "q" && values.q) query.set("q", values.q);
  if (remove !== "sort" && values.sort && values.sort !== "newest") query.set("sort", values.sort);
  return query.size ? `/marketplace?${query}` : "/marketplace";
}

export function MarketplaceFilters({ values }: { values: MarketplaceFilterValues }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const units: ListingUnit[] = ["kg", "tonne", "piece", "bag", "bundle"];
  const activeCount = values.categories.length + Number(Boolean(values.state)) + Number(Boolean(values.priceType)) + Number(Boolean(values.minQuantity)) + Number(Boolean(values.q)) + Number(Boolean(values.sort && values.sort !== "newest"));

  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const form = <form className="marketplace-filter-form" action="/marketplace" role="search">
    <label className="marketplace-search"><span className="sr-only">Search materials</span><input name="q" placeholder="Search materials" defaultValue={values.q} /></label>
    <fieldset className="marketplace-category-options"><legend>Material category</legend>{listingCategories.map((category) => <label key={category}><input type="checkbox" name="category" value={category} defaultChecked={values.categories.includes(category)} />{category}</label>)}</fieldset>
    <label>State<select name="state" defaultValue={values.state ?? ""}><option value="">All states</option>{nigerianStates.map((state) => <option key={state}>{state}</option>)}</select></label>
    <label>Price type<select name="priceType" defaultValue={values.priceType ?? ""}><option value="">Any price type</option><option value="fixed">Fixed</option><option value="negotiable">Negotiable</option></select></label>
    <div className="marketplace-minimum"><label htmlFor="minimum-quantity">Minimum quantity</label><div><input id="minimum-quantity" type="number" name="minQuantity" min="0" step="any" inputMode="decimal" defaultValue={values.minQuantity} placeholder="Any" /><select name="minUnit" aria-label="Minimum quantity unit" defaultValue={values.minUnit ?? "kg"}>{units.map((unit) => <option key={unit}>{unit}</option>)}</select></div></div>
    <label>Sort by<select name="sort" defaultValue={values.sort ?? "newest"}><option value="newest">Newest</option><option value="quantity-desc">Quantity high to low</option><option value="price-asc">Price low to high</option></select></label>
    <div className="marketplace-filter-actions"><button className="ui-button ui-button--primary" type="submit">Apply filters</button><Link href="/marketplace" className="marketplace-clear" onClick={() => setOpen(false)}>Clear filters</Link></div>
  </form>;

  return <>
    <button ref={trigger} className="marketplace-filter-trigger ui-button ui-button--secondary" type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>Filter and sort{activeCount ? ` (${activeCount})` : ""}</button>
    <div className={`marketplace-filter-backdrop${open ? " is-open" : ""}`} onMouseDown={(event) => { if (event.target === event.currentTarget) { setOpen(false); trigger.current?.focus(); } }}>
      <section className="marketplace-filter-panel" role={open ? "dialog" : undefined} aria-modal={open ? "true" : undefined} aria-labelledby="marketplace-filter-title">
        <div className="marketplace-filter-panel__heading"><h2 id="marketplace-filter-title">Filter materials</h2><button ref={close} className="marketplace-filter-close" type="button" aria-label="Close filters" onClick={() => { setOpen(false); trigger.current?.focus(); }}><X size={20} /></button></div>
        {form}
      </section>
    </div>
  </>;
}

export function MarketplaceActiveFilters({ values }: { values: MarketplaceFilterValues }) {
  const activeCount = values.categories.length + Number(Boolean(values.state)) + Number(Boolean(values.priceType)) + Number(Boolean(values.minQuantity)) + Number(Boolean(values.q)) + Number(Boolean(values.sort && values.sort !== "newest"));
  return activeCount > 0 ? <div className="marketplace-active-filters" aria-label="Active filters">
      {values.categories.map((category) => <Link key={category} href={queryWithout(values, "category", category)} aria-label={`Remove ${category} filter`}>{category}<X size={14} aria-hidden="true" /></Link>)}
      {values.state ? <Link href={queryWithout(values, "state")} aria-label={`Remove ${values.state} filter`}>{values.state}<X size={14} aria-hidden="true" /></Link> : null}
      {values.priceType ? <Link href={queryWithout(values, "priceType")} aria-label={`Remove ${values.priceType} filter`}>{values.priceType}<X size={14} aria-hidden="true" /></Link> : null}
      {values.minQuantity ? <Link href={queryWithout(values, "minQuantity")} aria-label="Remove minimum quantity filter">At least {values.minQuantity} {values.minUnit ?? "kg"}<X size={14} aria-hidden="true" /></Link> : null}
      {values.q ? <Link href={queryWithout(values, "q")} aria-label={`Remove search ${values.q}`}>Search: {values.q}<X size={14} aria-hidden="true" /></Link> : null}
      {values.sort && values.sort !== "newest" ? <Link href={queryWithout(values, "sort")} aria-label="Remove sort order">{values.sort === "quantity-desc" ? "Quantity high to low" : "Price low to high"}<X size={14} aria-hidden="true" /></Link> : null}
      <Link className="marketplace-active-filters__clear" href="/marketplace">Clear all</Link>
    </div> : null;
}
