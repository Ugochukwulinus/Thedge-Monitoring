import Link from "next/link";
import { categories, products, wa } from "@/lib/content";
import { Media } from "@/components/ProductCard";
import { Scene, Reasons, CTA } from "@/components/Blocks";
import Alerts from "@/components/Alerts";
import Journey, { Wave } from "@/components/Journey";

const ticker = ["Water tanks","Diesel tanks","Petrol stations","Fuel depots","LPG cylinders","Chemical tanks","Ammonia tanks","Tanker trucks","Generator tanks"];

export default function Home() {
  return (
    <>
      <section className="hero night">
        <Scene name="hero" mobile="hero-m" />
        <div className="wrap">
          <h1><span><span>Know Your Level.</span></span><span><span>Any Tank.</span></span><span><span>Anywhere.</span></span></h1>
          <p className="rise">Real-time monitoring for stationary tanks, mobile tankers, LPG and gas. Stop theft. Stop run-out. Save money.</p>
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
        <h2 data-reveal="">Three solutions. Done properly.</h2>
        <p className="sub" data-reveal="">We specialise in three kinds of monitoring, so you get the right system the first time.</p>
        <div className="rail">{categories.map((c, i) => (
          <Link key={c.id} href={`/products#${c.id}`} className="card product solcard" data-reveal="" style={{ "--i": i, "--c": c.color }}>
            <Media p={products.find(p => p.slug === c.image)} />
            <h3>{c.name}</h3><p className="sol">{c.solution}</p><p>{c.short}</p><span className="more">See the solution</span>
          </Link>))}</div>
      </div></section>
      <section className="tint"><div className="wrap">
        <h2 data-reveal="">Which one sounds like you?</h2>
        <div className="asks">{products.map((p, i) => (
          <Link key={p.slug} href={`/products/${p.slug}`} data-reveal="" style={{ "--c": categories.find(c => c.id === p.cat).color, "--i": i % 3 }}>
            <q>{p.ask}</q><span>{p.name}</span>
          </Link>))}</div>
      </div></section>
      <section className="band night"><Scene name="road" /><div className="wrap">
        <div className="glass" data-reveal="">
          <h2>Your fuel is on the road. So are we.</h2>
          <p>Follow fueling, drain and consumption on a map, for petrol tankers, delivery trucks, construction and mining vehicles.</p>
          <Link href="/products#mobile" className="btn gold">See tanker monitoring</Link>
        </div>
      </div></section>
      <section><div className="wrap"><h2 data-reveal="">How it works</h2><Journey /></div></section>
      <section className="tint"><div className="wrap"><h2 data-reveal="">Why choose THEDGE</h2><Reasons /></div></section>
      <CTA />
    </>
  );
}
