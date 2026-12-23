export default function ListingDetailLoading() {
  return <main className="listing-detail" aria-busy="true" aria-label="Loading sample listing">
    <span className="ui-skeleton marketplace-loading-back" />
    <div className="listing-detail__layout"><section><span className="ui-skeleton marketplace-loading-image listing-loading-image" /><div className="marketplace-loading-thumbs">{Array.from({ length: 4 }, (_, index) => <span className="ui-skeleton" key={index} />)}</div></section><section><span className="ui-skeleton marketplace-loading-eyebrow" /><span className="ui-skeleton marketplace-loading-detail-title" /><span className="ui-skeleton marketplace-loading-copy" /><div className="marketplace-loading-facts">{Array.from({ length: 3 }, (_, index) => <span className="ui-skeleton" key={index} />)}</div><span className="ui-skeleton marketplace-loading-line" /><span className="ui-skeleton marketplace-loading-line" /><span className="ui-skeleton marketplace-loading-line marketplace-loading-line--short" /><p className="sr-only" role="status">Loading sample listing details</p></section></div>
  </main>;
}
