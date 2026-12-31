"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "@/components/ui/interactive";
import { authClient } from "@/lib/auth-client";

type AuthFormProps = { mode: "sign-in" | "sign-up"; redirectTo?: string };

export function AuthForm({ mode, redirectTo = "/home" }: AuthFormProps) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const isSignUp = mode === "sign-up";

  async function submit(formData: FormData) {
    setPending(true);
    setError("");
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const result = isSignUp
      ? await authClient.signUp.email({
          name: String(formData.get("name") ?? "").trim(),
          email,
          password,
          callbackURL: redirectTo,
        })
      : await authClient.signIn.email({ email, password, callbackURL: redirectTo });

    setPending(false);
    if (result.error) {
      setError(isSignUp ? "We couldn't create your account. Check your details and try again." : "Email or password is incorrect.");
      return;
    }
    if (isSignUp) {
      const profileResponse = await fetch("/api/account", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fullName: String(formData.get("name") ?? "").trim(),
          phone: String(formData.get("phone") ?? "").trim(),
          state: "",
          city: "",
          avatarUrl: "",
        }),
      });
      if (!profileResponse.ok) {
        router.push("/account");
        router.refresh();
        return;
      }
    }
    router.push(redirectTo);
    router.refresh();
  }

  return <form className="auth-form" action={submit}>
    {error ? <p className="auth-form__summary" role="alert" aria-live="polite">{error}</p> : null}
    {isSignUp ? <>
      <Input label="Full name" name="name" autoComplete="name" required minLength={2} />
      <Input label="Phone / WhatsApp number" name="phone" type="tel" autoComplete="tel" placeholder="+2348012345678" required pattern="^\\+[1-9][0-9]{7,14}$" hint="Use international format, beginning with + and the country code." />
    </> : null}
    <Input label="Email" name="email" type="email" autoComplete="email" required />
    <div className="auth-password-field">
      <Input label="Password" name="password" type={showPassword ? "text" : "password"} autoComplete={isSignUp ? "new-password" : "current-password"} required minLength={8} />
      <button type="button" className="auth-password-field__toggle" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button>
    </div>
    {!isSignUp ? <Link className="auth-form__forgot" href="/forgot-password">Forgot password?</Link> : null}
    <button className="ui-button ui-button--primary auth-form__submit" type="submit" disabled={pending}>{pending ? "Please wait…" : isSignUp ? "Create account" : "Sign in"}</button>
    <p className="auth-form__switch">{isSignUp ? "Already have an account?" : "New to Trash Better?"} <Link href={isSignUp ? "/sign-in" : "/sign-up"}>{isSignUp ? "Sign in" : "Create an account"}</Link></p>
    {isSignUp ? <p className="auth-form__terms">By creating an account, you agree to use Trash Better to list, discover and source recyclable materials.</p> : null}
  </form>;
}
