const nairametrics = "https://nairametrics.com/2026/04/07/scavengers-earn-n400000-monthly-as-recycling-business-grows-in-nigeria/";
const leadership = "https://leadership.ng/";

const rows = [
  { material: "Plastic bottles, coloured", price: "₦200 per kg", place: "Ifako-Ijaiye and Ojo, Lagos, 2026", source: <><a href={nairametrics} target="_blank" rel="noreferrer">Nairametrics (Apr 2026)</a>; <a href={leadership} target="_blank" rel="noreferrer">Leadership (Dec 2026)</a></> },
  { material: "Plastic bottles, clear", price: "₦250 per kg", place: "Ifako-Ijaiye and Ojo, Lagos, 2026", source: <><a href={nairametrics} target="_blank" rel="noreferrer">Nairametrics (Apr 2026)</a>; <a href={leadership} target="_blank" rel="noreferrer">Leadership (Dec 2026)</a></> },
  { material: "Cardboard / cartons (collector selling)", price: "₦250 to ₦300 per kg", place: "Orile, Lagos, Apr 2026", source: <a href={nairametrics} target="_blank" rel="noreferrer">Nairametrics (Apr 2026)</a> },
  { material: "High-grade scrap metal", price: "Reported above ₦800,000 per tonne (₦800 per kg)", place: "Nigeria, Apr 2026, source not named", source: <a href={nairametrics} target="_blank" rel="noreferrer">Nairametrics (Apr 2026)</a> },
  ...["Aluminium cans", "Glass bottles", "Plastic containers", "Tin cans"].map((material) => ({ material, price: `[OWNER TO CONFIRM price per kg]`, place: "", source: null })),
];

export function PriceGuide() {
  return <section className="home-v3-price-guide" id="price-guide" aria-labelledby="price-guide-title">
    <div className="home-v2-section-heading"><h2 id="price-guide-title">What buyers are paying</h2><p>Reported prices, Lagos. Always confirm with the buyer.</p></div>
    <div className="home-v3-price-guide__table-wrap">
      <table className="home-v3-price-guide__table"><thead><tr><th scope="col">Material</th><th scope="col">Reported price</th><th scope="col">Where and when</th><th scope="col">Source</th></tr></thead>
        <tbody>{rows.map((row) => <tr key={row.material}><th scope="row">{row.material}</th><td>{row.price.startsWith("[OWNER TO CONFIRM") ? <span className="home-v3-price-guide__placeholder">{row.price}</span> : row.price}</td><td>{row.place}</td><td>{row.source}</td></tr>)}</tbody>
      </table>
    </div>
    <div className="home-v3-price-guide__cards">{rows.map((row) => <article className="home-v3-price-guide__card" key={row.material}>
      <h3>{row.material}</h3><p><strong>Reported price</strong>{row.price.startsWith("[OWNER TO CONFIRM") ? <span className="home-v3-price-guide__placeholder">{row.price}</span> : <span>{row.price}</span>}</p>
      {row.place && <p><strong>Where and when</strong><span>{row.place}</span></p>}{row.source && <p><strong>Source</strong><span>{row.source}</span></p>}
    </article>)}</div>
    <p className="home-v3-price-guide__footnote">These are prices reported in news articles, not Trash Better prices. Real prices change daily and depend on quality, quantity and location.</p>
  </section>;
}
