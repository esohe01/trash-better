import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/sections/site-footer";

const comingSoonPages: Record<string, string> = {
  marketplace: "Marketplace",
  sell: "List your materials",
  "how-it-works": "How it works",
  "for-aggregators": "For aggregators",
  "for-recyclers": "For recyclers",
  about: "About Trash Better",
  safety: "Safety",
  terms: "Terms of service",
  privacy: "Privacy",
  "sign-in": "Sign in",
  "sign-up": "Create your account",
  profile: "Your profile",
  settings: "Settings",
  dashboard: "Home",
  saved: "Saved materials",
  messages: "Messages",
};

export function generateStaticParams() {
  return Object.keys(comingSoonPages).map((slug) => ({ slug: [slug] }));
}

export default async function ComingSoonPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const title = comingSoonPages[slug.join("/")];
  if (!title) notFound();

  return <><main className="coming-page"><div className="coming-page__content"><p className="front-door__eyebrow">TRASH BETTER</p><span className="coming-page__label">COMING SOON</span><h1>{title}</h1><p>This part of Trash Better is in the works. Come back soon to continue.</p><Link className="ui-button ui-button--secondary" href="/"><ArrowLeft size={17} aria-hidden="true" /> Back to home</Link></div></main><SiteFooter /></>;
}
