"use client";

import { useState } from "react";
import { Input } from "@/components/ui/interactive";

type ProfileFormProps = { fullName: string; email: string; phone: string; state: string; city: string; avatarUrl: string };
type FieldErrors = Partial<Record<"fullName" | "phone" | "state" | "city" | "avatarUrl", string[]>>;

export function ProfileForm({ fullName, email, phone, state, city, avatarUrl }: ProfileFormProps) {
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  async function submit(data: FormData) {
    setPending(true);
    setNotice("");
    const response = await fetch("/api/account", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        fullName: data.get("fullName"), phone: data.get("phone"), state: data.get("state"),
        city: data.get("city"), avatarUrl: data.get("avatarUrl"),
      }),
    });
    const result: { error?: string; fields?: FieldErrors } = await response.json();
    setPending(false);
    if (!response.ok) { setErrors(result.fields ?? {}); setNotice(result.error ?? "We couldn't save your profile."); return; }
    setErrors({});
    setNotice("Profile saved.");
  }
  return <form className="profile-form" action={submit}>
    {notice ? <p className={errors && Object.keys(errors).length ? "auth-form__summary" : "auth-form__success"} role={Object.keys(errors).length ? "alert" : "status"}>{notice}</p> : null}
    <Input label="Full name" name="fullName" autoComplete="name" defaultValue={fullName} required error={errors.fullName?.[0]} />
    <Input label="Email" name="email" type="email" defaultValue={email} disabled hint="Your sign-in email cannot be changed here." />
    <Input label="Phone / WhatsApp number" name="phone" type="tel" autoComplete="tel" defaultValue={phone} placeholder="+2348012345678" required error={errors.phone?.[0]} hint="Use E.164 format, beginning with + and the country code." />
    <div className="profile-form__row"><Input label="State" name="state" defaultValue={state} autoComplete="address-level1" error={errors.state?.[0]} /><Input label="City" name="city" defaultValue={city} autoComplete="address-level2" error={errors.city?.[0]} /></div>
    <Input label="Avatar image URL (optional)" name="avatarUrl" type="url" defaultValue={avatarUrl} error={errors.avatarUrl?.[0]} />
    <button className="ui-button ui-button--primary" type="submit" disabled={pending}>{pending ? "Saving…" : "Save profile"}</button>
  </form>;
}
