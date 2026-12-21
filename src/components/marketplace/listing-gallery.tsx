"use client";

import Image from "next/image";
import { useState, type TouchEvent } from "react";
import { MaterialPlaceholder } from "@/components/ui";

const samplePhotos = ["/images/sample-1.webp", "/images/sample-2.webp", "/images/sample-3.webp", "/images/sample-4.webp"];

export function ListingGallery({ title, category, missing = false }: { title: string; category: string; missing?: boolean }) {
  const [active, setActive] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  function onTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStart === null || missing) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 40) setActive((current) => (current + (distance < 0 ? 1 : samplePhotos.length - 1)) % samplePhotos.length);
    setTouchStart(null);
  }

  return <div className="listing-gallery">
    <div className="listing-gallery__main" onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={onTouchEnd}>
      {missing ? <MaterialPlaceholder label={category} /> : <Image src={samplePhotos[active]} alt={`${title} sample photo ${active + 1}`} fill priority sizes="(max-width: 767px) 100vw, 58vw" />}
      <span className="listing-gallery__sample">Sample photo</span>
    </div>
    {!missing ? <div className="listing-gallery__thumbs" aria-label="Listing sample photos">{samplePhotos.map((photo, index) => <button key={photo} type="button" aria-label={`Show sample photo ${index + 1}`} aria-pressed={active === index} onClick={() => setActive(index)}><Image src={photo} alt="" fill sizes="96px" /></button>)}</div> : <p className="listing-gallery__note">A listing photo was not supplied for this material.</p>}
  </div>;
}
