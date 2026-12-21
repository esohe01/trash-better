export default function MarketplaceLoading() {
  return <main className="marketplace-page" aria-busy="true" aria-label="Loading marketplace listings">
    <header className="marketplace-heading"><span className="ui-skeleton marketplace-loading-eyebrow" /><span className="ui-skeleton marketplace-loading-title" /><span className="ui-skeleton marketplace-loading-copy" /></header>
    <div className="marketplace-loading-layout"><aside><span className="ui-skeleton marketplace-loading-filter" /></aside><section><p className="sr-only" role="status">Loading sample listings</p><div className="marketplace-grid">{Array.from({ length: 6 }, (_, index) => <article className="marketplace-loading-card" key={index}><span className="ui-skeleton marketplace-loading-image" /><span className="ui-skeleton marketplace-loading-line" /><span className="ui-skeleton marketplace-loading-line marketplace-loading-line--short" /><span className="ui-skeleton marketplace-loading-line" /></article>)}</div></section></div>
  </main>;
}
