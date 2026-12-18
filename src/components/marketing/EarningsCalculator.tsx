"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const materials = [
  { label: "Plastic bottles (coloured)", price: [200, 200] },
  { label: "Plastic bottles (clear)", price: [250, 250] },
  { label: "Cardboard", price: [250, 300] },
] as const;

export function EarningsCalculator() {
  const [selected, setSelected] = useState(1);
  const [kilograms, setKilograms] = useState(25);
  const material = materials[selected];
  const amounts = useMemo(() => material.price.map((price) => price * kilograms), [material, kilograms]);
  const isRange = material.price[0] !== material.price[1];
  const [displayAmounts, setDisplayAmounts] = useState(amounts);
  useEffect(() => {
    const start = displayAmounts;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      const frame = requestAnimationFrame(() => setDisplayAmounts(amounts));
      return () => cancelAnimationFrame(frame);
    }
    const began = performance.now();
    let frame = 0;
    const animate = (now: number) => {
      const progress = Math.min((now - began) / 150, 1);
      setDisplayAmounts(amounts.map((value, index) => Math.round((start[index] ?? value) + (value - (start[index] ?? value)) * progress)));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
    // The displayed value is deliberately the animation's starting point.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amounts[0], amounts[1]]);
  const format = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

  return <section className="home-v3-earnings" id="earnings" aria-labelledby="earnings-title">
    <div className="home-v3-earnings__copy">
      <h2 id="earnings-title">Collect it. List it. Get paid.</h2>
      <Link className="home-v2-button home-v2-button--primary" href="/sign-up?next=/sell">Start earning</Link>
    </div>
    <div className="home-v3-calculator-wrap">
      <div className="home-v3-earnings__cash" aria-hidden="true"><span>Sample</span><strong>₦6,250</strong></div>
      <div className="home-v3-calculator">
        <h3>Estimate your income</h3>
        <div className="home-v3-calculator__tabs" role="group" aria-label="Choose a material">
          {materials.map((item, index) => <button type="button" key={item.label} aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>)}
        </div>
        <label className="home-v3-calculator__slider" htmlFor="earnings-weight">Kilograms collected <output htmlFor="earnings-weight">{kilograms} kg</output></label>
        <input id="earnings-weight" type="range" min="5" max="100" step="1" value={kilograms} onChange={(event) => setKilograms(Number(event.currentTarget.value))} />
        <p className="home-v3-calculator__result" aria-live="polite">{isRange ? `${format(displayAmounts[0])} to ${format(displayAmounts[1])}` : format(displayAmounts[0])}</p>
        <p className="home-v3-calculator__disclaimer">Estimate only. Your buyer sets the real price.</p>
      </div>
    </div>
  </section>;
}
