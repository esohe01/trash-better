"use client";

import { useEffect } from "react";

export function HeroMotionObserver() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".home-v2-hero");
    if (!hero) return;

    const visibility = new IntersectionObserver(([entry]) => {
      hero.classList.toggle("is-in-view", entry.isIntersecting);
    });
    visibility.observe(hero);

    const entrance = window.setTimeout(() => hero.classList.add("has-entered"), 1400);
    return () => {
      visibility.disconnect();
      window.clearTimeout(entrance);
    };
  }, []);

  return null;
}
