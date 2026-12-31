import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export const metadata = { title: "Home — Trash Better" };
export const instant = false;

export default async function HomePage() {
  const session = await getSession();
  if (!session) redirect("/sign-in?next=/home");
  return <main className="home-v1-shell"><p className="profile-page__eyebrow">YOUR MARKETPLACE</p><h1>Welcome to Trash Better</h1><p>Your account is ready. Your home is being set up.</p><Link className="ui-button ui-button--primary" href="/marketplace">Browse sample materials</Link></main>;
}
