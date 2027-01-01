import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export const instant = false;

export default async function DashboardRedirectPage() {
  if (!await getSession()) redirect("/sign-in?next=/dashboard");
  redirect("/home");
}
