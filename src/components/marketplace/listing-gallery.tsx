"use client";

import Image from "next/image";
import { useState, type TouchEvent } from "react";
import { MaterialPlaceholder } from "@/components/ui";

export function ListingGallery({ title, category, primaryImage, primaryImageAlt, primaryImageObjectPosition, referenceImage }: { title: string; category: string; primaryImage?: string; primaryImageAlt?: string; primaryImageObjectPosition?: string; referenceImage?: string }) {
  const [active, setActive] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const photos = primaryImage ? [primaryImage, referenceImage].filter((photo): photo is string => Boolean(photo)) : [];
  function onTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStart === null || photos.length < 2) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 40) setActive((current) => (current + (distance < 0 ? 1 : photos.length - 1)) % photos.length);
    setTouchStart(null);
  }

  return <div className="listing-gallery">
    <div className="listing-gallery__main" onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={onTouchEnd}>
      {photos.length ? <Image src={photos[active]} alt={active === 0 ? primaryImageAlt ?? `${title} sample photo 1` : `${title} category reference photo`} fill priority sizes="(max-width: 767px) 100vw, 58vw" style={active === 0 && primaryImageObjectPosition ? { objectPosition: primaryImageObjectPosition } : undefined} /> : <MaterialPlaceholder label={category} />}
      {photos.length ? <span className="listing-gallery__sample">{active === 0 ? "Sample photo" : "Category reference"}</span> : null}
    </div>
    {photos.length ? <div className="listing-gallery__thumbs" aria-label="Listing sample photos">{photos.map((photo, index) => <button key={photo} type="button" aria-label={index === 0 ? "Show sample listing photo" : "Show category reference photo"} aria-pressed={active === index} onClick={() => setActive(index)}><Image src={photo} alt="" fill sizes="96px" /></button>)}</div> : <p className="listing-gallery__note">A listing photo was not supplied for this material.</p>}
  </div>;
}
