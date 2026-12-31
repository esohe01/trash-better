"use client";

import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/interactive";
import { authClient } from "@/lib/auth-client";

export function ForgotPasswordForm() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(data: FormData) {
    setPending(true);
    setError("");
    const result = await authClient.requestPasswordReset({ email: String(data.get("email") ?? "").trim(), redirectTo: "/reset-password" });
    setPending(false);
    if (result.error) setError("We couldn't send a reset link. Check the email and try again.");
    else setMessage("If an account exists for that email, a password reset link has been sent.");
  }
  return <form className="auth-form" action={submit}>
    {error ? <p className="auth-form__summary" role="alert">{error}</p> : null}
    {message ? <p className="auth-form__success" role="status">{message}</p> : null}
    <Input label="Email" name="email" type="email" autoComplete="email" required />
    <button className="ui-button ui-button--primary auth-form__submit" type="submit" disabled={pending}>{pending ? "Sending…" : "Send reset link"}</button>
    <p className="auth-form__switch"><Link href="/sign-in">Back to sign in</Link></p>
  </form>;
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(data: FormData) {
    const password = String(data.get("password") ?? "");
    if (password.length < 8) { setError("Use at least 8 characters."); return; }
    if (password !== String(data.get("confirmPassword") ?? "")) { setError("Passwords do not match."); return; }
    setPending(true);
    setError("");
    const result = await authClient.resetPassword({ newPassword: password, token });
    setPending(false);
    if (result.error) setError("This reset link is invalid or has expired. Request a new one.");
    else setMessage("Your password has been updated. You can sign in now.");
  }
  return <form className="auth-form" action={submit}>
    {error ? <p className="auth-form__summary" role="alert">{error}</p> : null}
    {message ? <p className="auth-form__success" role="status">{message} <Link href="/sign-in">Sign in</Link></p> : null}
    {!message ? <><Input label="New password" name="password" type="password" autoComplete="new-password" minLength={8} required /><Input label="Confirm new password" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required /><button className="ui-button ui-button--primary auth-form__submit" type="submit" disabled={pending}>{pending ? "Saving…" : "Save new password"}</button></> : null}
  </form>;
}
