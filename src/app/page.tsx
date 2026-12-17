import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bell, Bookmark, Boxes, Heart, ListChecks, LockKeyhole, MessageCircle, Recycle } from "lucide-react";
import { SiteFooter } from "@/components/sections/site-footer";
import { PhoneFrame } from "@/components/marketing/PhoneFrame";
import { EarningsCalculator } from "@/components/marketing/EarningsCalculator";
import { PriceGuide } from "@/components/marketing/PriceGuide";
import { StatCounter } from "@/components/sections/stat-counter";
import { HomeHowItWorks } from "@/components/sections/home-how-it-works";
import { HeroMotionObserver } from "@/components/sections/hero-motion-observer";
import { AggregationDiagram } from "@/components/sections/aggregation-diagram";
import { HomeFaq } from "@/components/sections/home-faq";
import { MobileHelperBar } from "@/components/sections/mobile-helper-bar";
import { ListingCard, MaterialPlaceholder } from "@/components/ui";

const marketplaceSamples = [
  { title: "PET bottles", category: "Plastic bottles", image: "/images/sample-3.webp", quantity: "Sample quantity", negotiable: true, location: "Lagos" },
  { title: "Baled cardboard", category: "Paper & cardboard", image: "/images/sample-2.webp", quantity: "Sample quantity", negotiable: true, location: "Ibadan" },
  { title: "Sorted aluminium cans", category: "Aluminium cans", image: "/images/sample-1.webp", quantity: "Sample quantity", negotiable: true, location: "Abuja" },
  { title: "Clear glass bottles", category: "Glass bottles", image: "/images/sample-4.webp", quantity: "Sample quantity", negotiable: true, location: "Kano" },
  { title: "Clean plastic containers", category: "Plastic containers", image: "/images/cat-plastic-containers.webp", quantity: "Sample quantity", negotiable: true, location: "Lagos" },
  { title: "Sorted tin cans", category: "Tin cans", image: "/images/cat-tin-cans.webp", quantity: "Sample quantity", negotiable: true, location: "Port Harcourt" },
];

const materials = [
  { name: "PET bottles", slug: "pet-bottles", image: "/images/cat-plastic-bottles.webp" },
  { name: "Aluminium cans", slug: "aluminium-cans", image: "/images/cat-aluminium-cans.webp" },
  { name: "Cardboard", slug: "cardboard", image: "/images/cat-paper-cardboard.webp" },
  { name: "Glass bottles", slug: "glass-bottles", image: "/images/cat-glass-bottles.webp" },
  { name: "Tin cans", slug: "tin-cans", image: "/images/cat-tin-cans.webp" },
  { name: "Plastic containers", slug: "plastic-containers", image: "/images/cat-plastic-containers.webp" },
  { name: "Jerrycans", slug: "jerrycans", icon: "jerrycan" },
  { name: "Scrap metal", slug: "scrap-metal", icon: "metal" },
  { name: "Paper", slug: "paper", image: "/images/cat-paper-cardboard.webp" },
];

export default function Home() {
  return <>
    <main className="front-door homepage-v2">
      <HeroMotionObserver />
      <section className="home-v2-hero" aria-labelledby="home-title">
        <div className="home-v2-copy">
          <div className="home-v2-chip"><span><Recycle size={22} aria-hidden="true" /></span><span>Sell recyclables. Get paid.</span></div>
          <h1 id="home-title"><span>Your Waste Deserves</span><span>A Better Destination</span></h1>
          <div className="home-v2-actions"><Link className="home-v2-button home-v2-button--primary" href="/sign-up?next=/sell">Start earning <ArrowRight size={20} aria-hidden="true" /></Link><Link className="home-v2-button home-v2-button--secondary" href="/marketplace">Browse materials</Link></div>
          <p className="home-v2-free-note">Free to browse. Contact sellers on WhatsApp.</p>
        </div>
        <div className="home-v2-frame home-v2-frame--left" aria-label="Sample PET bottles listing">
          <div className="home-v2-frame__art">
            <div className="home-v2-frame__neck" aria-hidden="true" />
            <article className="home-v2-listing home-v2-float">
              <span className="home-v2-float-shadow home-v2-float-shadow--listing" aria-hidden="true" />
              <Image src="/images/sample-3.webp" alt="Sample listing photo of PET bottles" width={640} height={480} sizes="200px" priority />
              <h2>Clear plastic bottles</h2><p>25 kg · Lagos</p><a className="home-v2-listing__price-source" href="https://nairametrics.com/2026/04/07/scavengers-earn-n400000-monthly-as-recycling-business-grows-in-nigeria/" target="_blank" rel="noreferrer" aria-label="Source for this sample price: Nairametrics">₦250 / kg</a><span>Sample</span>
            </article>
            <div className="home-v2-frame__stub" aria-hidden="true" />
          </div>
        </div>
        <div className="home-v2-frame home-v2-frame--right" aria-label="Recycling materials portrait">
          <div className="home-v2-frame__art">
            <div className="home-v2-frame__neck" aria-hidden="true" />
            <div className="home-v2-portrait-float home-v2-float">
              <span className="home-v2-float-shadow home-v2-float-shadow--portrait" aria-hidden="true" />
              <Image src="/images/hero-portrait.webp" alt="Woman photographing recyclables" width={480} height={640} sizes="170px" priority />
            </div>
            <div className="home-v2-frame__stub" aria-hidden="true" />
          </div>
        </div>
        <div className="home-v2-disc home-v2-disc--outer" aria-hidden="true" />
        <div className="home-v2-disc home-v2-disc--inner" aria-hidden="true" />
        <div className="home-v2-disc home-v2-disc--core" aria-hidden="true" />
        <PhoneFrame className="home-v2-phone home-v2-float" ariaLabel="Sample listing preview">
          <div className="home-v2-phone__bar"><strong>Listing details</strong><Heart size={18} aria-hidden="true" /></div>
          <Image src="/images/sample-2.webp" alt="Sample listing photo of baled cardboard" width={640} height={360} sizes="326px" priority />
          <div className="home-v2-phone__details"><span className="home-v2-phone__sample">Sample</span><h2>Baled cardboard</h2><div><strong>25 kg</strong><b><a href="https://nairametrics.com/2026/04/07/scavengers-earn-n400000-monthly-as-recycling-business-grows-in-nigeria/" target="_blank" rel="noreferrer" aria-label="Source for this sample cardboard price: Nairametrics">₦250 / kg</a></b></div><p>Ibadan, Oyo</p><span className="home-v2-phone__contact">Contact on WhatsApp</span></div>
        </PhoneFrame>
        <div className="home-v2-stats">
          <aside className="home-v2-stat home-v2-stat--left home-v2-float" aria-label="Published Nigeria waste estimate">
            <span className="home-v2-float-shadow home-v2-float-shadow--stat" aria-hidden="true" />
            <div><p className="home-v2-stat__value"><StatCounter value={42} prefix="~" suffix="M" label="Approximately 42 million tonnes" /><sup><a href="#estimate-sources" aria-label="Source for the 42 million tonne estimate">1</a></sup></p><p className="home-v2-stat__caption">tonnes of waste generated in Nigeria every year</p></div>
          </aside>
        </div>
        <aside className="home-v2-cash-chip home-v2-float" aria-label="Sample payout estimate">
          <span className="home-v2-float-shadow home-v2-float-shadow--cash" aria-hidden="true" />
          <svg className="home-v2-cash-chip__coin" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" /><text x="20" y="26" textAnchor="middle">₦</text></svg>
          <span className="home-v2-cash-chip__sample">Sample</span>
          <span className="home-v2-cash-chip__label">Sample payout</span>
          <strong>₦6,250</strong>
          <span className="home-v2-cash-chip__detail">25 kg of plastic bottles at ₦250/kg</span>
          <a className="home-v2-cash-chip__source" href="https://nairametrics.com/2026/04/07/scavengers-earn-n400000-monthly-as-recycling-business-grows-in-nigeria/" target="_blank" rel="noreferrer">Nairametrics · 7 Apr 2026</a>
        </aside>
      </section>
      <p className="home-v2-footnote" id="estimate-sources">Figures are published estimates, not Trash Better data. Sources: <a href="https://africacheck.org/infofinder/explore-facts/how-many-tonnes-solid-waste-does-nigeria-produce-each-year" target="_blank" rel="noreferrer">Africa Check</a>, <a href="https://theconversation.com/plastic-pollution-in-nigeria-is-poorly-studied-but-enough-is-known-to-urge-action-184591" target="_blank" rel="noreferrer">The Conversation</a>.</p>

      <section className="home-v2-numbers" id="numbers" aria-labelledby="numbers-title">
        <p className="home-v2-numbers__eyebrow">Nigeria today, published estimates</p>
        <h2 id="numbers-title">Most of it is thrown away. That is <span>money</span> left on the table.</h2>
        <div className="home-v2-numbers__grid">
          <article><p className="home-v2-numbers__value"><StatCounter value={42} prefix="~" suffix="M" label="Approximately 42 million tonnes" /></p><p>tonnes of waste generated every year</p></article>
          <article><p className="home-v2-numbers__value"><StatCounter value={2.5} prefix="~" suffix="M" decimals={1} label="Approximately 2.5 million tonnes" /></p><p>tonnes of that is plastic</p></article>
          <article><p className="home-v2-numbers__value"><StatCounter value={12} prefix="&lt;" suffix="%" label="Less than 12 percent" /></p><p>of plastic waste is recycled</p></article>
        </div>
        <p className="home-v2-numbers__income">Collectors in Lagos report earning ₦5,000 to ₦11,000 a day. <a href="https://nairametrics.com/2026/04/07/scavengers-earn-n400000-monthly-as-recycling-business-grows-in-nigeria/" target="_blank" rel="noreferrer">Source: Nairametrics, April 2026</a></p>
        <p className="home-v2-numbers__note">Published estimates, not Trash Better data. Sources: <a href="https://africacheck.org/infofinder/explore-facts/how-many-tonnes-solid-waste-does-nigeria-produce-each-year" target="_blank" rel="noreferrer">Africa Check</a> and <a href="https://theconversation.com/plastic-pollution-in-nigeria-is-poorly-studied-but-enough-is-known-to-urge-action-184591" target="_blank" rel="noreferrer">The Conversation</a>.</p>
      </section>

      <HomeHowItWorks />

      <EarningsCalculator />
      <PriceGuide />

      <section className="home-v2-marketplace" id="marketplace-preview" aria-labelledby="marketplace-preview-title">
        <div className="home-v2-section-heading"><h2 id="marketplace-preview-title">See who is buying, and at what price</h2><p className="home-v2-marketplace__sub">Browse listings by material, state and price, then contact the seller.</p></div>
        <div className="home-v2-marketplace__stage">
          <span className="home-v2-marketplace__callout home-v2-marketplace__callout--filter home-v2-float">← Filter by state</span>
          <span className="home-v2-marketplace__callout home-v2-marketplace__callout--details home-v2-float">See quantity and price at a glance ↙</span>
          <span className="home-v2-marketplace__callout home-v2-marketplace__callout--contact home-v2-float">Contact on WhatsApp ↗</span>
          <div className="home-v2-marketplace__browser"><div className="home-v2-marketplace__chrome" aria-hidden="true"><i /><i /><i /></div><div className="home-v2-marketplace__filters"><span>All materials</span><span>State</span><span>Price type</span><span>Quantity</span></div><div className="home-v2-marketplace__grid">{marketplaceSamples.map((listing) => <ListingCard key={listing.title} {...listing} />)}</div></div>
        </div>
        <p className="home-v2-marketplace__sample-note">Sample listings for demonstration.</p>
        <Link className="home-v2-button home-v2-button--primary" href="/marketplace">Browse the marketplace <ArrowRight size={20} aria-hidden="true" /></Link>
      </section>

      <section className="home-v2-audiences" id="who-its-for" aria-labelledby="audiences-title">
        <div className="home-v2-section-heading"><h2 id="audiences-title">Whatever you collect, someone is buying</h2></div>
        <div className="home-v2-audience-grid">
          <article className="home-v2-audience-card">
            <div className="home-v2-audience-card__image"><Image src="/images/how-sellers.webp" alt="Seller photographing recyclable materials" width={960} height={720} sizes="(max-width: 767px) 90vw, 33vw" /></div>
            <div className="home-v2-audience-card__body"><h3>Individual sellers</h3><ul><li>Turn clutter into cash. List in minutes from your phone.</li><li>Reach buyers beyond your street.</li><li>You set the price, or mark it negotiable.</li></ul><Link href="/how-it-works">For sellers <ArrowRight size={18} aria-hidden="true" /></Link></div>
          </article>
          <article className="home-v2-audience-card">
            <div className="home-v2-audience-card__image"><MaterialPlaceholder label="Aggregator materials" className="home-v2-audience-card__placeholder" /></div>
            <div className="home-v2-audience-card__body"><h3>Aggregators</h3><ul><li>Find small lots in one place.</li><li>Build bulk quantities faster.</li><li>Sell on to recyclers.</li></ul><Link href="/for-aggregators">For aggregators <ArrowRight size={18} aria-hidden="true" /></Link></div>
          </article>
          <article className="home-v2-audience-card">
            <div className="home-v2-audience-card__image"><MaterialPlaceholder label="Recycler materials" className="home-v2-audience-card__placeholder" /></div>
            <div className="home-v2-audience-card__body"><h3>Recyclers</h3><ul><li>Source material directly.</li><li>See quantities and locations clearly.</li><li>Work with aggregators at scale.</li></ul><Link href="/for-recyclers">For recyclers <ArrowRight size={18} aria-hidden="true" /></Link></div>
          </article>
        </div>
      </section>

      <section className="home-v2-aggregation" id="for-aggregators" aria-labelledby="aggregation-title">
        <div><h2 id="aggregation-title">Small lots add up to big orders</h2><p className="home-v2-aggregation__copy">Individual sellers have small quantities. Aggregators combine them. Recyclers get the volume they need.</p></div>
        <AggregationDiagram />
      </section>

      <section className="home-v2-signin" id="sign-in-benefits" aria-labelledby="signin-title">
        <div className="home-v2-signin__copy"><h2 id="signin-title">Create a free account to see prices and contact buyers</h2>
          <ul>
            <li><MessageCircle aria-hidden="true" /><span>Message sellers and buyers</span><b>Coming soon</b></li>
            <li><Bookmark aria-hidden="true" /><span>Save listings you like</span><b>Coming soon</b></li>
            <li><Bell aria-hidden="true" /><span>Get alerts for materials near you</span><b>Coming soon</b></li>
            <li><ListChecks aria-hidden="true" /><span>Track your own listings and enquiries</span><b>Coming soon</b></li>
          </ul>
          <div className="home-v2-signin__actions"><Link className="home-v2-button home-v2-button--primary" href="/sign-up">Create a free account <ArrowRight size={20} aria-hidden="true" /></Link><Link className="home-v2-signin__existing" href="/sign-in">I already have an account</Link></div>
        </div>
        <div className="home-v2-signin-preview home-v2-float" aria-label="Sample home screen preview">
          <div className="home-v2-signin-preview__header"><div><span>Sample</span><h3>Welcome back</h3><p>Your materials, in one place.</p></div><div className="home-v2-signin-preview__avatar">S</div></div>
          <div className="home-v2-signin-preview__actions"><span><Recycle aria-hidden="true" /> List materials</span><span><Heart aria-hidden="true" /> Saved listings</span><span><MessageCircle aria-hidden="true" /> Enquiries</span></div>
          <div className="home-v2-signin-preview__list"><div><span className="home-v2-signin-preview__thumb"><Image src="/images/sample-3.webp" alt="" width={120} height={100} /></span><div><b>Sample PET bottles</b><small>Sample listing</small></div><strong>›</strong></div><div><span className="home-v2-signin-preview__thumb"><Image src="/images/sample-2.webp" alt="" width={120} height={100} /></span><div><b>Sample cardboard</b><small>Sample listing</small></div><strong>›</strong></div></div>
          <div className="home-v2-signin-preview__private"><span>Sample seller · Sample contact</span><span>Sample seller · Sample contact</span></div>
          <div className="home-v2-signin-preview__lock"><LockKeyhole size={17} aria-hidden="true" /> Sign in to see seller contacts</div>
        </div>
      </section>

      <section className="home-v2-safety" id="safety" aria-labelledby="safety-title">
        <div className="home-v2-safety-copy"><div className="home-v2-section-heading"><h2 id="safety-title">Trade <span>carefully.</span></h2></div><p className="home-v2-safety-copy__intro">Keep each agreement clear, and take time to check the details before handover.</p>
          <ol><li><span>01</span><p>Check the listing details and photos.</p></li><li><span>02</span><p>Ask questions before agreeing a price.</p></li><li><span>03</span><p>Agree weight and quality before handover.</p></li><li><span>04</span><p>Meet in a safe, public place or use a trusted collection arrangement.</p></li><li><span>05</span><p>Trash Better does not process payments or guarantee prices.</p></li></ol>
        </div>
        <HomeFaq />
      </section>

      <section className="home-v2-materials-marquee" aria-labelledby="materials-marquee-title">
        <h2 id="materials-marquee-title">What can you list?</h2>
        <div className="home-v2-materials-marquee__row" aria-label="Materials you can list">
          <div className="home-v2-materials-marquee__track">
            {[false, true].map((duplicate) => <div className="home-v2-materials-marquee__group" key={`row-one-${duplicate}`} aria-hidden={duplicate}>
              {materials.map((material) => <Link className="home-v2-material-pill" href={`/marketplace?category=${material.slug}`} tabIndex={duplicate ? -1 : undefined} key={material.slug}>
                <span className="home-v2-material-pill__icon">{material.image ? <Image src={material.image} alt="" width={96} height={96} /> : material.icon === "jerrycan" ? <Recycle size={24} aria-hidden="true" /> : <Boxes size={24} aria-hidden="true" />}</span><span>{material.name}</span>
              </Link>)}
            </div>)}
          </div>
        </div>
        <div className="home-v2-materials-marquee__row home-v2-materials-marquee__row--reverse" aria-label="More materials you can list">
          <div className="home-v2-materials-marquee__track">
            {[false, true].map((duplicate) => <div className="home-v2-materials-marquee__group" key={`row-two-${duplicate}`} aria-hidden={duplicate}>
              {[...materials].reverse().map((material) => <Link className="home-v2-material-pill" href={`/marketplace?category=${material.slug}`} tabIndex={duplicate ? -1 : undefined} key={material.slug}>
                <span className="home-v2-material-pill__icon">{material.image ? <Image src={material.image} alt="" width={96} height={96} /> : material.icon === "jerrycan" ? <Recycle size={24} aria-hidden="true" /> : <Boxes size={24} aria-hidden="true" />}</span><span>{material.name}</span>
              </Link>)}
            </div>)}
          </div>
        </div>
      </section>

      <section className="home-v2-final-cta" aria-labelledby="final-cta-title">
        <Image className="home-v2-final-cta__photo home-v2-final-cta__photo--left home-v2-float" src="/images/cat-plastic-bottles.webp" alt="" width={104} height={104} />
        <Image className="home-v2-final-cta__photo home-v2-final-cta__photo--right home-v2-float" src="/images/cat-aluminium-cans.webp" alt="" width={104} height={104} />
        <div className="home-v2-final-cta__card home-v2-float"><span>Sample</span><strong>PET bottles</strong><small>Ready for a better destination</small></div>
        <h2 id="final-cta-title">Your next ₦ is in that pile. <span>List it today.</span></h2><p>Start with what you have, then agree the price directly with your buyer.</p><div className="home-v2-actions"><Link className="home-v2-button home-v2-button--primary" href="/sign-up?next=/sell">Start earning <ArrowRight size={20} aria-hidden="true" /></Link><Link className="home-v2-button home-v2-button--secondary" href="/marketplace">Browse materials</Link></div>
      </section>
    </main>
    <SiteFooter />
    <MobileHelperBar />
  </>;
}
