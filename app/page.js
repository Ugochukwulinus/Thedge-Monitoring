import Link from "next/link";
import { categories, products, wa } from "@/lib/content";
import { Media } from "@/components/ProductCard";
import { Scene, Reasons, CTA } from "@/components/Blocks";
import Alerts from "@/components/Alerts";
import Journey, { Wave } from "@/components/Journey";

const finder = [["diesel","Diesel / Fuel","#ff9d2e","M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"],["water","Water","#19b8e6","M3 9q3-3 6 0t6 0 6 0M3 15q3-3 6 0t6 0 6 0"],["lpg","LPG / Gas","#ff5a4f","M9 3h6v3H9zM7 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z"],["chemical","Chemicals","#8b6cff","M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8"],["vehicle","Vehicles","#22b573","M2 7h12v9H2zM14 10h4l3 3v3h-7zM6 19a2 2 0 1 0 0-.1M17 19a2 2 0 1 0 0-.1"]];
const catImage = { vehicle: "tnk-gf", stationary: "jjy-yld4-bs", industrial: "80ghz-radar" };
const ticker = ["Water tanks","Diesel tanks","Fuel depots","LPG cylinders","Chemical tanks","Silos","Tanker trucks","Generator tanks","Fire trucks"];

export default function Home() {
  return (
    <>
      <section className="hero night">
        <Scene name="hero" mobile="hero-m" />
        <div className="wrap">
          <h1><span><span>Know Your Level.</span></span><span><span>Any Tank.</span></span><span><span>Anywhere.</span></span></h1>
          <p className="rise">Real-time monitoring for water, diesel, fuel, LPG, chemical tanks and tanker trucks. Stop theft. Stop run-out. Save money.</p>
          <div className="actions rise"><Link href="/quote" className="btn gold">Get A Free Quote</Link>
            <a className="btn ghost" href={wa()} target="_blank" rel="noopener">Chat on WhatsApp</a></div>
          <div className="dash">
            <h2>Your tanks at a glance</h2>
            <ul>{[["Generator diesel",72,"#ffc61a"],["Water tank",46,"#19c8e6"],["LPG cylinder",23,"#ff7a1a"]].map(([n, v, c]) => <li key={n}><span>{n}<b>{v}%</b></span><i style={{ "--v": v + "%", "--c": c }} /></li>)}</ul>
          </div>
          <Alerts />
        </div>
        <div className="surf"><Wave /><Wave /></div>
      </section>
      <div className="ticker" role="img" aria-label={ticker.join(", ")}><div aria-hidden="true">{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}</div></div>
      <section><div className="wrap">
        <h2 data-reveal="">What do you want to monitor?</h2>
        <div className="finder">{finder.map(([id, l, c, d], i) => (
          <Link key={id} href={`/products?need=${id}`} style={{ "--c": c, "--i": i }} data-reveal="">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>{l}
          </Link>))}</div>
      </div></section>
      <section className="tint"><div className="wrap">
        <h2 data-reveal="">Our solutions</h2>
        <div className="rail">{categories.map((c, i) => (
          <Link key={c.id} href={`/products#${c.id}`} className="card product" data-reveal="" style={{ "--i": i }}>
            <Media p={products.find(p => p.slug === catImage[c.id])} />
            <h3>{c.name}</h3><p>{c.short}</p><span className="more">See products</span>
          </Link>))}</div>
      </div></section>
      <section className="band night"><Scene name="road" /><div className="wrap">
        <div className="glass" data-reveal="">
          <h2>Your fuel is on the road. So are we.</h2>
          <p>Follow fueling, drain and consumption on a map, for trucks, buses, tankers and construction machines.</p>
          <Link href="/products#vehicle" className="btn gold">See vehicle monitoring</Link>
        </div>
      </div></section>
      <section><div className="wrap"><h2 data-reveal="">How it works</h2><Journey /></div></section>
      <section className="tint"><div className="wrap"><h2 data-reveal="">Why choose THEDGE</h2><Reasons /></div></section>
      <CTA />
    </>
  );
}
