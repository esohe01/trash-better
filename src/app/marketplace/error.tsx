"use client";

import { CircleAlert } from "lucide-react";

export default function MarketplaceError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="marketplace-page marketplace-error" role="alert">
    <div className="marketplace-error__icon"><CircleAlert size={42} aria-hidden="true" /></div>
    <h1>We couldn’t load these materials</h1>
    <p>There was a problem showing the sample listings. Please try again.</p>
    <button className="ui-button ui-button--primary" type="button" onClick={reset}>Try again</button>
  </main>;
}
