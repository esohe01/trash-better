"use client";

import { useState } from "react";
import { Button, Badge, Chip, Input, Select, QuantityField, Tabs, Skeleton, Toast, MaterialPlaceholder, ListingCard, CategoryTile } from "@/components/ui";
import { SiteFooter } from "@/components/sections/site-footer";

const categories = [
  { name: "Plastic bottles", image: "/images/cat-plastic-bottles.webp" },
  { name: "Aluminium cans", image: "/images/cat-aluminium-cans.webp" },
  { name: "Paper & cardboard", image: "/images/cat-paper-cardboard.webp" },
  { name: "Glass bottles", image: "/images/cat-glass-bottles.webp" },
  { name: "Plastic containers", image: "/images/cat-plastic-containers.webp" },
  { name: "Tin cans", image: "/images/cat-tin-cans.webp" },
  { name: "Scrap metal", missing: true },
];

export default function ComponentsPage() {
  const [tab, setTab] = useState("buttons");
  const [quantity, setQuantity] = useState("250");
  const [unit, setUnit] = useState("kg");
  const [toastMessage, setToastMessage] = useState("Your changes have been saved.");
  const [showErrorToast, setShowErrorToast] = useState(true);
  const [chipSelected, setChipSelected] = useState(true);
  const [showLocationChip, setShowLocationChip] = useState(true);
  const showToast = (message: string) => setToastMessage(message);
  return <><main className="components-page">
    <header className="components-page__intro"><p className="eyebrow">PHASE 2 · UI LIBRARY</p><h1>Reusable components</h1><p>Controls, feedback, and material cards using the Trash Better design tokens.</p></header>
    <section className="components-section"><h2>Buttons</h2><div className="components-row"><Button onClick={() => showToast("Primary action selected.")}>Primary action</Button><Button variant="secondary" onClick={() => showToast("Secondary action selected.")}>Secondary</Button><Button variant="ghost" onClick={() => showToast("Quiet action selected.")}>Quiet action</Button><Button variant="danger" onClick={() => showToast("Removal example selected.")}>Remove</Button><Button loading>Saving</Button><Button disabled>Disabled</Button></div></section>
    <section className="components-section"><h2>Fields</h2><div className="components-fields"><Input label="Material name" placeholder="e.g. PET bottles" hint="Use a clear, specific name." required /><Input label="Contact email" type="email" error="Enter a valid email address." /><Select label="State" defaultValue=""><option value="" disabled>Choose a state</option><option>Lagos</option><option>Ogun</option></Select><Select label="State with error" defaultValue="" error="Choose a state."><option value="" disabled>Choose a state</option><option>Lagos</option></Select><QuantityField value={quantity} onChange={setQuantity} unit={unit} onUnitChange={setUnit} units={["kg", "tonne", "piece", "bag", "bundle"]} /></div></section>
    <section className="components-section"><h2>Badges and chips</h2><div className="components-row"><Badge>Available</Badge><Badge tone="success">Ready for pickup</Badge><Badge tone="sample">Sample</Badge><Chip selected={chipSelected} onClick={() => setChipSelected((selected) => !selected)}>Plastic</Chip>{showLocationChip ? <Chip onRemove={() => setShowLocationChip(false)}>Lagos</Chip> : null}<Chip onClick={() => showToast("Glass category selected.")}>Glass</Chip></div></section>
    <section className="components-section"><h2>Tabs</h2><Tabs label="Component examples" items={[{ value: "buttons", label: "Buttons" }, { value: "cards", label: "Cards" }, { value: "feedback", label: "Feedback" }]} value={tab} onChange={setTab} />{["buttons", "cards", "feedback"].map((panel) => <p key={panel} className="components-note" role="tabpanel" id={`panel-${panel}`} aria-labelledby={`tab-${panel}`} hidden={tab !== panel}>Selected: {panel}</p>)}</section>
    <section className="components-section"><h2>Loading and feedback</h2><div className="components-feedback"><div className="components-skeletons"><Skeleton /><Skeleton /><Skeleton className="components-skeletons__short" /></div>{toastMessage ? <Toast message={toastMessage} onClose={() => setToastMessage("")} /> : <Button variant="secondary" onClick={() => showToast("Your changes have been saved.")}>Show success toast</Button>}{showErrorToast ? <Toast tone="error" message="Changes could not be saved." onClose={() => setShowErrorToast(false)} /> : <Button variant="secondary" onClick={() => setShowErrorToast(true)}>Show error toast</Button>}</div></section>
    <section className="components-section"><h2>Material placeholder</h2><div className="components-placeholder"><MaterialPlaceholder label="Scrap metal · image missing" /></div></section>
    <section className="components-section"><h2>Listing cards</h2><div className="components-cards"><ListingCard title="Clean plastic bottles" category="Plastic bottles" image="/images/sample-1.webp" /><ListingCard title="Mixed paper bundles" category="Paper & cardboard" image="/images/sample-2.webp" negotiable={false} sellerType="Aggregator" /><ListingCard title="Scrap metal" category="Scrap metal" sellerType="Recycler" /></div></section>
    <section className="components-section"><h2>Category tiles</h2><div className="components-categories">{categories.map((category) => <CategoryTile key={category.name} title={category.name} image={"image" in category ? category.image : undefined} missing={"missing" in category} />)}</div></section>
    </main><SiteFooter /></>;
}
