"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MaterialPlaceholder } from "@/components/ui";

type Step = { title: string; text: string; soon?: boolean; screen: string };
type Audience = { id: string; label: string; steps: Step[]; image?: string; alt?: string };

const audiences: Audience[] = [
  { id: "sellers", label: "Sellers", image: "/images/how-sellers.webp", alt: "Woman photographing recyclable materials", steps: [
    { title: "Snap it", text: "Take clear photos of your material with your phone.", screen: "Photo of PET bottles" },
    { title: "Describe it", text: "Add the type, quantity and your price, or mark it negotiable.", screen: "Material · Quantity · Price" },
    { title: "Get contacted", text: "Buyers can reach you on WhatsApp to discuss your listing.", screen: "Sample buyer enquiry · WhatsApp" },
    { title: "Hand over", text: "Agree weight and handover with the buyer. Payment is arranged between you.", screen: "Agree weight · Agree place · Confirm handover" },
  ] },
  { id: "aggregators", label: "Aggregators", steps: [
    { title: "Find small lots", text: "Browse listings near you by material and state.", screen: "Listings near you · Filter by material" },
    { title: "Contact sellers", text: "Reach sellers on WhatsApp to agree a quantity.", screen: "Sample listing · Contact on WhatsApp" },
    { title: "Combine lots", text: "Bring small lots together into bulk quantities.", screen: "Sample lot · Add to your stock", soon: true },
    { title: "Resell in bulk", text: "List your bulk stock for recyclers.", screen: "Sample bulk listing", soon: true },
  ] },
  { id: "recyclers", label: "Recyclers", steps: [
    { title: "Post what you need", text: "Say which material, how much and where.", screen: "Material · Quantity · Location", soon: true },
    { title: "Receive offers", text: "Aggregators and sellers respond to your request.", screen: "Sample responses", soon: true },
    { title: "Compare", text: "Compare quantities and prices side by side.", screen: "Sample offer · Quantity · Price", soon: true },
    { title: "Arrange supply", text: "Agree handover dates directly.", screen: "Sample supply · Arrange handover", soon: true },
  ] },
];

function MiniPhone({ audience, step }: { audience: Audience; step: Step }) {
  return <div className="home-v2-step-phone" aria-label={`Sample ${audience.label.toLowerCase()} screen: ${step.screen}`}>
    <div className="home-v2-step-phone__top"><span>Trash Better</span><i aria-hidden="true" /></div>
    <div className="home-v2-step-phone__screen">
      <span className="home-v2-step-phone__sample">Sample</span>
      {audience.id === "sellers" && step.title === "Snap it" ? <div className="home-v2-step-phone__photo"><Image src="/images/sample-3.webp" alt="" width={640} height={480} sizes="280px" /></div> : null}
      {audience.id !== "sellers" && audience.id === "recyclers" ? <MaterialPlaceholder label="Sample material" /> : null}
      <strong>{step.title}</strong>
      <p>{step.screen}</p>
      {step.title === "Get contacted" ? <div className="home-v2-step-phone__message">Sample: Is this available?</div> : null}
      <span className="home-v2-step-phone__action">{step.title === "Contact sellers" || step.title === "Get contacted" ? "Contact on WhatsApp" : step.title}</span>
    </div>
  </div>;
}

export function HomeHowItWorks() {
  const [activeAudience, setActiveAudience] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const audience = audiences[activeAudience];
  const step = audience.steps[activeStep];

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, audience.steps.length);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      const index = visible ? cardRefs.current.indexOf(visible.target as HTMLElement) : -1;
      if (index >= 0) setActiveStep(index);
    }, { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75] });
    cardRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [activeAudience, audience.steps.length]);

  const changeAudience = (index: number) => {
    setActiveAudience(index);
    setActiveStep(0);
  };
  const moveTab = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? audiences.length - 1 : (activeAudience + (event.key === "ArrowRight" ? 1 : audiences.length - 1)) % audiences.length;
    changeAudience(next);
    tabRefs.current[next]?.focus();
  };

  return <section className="home-v2-how" id="how-it-works" aria-labelledby="home-v2-how-title">
    <div className="home-v2-section-heading"><p>HOW IT WORKS</p><h2 id="home-v2-how-title">How Trash Better <span>works</span></h2></div>
    <div className="home-v2-tabs" role="tablist" aria-label="Choose your role">
      {audiences.map((item, index) => <button key={item.id} ref={(node) => { tabRefs.current[index] = node; }} className="home-v2-tab" id={`home-v2-tab-${item.id}`} type="button" role="tab" aria-selected={activeAudience === index} aria-controls="home-v2-panel" tabIndex={activeAudience === index ? 0 : -1} onKeyDown={moveTab} onClick={() => changeAudience(index)}>{item.label}</button>)}
    </div>
    <div className="home-v2-how-layout" id="home-v2-panel" role="tabpanel" aria-labelledby={`home-v2-tab-${audience.id}`}>
      <div className="home-v2-how-phone-sticky"><MiniPhone audience={audience} step={step} /></div>
      <div className="home-v2-how-steps">
        {audience.steps.map((item, index) => <article className={`home-v2-step-card${activeStep === index ? " is-active" : ""}`} key={`${audience.id}-${item.title}`} ref={(node) => { cardRefs.current[index] = node; }}>
          <div className="home-v2-step-card__mobile-phone"><MiniPhone audience={audience} step={item} /></div>
          <span className="home-v2-step-card__number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3><p>{item.text}</p>
          {item.soon ? <span className="home-v2-step-card__soon">Coming soon</span> : null}
        </article>)}
      </div>
    </div>
  </section>;
}
