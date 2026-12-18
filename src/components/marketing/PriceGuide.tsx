import Image from "next/image";
import { Recycle } from "lucide-react";

const materials = [
  { name: "Plastic bottles", price: "about ₦200 to ₦250 per kg", image: "/images/cat-plastic-bottles.webp", alt: "Clear plastic bottles" },
  { name: "Cardboard", price: "about ₦250 to ₦300 per kg", image: "/images/cat-paper-cardboard.webp", alt: "Baled cardboard" },
  { name: "Scrap metal", price: "paid by weight" },
] as const;

export function PriceGuide() {
  return <section className="home-v3-price-guide" id="price-guide" aria-labelledby="price-guide-title">
    <div className="home-v2-section-heading"><h2 id="price-guide-title">Buyers pay you for it</h2><p>Prices vary. Agree the price with the buyer.</p></div>
    <div className="home-v3-price-guide__cards">
      {materials.map((material) => <article className="home-v3-price-guide__card" key={material.name}>
        <div className="home-v3-price-guide__visual">
          {"image" in material ? <Image src={material.image} alt={material.alt} fill sizes="(max-width: 767px) 100vw, 33vw" /> : <Recycle size={48} strokeWidth={1.75} aria-hidden="true" />}
        </div>
        <h3>{material.name}</h3>
        <p>{material.price}</p>
      </article>)}
    </div>
  </section>;
}
