import Link from "next/link";
import { categories, products, wa } from "@/lib/content";
import { Media } from "@/components/ProductCard";
import { Steps, Reasons, CTA } from "@/components/Blocks";

const finder = [["diesel","Diesel / Fuel"],["water","Water"],["lpg","LPG / Gas"],["chemical","Chemicals"],["vehicle","Vehicles"]];
const catImage = { vehicle: "tnk-gf", stationary: "jjy-yld4-bs", industrial: "80ghz-radar" };

export default function Home() {
  return (
    <>
      <section className="hero dark"><div className="wrap split">
        <div>
          <h1>Know Your Level.<br/>Any Tank. <em>Anywhere.</em></h1>
          <p>Real-time monitoring for water, diesel, fuel, LPG, chemical tanks and tanker trucks. Stop theft. Stop run-out. Save money.</p>
          <div className="actions"><Link href="/quote" className="btn gold">Get A Free Quote</Link>
            <a className="btn ghost" href={wa()} target="_blank" rel="noopener">Chat on WhatsApp</a></div>
        </div>
        <figure className="demo">
          <div className="tank" aria-hidden="true"><div className="fluid"/><div className="scan"/><strong>72%</strong></div>
          <figcaption>Demonstration only, not live sensor data</figcaption>
        </figure>
      </div></section>
      <div className="trust"><div className="wrap">{["Real-time monitoring","Theft & leakage alerts","Remote tank visibility","Local installation & support"].map(t => <span key={t}>✓ {t}</span>)}</div></div>
      <section><div className="wrap center">
        <h2>What do you want to monitor?</h2>
        <div className="chips">{finder.map(([id, l]) => <Link key={id} href={`/products?need=${id}`}>{l}</Link>)}</div>
      </div></section>
      <section className="grey"><div className="wrap">
        <h2>Our solutions</h2>
        <div className="grid">{categories.map(c => (
          <Link key={c.id} href={`/products#${c.id}`} className="card product">
            <Media p={products.find(p => p.slug === catImage[c.id])} />
            <h3>{c.name}</h3><p>{c.short}</p><span className="more">See products →</span>
          </Link>))}</div>
      </div></section>
      <section><div className="wrap">
        <h2>Don&apos;t guess what is in your tank</h2>
        <div className="grid two">
          <div className="card"><h3>Without monitoring</h3><p>Fuel losses go unnoticed, tanks run dry unexpectedly and someone has to check levels by hand.</p></div>
          <div className="card accent"><h3>With THEDGE</h3><p>See your level on your phone and get alerts for theft, leakage, low level and refill.</p></div>
        </div>
      </div></section>
      <section className="grey"><div className="wrap"><h2>How it works</h2><Steps /></div></section>
      <section><div className="wrap"><h2>Why choose THEDGE</h2><Reasons /></div></section>
      <CTA />
    </>
  );
}
