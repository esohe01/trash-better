"use client";

import { useEffect } from "react";

export function HeroMotionObserver() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".home-v2-hero");
    const marketplace = document.querySelector<HTMLElement>(".home-v2-marketplace__stage");
    if (!hero && !marketplace) return;

    const observers: IntersectionObserver[] = [];
    if (hero) {
      const heroNode = hero;
      const visibility = new IntersectionObserver(([entry]) => {
        heroNode.classList.toggle("is-in-view", entry.isIntersecting);
      });
      visibility.observe(hero);
      observers.push(visibility);
    }
    if (marketplace) {
      const visibility = new IntersectionObserver(([entry]) => {
        marketplace.classList.toggle("is-in-view", entry.isIntersecting);
      });
      visibility.observe(marketplace);
      observers.push(visibility);
    }

    const heroNode = hero;
    const entrance = heroNode ? window.setTimeout(() => heroNode.classList.add("has-entered"), 1400) : undefined;
    return () => {
      observers.forEach((observer) => observer.disconnect());
      if (entrance !== undefined) window.clearTimeout(entrance);
    };
  }, []);

  return null;
}
