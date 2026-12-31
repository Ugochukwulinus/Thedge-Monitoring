import Link from "next/link";
import { Media } from "./ProductCard";
export default function ProductRow({ p }) {
  return (
    <article className={p.flagship ? "prow flagship card" : "prow card"} data-reveal="">
      <Media p={p} />
      <div>
        {p.flagship && <p className="badge">Our flagship</p>}
        <h3><Link href={`/products/${p.slug}`}>{p.name}</Link></h3>
        <p className="ask">“{p.ask}”</p>
        <p>{p.summary}</p>
        <ul className="spec">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
        <div className="actions">
          <Link href={`/quote?product=${p.slug}`} className="btn gold">Get a quote</Link>
          <Link href={`/products/${p.slug}`} className="btn line" aria-label={`See details: ${p.name}`}>See details</Link>
        </div>
      </div>
    </article>
  );
}
