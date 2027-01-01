"use client";

import { useState } from "react";
import { Input } from "@/components/ui/interactive";

type BusinessValues = { businessName: string; businessType: string; description: string | null; state: string; city: string };
type ProfileFormProps = { fullName: string; email: string; phone: string; state: string; city: string; avatarUrl: string; businessProfile?: BusinessValues | null };
type FieldErrors = Partial<Record<"fullName" | "phone" | "state" | "city" | "avatarUrl" | "businessName" | "businessType" | "businessDescription" | "businessState" | "businessCity", string[]>>;

export function ProfileForm({ fullName, email, phone, state, city, avatarUrl, businessProfile }: ProfileFormProps) {
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isBusiness, setIsBusiness] = useState(Boolean(businessProfile));
  async function submit(data: FormData) {
    setPending(true);
    setNotice("");
    const response = await fetch("/api/account", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        fullName: data.get("fullName"), phone: data.get("phone"), state: data.get("state"),
          city: data.get("city"), avatarUrl: data.get("avatarUrl"), isBusiness: data.get("isBusiness") === "on",
          businessName: data.get("businessName") ?? "", businessType: data.get("businessType") ?? "other",
          businessDescription: data.get("businessDescription") ?? "", businessState: data.get("businessState") ?? "",
          businessCity: data.get("businessCity") ?? "",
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
    <label className="profile-form__business-toggle"><input type="checkbox" name="isBusiness" checked={isBusiness} onChange={(event) => setIsBusiness(event.target.checked)} /> <span>I represent a business</span></label>
    {isBusiness ? <fieldset className="profile-form__business" id="business-profile"><legend>Business profile</legend>
      <Input label="Business name" name="businessName" defaultValue={businessProfile?.businessName ?? ""} required error={errors.businessName?.[0]} />
      <label className="ui-field"><span className="ui-field__label">Business type</span><select className="ui-control" name="businessType" defaultValue={businessProfile?.businessType ?? "other"}><option value="aggregator">Aggregator</option><option value="recycler">Recycler</option><option value="other">Other</option></select>{errors.businessType?.[0] ? <span className="ui-field__error">{errors.businessType[0]}</span> : null}</label>
      <label className="ui-field"><span className="ui-field__label">Description</span><textarea className="ui-control profile-form__description" name="businessDescription" defaultValue={businessProfile?.description ?? ""} maxLength={1000} />{errors.businessDescription?.[0] ? <span className="ui-field__error">{errors.businessDescription[0]}</span> : null}</label>
      <div className="profile-form__row"><Input label="Business state" name="businessState" defaultValue={businessProfile?.state ?? ""} required error={errors.businessState?.[0]} /><Input label="Business city" name="businessCity" defaultValue={businessProfile?.city ?? ""} required error={errors.businessCity?.[0]} /></div>
    </fieldset> : null}
    <button className="ui-button ui-button--primary" type="submit" disabled={pending}>{pending ? "Saving…" : "Save profile"}</button>
  </form>;
}
