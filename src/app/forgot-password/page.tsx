import Link from "next/link";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata = { title: "Reset your password — Trash Better" };

export default function ForgotPasswordPage() {
  return <main className="auth-page"><section className="auth-page__form-panel"><Link className="auth-wordmark" href="/">Trash Better</Link><div className="auth-page__form-content"><p className="auth-page__eyebrow">ACCOUNT ACCESS</p><h1>Reset your <em>password</em></h1><p className="auth-page__intro">Enter your account email and we’ll send a link to choose a new password.</p><ForgotPasswordForm /></div></section><aside className="auth-page__aside"><p>Your waste deserves a <em>better destination.</em></p><span>Marketplace for recyclable materials</span></aside></main>;
}
