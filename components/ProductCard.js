import Link from "next/link";
export function Media({ p, i = 0 }) {
  return (
    <div className="media">
      <img src={`/img/${p.images[i]}.webp`} alt={p.render ? `3D concept image of ${p.name}` : p.captions?.[i] || p.name} width="900" height="900" loading="lazy" />
      {p.render && <span className="tag">3D concept</span>}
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
