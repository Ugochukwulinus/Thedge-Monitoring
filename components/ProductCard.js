import Link from "next/link";
import Art from "./Art";
export function Media({ p, i = 0 }) {
  return (
    <div className="media">
      {p.images ? <img src={`/img/${p.images[i]}.webp`} alt={p.captions?.[i] || p.name} width="900" height="900" loading="lazy" />
        : <><Art type={p.art} label={`Illustration of ${p.name}`} /><span className="tag">Illustration</span></>}
    </div>
  );
}
export default function ProductCard({ p }) {
  return (
    <Link href={`/products/${p.slug}`} className="card product" data-reveal="">
      <Media p={p} />
      <h3>{p.name}</h3>
      <p>{p.summary}</p>
      <span className="more">View product</span>
    </Link>
  );
}
