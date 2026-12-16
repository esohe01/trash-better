import Link from "next/link";

const footerGroups = [
  { title: "Marketplace", links: [{ label: "Browse materials", href: "/marketplace" }, { label: "List materials", href: "/sell" }] },
  { title: "Company", links: [{ label: "About Trash Better", href: "/about" }, { label: "How it works", href: "/how-it-works" }] },
  { title: "Legal", links: [{ label: "Safety", href: "/safety" }, { label: "Terms of service", href: "/terms" }, { label: "Privacy", href: "/privacy" }] },
];

export function SiteFooter() {
  return <footer className="site-footer"><div className="site-footer__inner">
    <div className="site-footer__brand"><Link href="/" className="site-footer__wordmark">Trash Better</Link><p>Your waste deserves a better destination.</p><Link className="site-footer__cta" href="/sell">List your materials <span aria-hidden="true">→</span></Link></div>
    {footerGroups.map((group) => <nav className="site-footer__group" key={group.title} aria-label={group.title}><h2>{group.title}</h2>{group.links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</nav>)}
  </div><div className="site-footer__bottom"><span>© 2026 Trash Better</span><span>Sample data is labelled on the site.</span></div></footer>;
}
