"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, House, Menu, MessageCircle, Plus, Search, UserRound, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const links = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "How it works", href: "/how-it-works" },
  { label: "For aggregators", href: "/for-aggregators" },
  { label: "For recyclers", href: "/for-recyclers" },
];

export function SiteHeader({ isSignedIn, userName }: { isSignedIn: boolean; userName: string | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const accountButton = useRef<HTMLButtonElement>(null);
  const isAuthPage = ["/sign-in", "/sign-up", "/forgot-password", "/reset-password"].some((route) => pathname === route || pathname.startsWith(`${route}/`));

  useEffect(() => {
    document.documentElement.dataset.appState = isSignedIn ? "app" : "public";
    return () => { delete document.documentElement.dataset.appState; };
  }, [isSignedIn]);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen && !accountOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (menuOpen) { setMenuOpen(false); menuButton.current?.focus(); }
        if (accountOpen) { setAccountOpen(false); accountButton.current?.focus(); }
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen, accountOpen]);

  if (isAuthPage) return null;

  return <>
    {isSignedIn ? <header className={`site-header site-header--app${isScrolled ? " site-header--scrolled" : ""}`}><div className="site-header__inner">
      <Link className="site-header__brand" href="/home" aria-label="Trash Better home">Trash Better</Link>
      <nav className="site-header__nav" aria-label="App navigation"><Link href="/home" aria-current={pathname === "/home" ? "page" : undefined}>Home</Link><Link href="/marketplace" aria-current={pathname.startsWith("/marketplace") ? "page" : undefined}>Marketplace</Link><Link href="/messages" aria-current={pathname === "/messages" ? "page" : undefined}>Messages</Link></nav>
      <form className="site-header__search" action="/marketplace"><label className="sr-only" htmlFor="header-search">Search materials</label><Search size={18} aria-hidden="true" /><input id="header-search" name="q" placeholder="Search materials" /><button type="submit" aria-label="Submit search"><ArrowRight size={17} /></button></form>
      <div className="site-header__account"><Link className="ui-button ui-button--primary" href="/sell">List materials</Link><button ref={accountButton} className="site-header__avatar" type="button" aria-label={`Account menu${userName ? ` for ${userName}` : ""}`} aria-haspopup="menu" aria-expanded={accountOpen} onClick={() => setAccountOpen((open) => !open)}><UserRound size={19} /></button>{accountOpen ? <div className="site-header__account-menu" role="menu"><Link role="menuitem" href="/account">Profile</Link><Link role="menuitem" href="/sell">My listings</Link><Link role="menuitem" href="/settings">Settings</Link><button role="menuitem" type="button" onClick={async () => { await authClient.signOut(); router.push("/"); router.refresh(); }}>Sign out</button></div> : null}</div>
    </div></header> : <header className={`site-header site-header--public${pathname === "/" ? " site-header--marketing" : ""}${isScrolled ? " site-header--scrolled" : ""}`}><div className="site-header__inner">
      <Link className="site-header__brand" href="/" aria-label="Trash Better home">Trash Better</Link>
      <nav className="site-header__nav" aria-label="Main navigation">{links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</nav>
      <div className="site-header__actions"><Link className="site-header__signin" href="/sign-in">Sign in</Link><Link className="ui-button ui-button--primary" href="/sign-in?next=/sell">List materials</Link></div>
      <button ref={menuButton} className="site-header__menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="public-mobile-menu" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
      {menuOpen ? <div className="site-header__mobile-sheet" id="public-mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu"><nav aria-label="Mobile navigation">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowRight size={16} /></Link>)}<Link href="/about" onClick={() => setMenuOpen(false)}>About<ArrowRight size={16} /></Link></nav><div className="site-header__mobile-actions"><Link href="/sign-in" onClick={() => setMenuOpen(false)}>Sign in</Link><Link className="ui-button ui-button--primary" href="/sign-in?next=/sell" onClick={() => setMenuOpen(false)}>List materials</Link></div></div> : null}
    </header>}
    {isSignedIn ? <nav className="app-bottom-bar" aria-label="App navigation">
      <Link href="/home" aria-current={pathname === "/home" ? "page" : undefined}><House size={20} aria-hidden="true" /><span>Home</span></Link><Link href="/marketplace" aria-current={pathname.startsWith("/marketplace") ? "page" : undefined}><Search size={20} aria-hidden="true" /><span>Marketplace</span></Link><Link className="app-bottom-bar__sell" href="/sell" aria-label="Sell materials"><span><Plus size={23} /></span><span>Sell</span></Link><Link href="/messages" aria-current={pathname === "/messages" ? "page" : undefined}><MessageCircle size={20} aria-hidden="true" /><span>Messages</span></Link><Link href="/account" aria-current={pathname === "/account" ? "page" : undefined}><UserRound size={20} aria-hidden="true" /><span>Profile</span></Link>
    </nav> : null}
  </>;
}
