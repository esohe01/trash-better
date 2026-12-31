import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/auth/profile-form";
import { db } from "@/db/client";
import { businessProfiles, users } from "@/db/schema";
import { getSession } from "@/lib/session";

export const metadata = { title: "Your account — Trash Better" };
export const instant = false;

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/sign-in?next=/account");
  const [profile] = await db.select().from(users).where(eq(users.id, session.user.id)).limit(1);
  if (!profile) redirect("/sign-in");
  const [businessProfile] = await db.select().from(businessProfiles).where(eq(businessProfiles.userId, profile.id)).limit(1);
  return <main className="profile-page"><header><p className="profile-page__eyebrow">YOUR ACCOUNT</p><h1>Profile details</h1><p>Keep your contact and location information current.</p></header><section className="profile-page__panel"><ProfileForm fullName={profile.fullName} email={profile.email} phone={profile.phone ?? ""} state={profile.state ?? ""} city={profile.city ?? ""} avatarUrl={profile.avatarUrl ?? ""} businessProfile={businessProfile ?? null} /></section></main>;
}
