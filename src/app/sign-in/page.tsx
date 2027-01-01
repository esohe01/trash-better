import { redirect } from "next/navigation";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { getSession } from "@/lib/session";

export const metadata = { title: "Sign in — Trash Better" };
export const instant = false;

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const redirectTo = next?.startsWith("/") && !next.startsWith("//") ? next : "/home";
  if (await getSession()) redirect("/home");
  return <main className="auth-page"><section className="auth-page__form-panel"><Link className="auth-wordmark" href="/">Trash Better</Link><div className="auth-page__form-content"><p className="auth-page__eyebrow">YOUR MARKETPLACE ACCOUNT</p><h1>Welcome <em>back</em></h1><p className="auth-page__intro">Sign in to manage your profile and connect with material sellers.</p><AuthForm mode="sign-in" redirectTo={redirectTo} /></div></section><AuthAside /></main>;
}

function AuthAside() {
  return <aside className="auth-page__aside"><p>Your waste deserves a <em>better destination.</em></p><span>Marketplace for recyclable materials</span></aside>;
}
