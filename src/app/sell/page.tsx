import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export const metadata = { title: "List materials — Trash Better" };
export const instant = false;

export default async function SellPage() {
  const session = await getSession();
  if (!session) redirect("/sign-in?next=/sell");
  return <main className="standard-info-page"><header><p className="standard-info-page__eyebrow">SELL ON TRASH BETTER</p><h1>List your materials</h1><p className="standard-info-page__intro">Your account is ready. Listing creation will be available in the next phase.</p></header><Link className="ui-button ui-button--primary" href="/home">Go to your home</Link></main>;
}
