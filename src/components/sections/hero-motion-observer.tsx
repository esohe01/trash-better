"use client";

import { useEffect } from "react";

export function HeroMotionObserver() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".home-v2-hero");
    const marketplace = document.querySelector<HTMLElement>(".home-v2-marketplace__stage");
    const signInPreview = document.querySelector<HTMLElement>(".home-v2-signin-preview");
    const finalCta = document.querySelector<HTMLElement>(".home-v2-final-cta");
    if (!hero && !marketplace && !signInPreview && !finalCta) return;

    const observers: IntersectionObserver[] = [];
    if (hero) {
      const heroNode = hero;
      const visibility = new IntersectionObserver(([entry]) => {
        heroNode.classList.toggle("is-in-view", entry.isIntersecting);
      });
      visibility.observe(hero);
      observers.push(visibility);
    }
    [marketplace, signInPreview, finalCta].forEach((target) => {
      if (!target) return;
      const visibility = new IntersectionObserver(([entry]) => {
        target.classList.toggle("is-in-view", entry.isIntersecting);
      });
      visibility.observe(target);
      observers.push(visibility);
    });

    const heroNode = hero;
    const entrance = heroNode ? window.setTimeout(() => heroNode.classList.add("has-entered"), 1400) : undefined;
    return () => {
      observers.forEach((observer) => observer.disconnect());
      if (entrance !== undefined) window.clearTimeout(entrance);
    };
  }, []);

  return null;
}
