"use client";

import { useEffect, useRef, useState } from "react";

type StatCounterProps = {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
  decimals?: number;
};

export function StatCounter({ value, prefix, suffix, label, decimals = 0 }: StatCounterProps) {
  const element = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(value);

  useEffect(() => {
    const node = element.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let started = false;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      setCount(0);
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1200, 1);
        const eased = 1 - (1 - progress) ** 3;
        setCount(Number((value * eased).toFixed(decimals)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.4 });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [decimals, value]);

  return <span ref={element} aria-label={label}>{prefix}{count.toFixed(decimals)}{suffix}</span>;
}
