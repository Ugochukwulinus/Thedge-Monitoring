import Link from "next/link";
import { notFound } from "next/navigation";
import { products, categories, wa } from "@/lib/content";
import ProductCard, { Media } from "@/components/ProductCard";

export const dynamicParams = false;
export const generateStaticParams = () => products.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find(x => x.slug === slug);
  return p && { title: p.name, description: p.summary, alternates: { canonical: `/products/${slug}` } };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const p = products.find(x => x.slug === slug);
  if (!p) notFound();
  const cat = categories.find(c => c.id === p.cat);
  const others = products.filter(x => x.cat === p.cat && x.slug !== p.slug);
  const related = others.length ? others : products.filter(x => x.flagship || x.slug === "tnk-gh");
  return (<>
    <section><div className="wrap split top">
      <div>{(p.images || [null]).map((_, i) => <figure key={i}><Media p={p} i={i} />{p.captions && <figcaption>{p.captions[i]}</figcaption>}</figure>)}</div>
      <div>
        <Link href={`/products#${p.cat}`} className="more">Back to {cat.name}</Link>
        <h1>{p.name}</h1>
        <p className="ask">“{p.ask}”</p>
        <p className="lead">{p.summary}</p>
        <h2>What it does</h2>
        <p>{p.does}</p>
        <ul className="spec">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
        <h2>Best for</h2><p>{p.best}</p>
        {p.not && <p className="notfor">{p.not} For tankers, see the <Link href="/products#mobile">VF2 + UM15 bundle</Link>.</p>}
        <div className="actions">
          <Link href={`/quote?product=${p.slug}`} className="btn gold">Request a Quote for This Product</Link>
          <a className="btn line" href={wa(`Hello, I am interested in the ${p.name}.`)} target="_blank" rel="noopener">Ask on WhatsApp</a>
        </div>
      </div>
    </div></section>
    <section className="grey"><div className="wrap"><h2>{others.length ? `More for ${cat.name.toLowerCase()}` : "Our other solutions"}</h2><div className="grid">{related.map(r => <ProductCard key={r.slug} p={r} />)}</div></div></section>
  </>);
}
