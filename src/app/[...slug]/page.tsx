import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/sections/site-footer";
import { MaterialPlaceholder } from "@/components/ui";

const comingSoonPages: Record<string, string> = {
  marketplace: "Marketplace",
  sell: "List your materials",
  "how-it-works": "How it works",
  "for-aggregators": "For aggregators",
  "for-recyclers": "For recyclers",
  about: "About Trash Better",
  safety: "Safety",
  terms: "Terms of service",
  privacy: "Privacy",
  "sign-in": "Sign in",
  "sign-up": "Create your account",
  profile: "Your profile",
  settings: "Settings",
  dashboard: "Home",
  saved: "Saved materials",
  messages: "Messages",
};

const informationPages: Record<string, { title: string; intro: string; image?: string; imageLabel?: string; sections: { title: string; body: string }[] }> = {
  about: {
    title: "About Trash Better",
    intro: "Trash Better is a marketplace for recyclable materials, connecting individual sellers, aggregators and recycling companies.",
    sections: [
      { title: "A better destination for materials", body: "The marketplace helps people list, discover and source recyclable materials instead of casually discarding or burning them." },
      { title: "One marketplace for different participants", body: "People and organisations can buy and sell. Aggregators buy from multiple suppliers, consolidate materials and may resell in bulk. Recycling companies can source from individuals or aggregators." },
    ],
  },
  "how-it-works": {
    title: "How it works",
    intro: "Trash Better brings material listings and buyers together. The current marketplace preview uses clearly labelled sample listings.",
    sections: [
      { title: "Browse materials", body: "Compare a listing’s material category, quantity, unit, location and sample asking price. A seller may also mark a price as negotiable." },
      { title: "Discuss the details", body: "Before handover, buyers and sellers should agree on the material, quality, quantity, unit and price. Seller contact is not available in this preview." },
      { title: "Arrange handover directly", body: "Buyers and sellers arrange handover with one another. Trash Better does not process payments or provide delivery in this version." },
    ],
  },
  safety: {
    title: "Trade carefully",
    intro: "Keep clear records of what you agree before handing over recyclable materials.",
    sections: [
      { title: "Check the listing", body: "Review the photos and description. Ask questions about quality, quantity and the unit used." },
      { title: "Agree before handover", body: "Confirm the final price and material details with the buyer or seller. Payment is arranged directly between buyer and seller. Trash Better does not process payments." },
      { title: "Choose a safe arrangement", body: "Meet in a safe public place or use a trusted collection arrangement. Do not hand over materials until the terms are clear." },
    ],
  },
  "for-aggregators": {
    title: "For aggregators",
    intro: "Aggregators buy recyclable materials from multiple suppliers, consolidate them and may resell in bulk.",
    image: "/images/how-aggregators.webp",
    imageLabel: "Aggregator material sourcing",
    sections: [
      { title: "Source across suppliers", body: "Browse material listings and compare quantities, units, locations and asking prices. Confirm quality and terms directly with each seller." },
      { title: "Build a bulk supply", body: "Consolidate materials from suppliers to prepare the quantity your buyer needs. This sample marketplace does not provide logistics or payment processing." },
    ],
  },
  "for-recyclers": {
    title: "For recycling companies",
    intro: "Recycling companies can source recyclable materials directly from individuals or from aggregators.",
    image: "/images/how-recyclers.webp",
    imageLabel: "Recycling company sourcing materials",
    sections: [
      { title: "Find suitable materials", body: "Review sample listings by material, quantity, unit and location. The current listings are examples for demonstration." },
      { title: "Confirm supply details", body: "Agree on quality, quantity, price and handover directly with the seller or aggregator. Contact is disabled in this preview." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(comingSoonPages).map((slug) => ({ slug: [slug] }));
}

export default async function ComingSoonPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const title = comingSoonPages[slug.join("/")];
  if (!title) notFound();
  const info = informationPages[slug.join("/")];

  if (info) return <><main className="standard-info-page"><header><p className="standard-info-page__eyebrow">TRASH BETTER</p><h1>{info.title}</h1><p className="standard-info-page__intro">{info.intro}</p></header>{info.image ? <div className="standard-info-page__image"><MaterialPlaceholder label={info.imageLabel ?? info.title} /></div> : null}<div className="standard-info-page__sections">{info.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}</div><Link className="standard-info-page__browse" href="/marketplace">Browse sample materials <ArrowRight size={17} aria-hidden="true" /></Link></main><SiteFooter /></>;

  return <><main className="coming-page"><div className="coming-page__content"><p className="front-door__eyebrow">TRASH BETTER</p><span className="coming-page__label">COMING SOON</span><h1>{title}</h1><p>This part of Trash Better is in the works. Come back soon to continue.</p><Link className="ui-button ui-button--secondary" href="/"><ArrowLeft size={17} aria-hidden="true" /> Back to home</Link></div></main><SiteFooter /></>;
}
