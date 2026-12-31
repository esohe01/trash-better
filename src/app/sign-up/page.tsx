import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { getSession } from "@/lib/session";

export const metadata = { title: "Create an account — Trash Better" };
export const instant = false;

export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const redirectTo = next?.startsWith("/") && !next.startsWith("//") ? next : "/home";
  if (await getSession()) redirect("/home");
  return <main className="auth-page"><section className="auth-page__form-panel"><Link className="auth-wordmark" href="/">Trash Better</Link><div className="auth-page__form-content"><p className="auth-page__eyebrow">JOIN THE MARKETPLACE</p><h1>Join <em>Trash Better</em></h1><p className="auth-page__intro">Create your account to list, discover and source recyclable materials.</p><AuthForm mode="sign-up" redirectTo={redirectTo} /></div></section><aside className="auth-page__aside"><p>Your waste deserves a <em>better destination.</em></p><span>Marketplace for recyclable materials</span></aside></main>;
}
