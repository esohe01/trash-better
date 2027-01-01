import Link from "next/link";
import { ResetPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata = { title: "Choose a new password — Trash Better" };
export const instant = false;

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return <main className="auth-page"><section className="auth-page__form-panel"><Link className="auth-wordmark" href="/">Trash Better</Link><div className="auth-page__form-content"><p className="auth-page__eyebrow">ACCOUNT ACCESS</p><h1>Choose a new <em>password</em></h1><p className="auth-page__intro">Use at least 8 characters for your new password.</p>{token ? <ResetPasswordForm token={token} /> : <p className="auth-form__summary" role="alert">This reset link is missing or invalid. <Link href="/forgot-password">Request a new link</Link>.</p>}</div></section><aside className="auth-page__aside"><p>Your waste deserves a <em>better destination.</em></p><span>Marketplace for recyclable materials</span></aside></main>;
}
