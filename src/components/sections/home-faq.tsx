"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const questions = [
  { question: "How much will I get paid?", answer: <>Buyers pay by weight. Reported prices in Lagos in 2026 were about ₦200 per kg for coloured plastic bottles, about ₦250 per kg for clear ones, and ₦250 to ₦300 per kg for cardboard. See the <Link href="#price-guide">price guide</Link>. Your buyer sets the final price.</> },
  { question: "How much is one bottle worth?", answer: <>Buyers do not price single bottles; they price by weight (per kg). A kilogram holds many bottles, so collect in bulk. Try the <Link href="#earnings">calculator</Link>.</> },
  { question: "Does the price change?", answer: <>Yes. Prices move with demand, quality and location. Always agree the price with the buyer before you hand over materials.</> },
  { question: "Is the money guaranteed?", answer: <>No. Trash Better is a marketplace. You agree price and payment directly with the buyer. No payments run through Trash Better in this version. <strong>[OWNER TO CONFIRM wording]</strong></> },
  { question: "Is it free to use?", answer: <>Browsing is free. <strong>[OWNER TO CONFIRM: listing fees, if any]</strong></> },
  { question: "How does payment work?", answer: <>Payment is arranged directly between buyer and seller. Trash Better does not process payments.</> },
  { question: "What quantities can I list?", answer: <>From a single bag to bulk loads, in kilograms, tonnes, pieces, bags or bundles.</> },
  { question: "Where is it available?", answer: <><strong>[OWNER TO CONFIRM: launch area, default Lagos]</strong>. You can filter listings by state.</> },
  { question: "How do I stay safe?", answer: <>Check listings and photos, agree weight and quality before handover, and meet in a safe place. See our <Link href="/safety">safety page</Link>.</> },
];

export function HomeFaq() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0, 3]));

  return <div className="home-v2-faq" aria-label="Frequently asked questions">
    <p className="home-v2-eyebrow">FAQ</p>
    <h2>Good to know</h2>
    {questions.map((item, index) => {
      const expanded = open.has(index);
      const questionId = `home-v2-faq-question-${index}`;
      const answerId = `home-v2-faq-answer-${index}`;
      return <article className="home-v2-faq__item" key={item.question}>
        <h3><button id={questionId} type="button" aria-expanded={expanded} aria-controls={answerId} onClick={() => setOpen((current) => { const next = new Set(current); if (expanded) next.delete(index); else next.add(index); return next; })}>{item.question}<ChevronDown aria-hidden="true" /></button></h3>
        <div className="home-v2-faq__answer" id={answerId} role="region" aria-labelledby={questionId} hidden={!expanded}>{item.answer}</div>
      </article>;
    })}
  </div>;
}
