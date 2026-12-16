"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function MobileHelperBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroActions = document.querySelector<HTMLElement>(".home-v2-copy .home-v2-actions");
    const finalCta = document.querySelector<HTMLElement>(".home-v2-final-cta");
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!heroActions) return;
    const update = () => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const heroOut = heroActions.getBoundingClientRect().bottom < 0;
      const nearFinal = finalCta ? finalCta.getBoundingClientRect().top < window.innerHeight : false;
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setVisible(mobile && heroOut && !nearFinal && !nearFooter);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <nav className={`home-v2-helper${visible ? " is-visible" : ""}`} aria-label="Quick actions" aria-hidden={!visible}>
    <Link className="home-v2-helper__primary" href="/sign-up?next=/sell" tabIndex={visible ? undefined : -1}>List materials</Link>
    <Link className="home-v2-helper__secondary" href="/marketplace" tabIndex={visible ? undefined : -1}>Browse</Link>
  </nav>;
}
