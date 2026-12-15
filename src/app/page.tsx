import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryTile } from "@/components/ui";
import { SiteFooter } from "@/components/sections/site-footer";

const categories = [
  { title: "Plastic bottles", image: "/images/cat-plastic-bottles.webp", className: "front-door__tile--plastic" },
  { title: "Aluminium cans", image: "/images/cat-aluminium-cans.webp", className: "front-door__tile--aluminium" },
  { title: "Paper & cardboard", image: "/images/cat-paper-cardboard.webp", className: "front-door__tile--paper" },
  { title: "Glass bottles", image: "/images/cat-glass-bottles.webp", className: "front-door__tile--glass" },
  { title: "Plastic containers", image: "/images/cat-plastic-containers.webp", className: "front-door__tile--containers" },
  { title: "Tin cans", image: "/images/cat-tin-cans.webp", className: "front-door__tile--tin" },
  { title: "Scrap metal", missing: true, className: "front-door__tile--metal" },
];

const steps = [
  { role: "Sellers", text: "List clean materials and share how much is available." },
  { role: "Aggregators", text: "Bring materials together and connect supply with demand." },
  { role: "Recyclers", text: "Find useful materials for the next step in processing." },
];

export default function Home() {
  return <>
    <main className="front-door">
      <section className="front-door__hero" aria-labelledby="home-title">
        <div className="front-door__copy">
          <p className="front-door__eyebrow">A MARKETPLACE FOR REUSABLE MATERIALS</p>
          <h1 id="home-title">Your waste deserves a <em className="hero-accent">better destination.</em></h1>
          <p className="front-door__description">Give recyclable materials another chance. Find useful materials nearby or connect what you have with someone who needs it.</p>
          <div className="front-door__actions"><Link className="ui-button ui-button--primary" href="/sell">List your materials <ArrowRight size={17} aria-hidden="true" /></Link><Link className="ui-button ui-button--secondary" href="/marketplace">Browse materials</Link></div>
        </div>
        <div className="front-door__image-wrap"><div className="front-door__image-glow" aria-hidden="true" /><Image className="front-door__image" src="/images/hero-main.webp" alt="Clear PET bottles ready to be reused" width={1200} height={900} priority sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 560px" /></div>
      </section>

      <section className="front-door__materials" aria-labelledby="materials-title"><div className="front-door__section-heading"><div><p className="front-door__eyebrow">FIND A MATERIAL</p><h2 id="materials-title">Browse by category</h2></div><Link href="/marketplace">See all materials <ArrowRight size={16} aria-hidden="true" /></Link></div>
        <div className="front-door__category-grid">{categories.map((category) => <div className={category.className} key={category.title}><CategoryTile title={category.title} image={"image" in category ? category.image : undefined} missing={"missing" in category} /></div>)}</div>
      </section>

      <section className="front-door__how" aria-labelledby="how-title"><div className="front-door__how-heading"><p className="front-door__eyebrow">HOW IT WORKS</p><h2 id="how-title">One marketplace, three ways to move materials forward.</h2></div><div className="front-door__steps">{steps.map((step, index) => <p className="front-door__step" key={step.role}><span className="front-door__step-index">0{index + 1}</span><span><strong>{step.role}</strong>{step.text}</span></p>)}</div></section>
    </main>
    <SiteFooter />
  </>;
}
