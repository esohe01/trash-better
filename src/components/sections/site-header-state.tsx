import { SiteHeader } from "@/components/sections/site-header";
import { getSession } from "@/lib/session";

export async function SiteHeaderState() {
  const session = await getSession();
  return <SiteHeader isSignedIn={Boolean(session)} userName={session?.user.name ?? null} />;
}
