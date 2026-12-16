"use client";

import { useEffect, useRef } from "react";

export function AggregationDiagram() {
  const diagram = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = diagram.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add("is-in-view");
      observer.disconnect();
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div className="home-v2-diagram" ref={diagram} role="img" aria-label="Individual sellers bring material to an aggregator, who supplies recyclers">
    <svg className="home-v2-diagram__lines" viewBox="0 0 680 300" preserveAspectRatio="none" aria-hidden="true">
      <path className="home-v2-diagram__line home-v2-diagram__line--seller" d="M90 48 C180 48 210 150 340 150" />
      <path className="home-v2-diagram__line home-v2-diagram__line--seller" d="M90 150 H340" />
      <path className="home-v2-diagram__line home-v2-diagram__line--seller" d="M90 252 C180 252 210 150 340 150" />
      <path className="home-v2-diagram__line home-v2-diagram__line--recycler" d="M410 150 H590" />
    </svg>
    <div className="home-v2-diagram__sellers"><span className="home-v2-diagram__seller">Sellers</span><span className="home-v2-diagram__seller">Sellers</span><span className="home-v2-diagram__seller">Sellers</span><p>Individual sellers</p></div>
    <div className="home-v2-diagram__aggregator">Aggregator</div>
    <div className="home-v2-diagram__recycler">Recycler</div>
  </div>;
}
