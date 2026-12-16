"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { MaterialPlaceholder } from "@/components/ui";

const audiences = [
  { id: "sellers", label: "Sellers", text: "List clean materials and share how much is available.", image: "/images/how-sellers.webp", alt: "Woman photographing recyclable materials" },
  { id: "aggregators", label: "Aggregators", text: "Bring materials together and connect supply with demand.", missing: true },
  { id: "recyclers", label: "Recyclers", text: "Find useful materials for the next step in processing.", missing: true },
];

export function HomeHowItWorks() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = audiences[active];

  const moveTab = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? audiences.length - 1 : (active + (event.key === "ArrowRight" ? 1 : audiences.length - 1)) % audiences.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return <section className="home-v2-how" id="how-it-works" aria-labelledby="home-v2-how-title">
    <div className="home-v2-section-heading"><p>HOW IT WORKS</p><h2 id="home-v2-how-title">How Trash Better works</h2></div>
    <div className="home-v2-tabs" role="tablist" aria-label="Choose your role">
      {audiences.map((audience, index) => <button key={audience.id} ref={(node) => { tabRefs.current[index] = node; }} className="home-v2-tab" id={`home-v2-tab-${audience.id}`} type="button" role="tab" aria-selected={active === index} aria-controls="home-v2-panel" tabIndex={active === index ? 0 : -1} onKeyDown={moveTab} onClick={() => setActive(index)}>{audience.label}</button>)}
    </div>
    <div className="home-v2-how-panel" id="home-v2-panel" role="tabpanel" aria-labelledby={`home-v2-tab-${current.id}`}>
      <ol><li><span>01</span><p>{current.text}</p></li></ol>
      <div className="home-v2-how-panel__photo">{current.image && current.alt ? <Image src={current.image} alt={current.alt} width={960} height={720} sizes="(max-width: 767px) 100vw, 50vw" /> : <MaterialPlaceholder label={current.label} />}</div>
    </div>
  </section>;
}
