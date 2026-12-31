import { categories, products } from "@/lib/content";
import ProductRow from "@/components/ProductRow";
import { PageHead, CTA } from "@/components/Blocks";
export const metadata = { title: "Products & Services", description: "Three tank monitoring solutions: radar for stationary tanks, a bundle for mobile tankers, and non-invasive sensors for LPG and gas.", alternates: { canonical: "/products" } };
export default function Page() {
  return (<>
    <PageHead title="Products & Services" sub="Three solutions we specialise in. We supply, install and support each one." />
    <section><div className="wrap">
      <div className="jump" role="group" aria-label="Solutions">{categories.map(c => <a key={c.id} href={`#${c.id}`} style={{ "--c": c.color }}>{c.name}</a>)}</div>
      {categories.map(c => (
        <div key={c.id} id={c.id} className="solution" style={{ "--c": c.color }}>
          <h2>{c.name}</h2>
          <p className="sol">{c.solution}</p>
          {products.filter(p => p.cat === c.id).map(p => <ProductRow key={p.slug} p={p} />)}
        </div>))}
    </div></section>
    <CTA />
  </>);
}
