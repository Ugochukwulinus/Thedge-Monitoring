import Link from "next/link";
import { steps, reasons, faqs, wa } from "@/lib/content";
export const Scene = ({ name, mobile }) => (
  <picture className="scene" data-parallax="">
    {mobile && <source media="(max-width: 700px)" srcSet={`/img/bg-${mobile}.webp`} />}
    <img src={`/img/bg-${name}.webp`} alt="" />
  </picture>
);
export const PageHead = ({ title, sub, scene = "hero" }) => (
  <div className="pagehead night"><Scene name={scene} /><div className="wrap"><h1>{title}</h1>{sub && <p>{sub}</p>}</div></div>
);
export const Steps = () => <ol className="grid steps">{steps.map(([t, d], i) => <li className="card" data-reveal="" style={{ "--i": i }} key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol>;
export const Reasons = () => <div className="bento">{reasons.map(([t, d], i) => <div className={`tile t${i}`} data-reveal="" style={{ "--i": i % 3 }} key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>;
export const Faqs = () => <div>{faqs.map(([q, a]) => <details key={q} className="card" data-reveal=""><summary>{q}</summary><p>{a}</p></details>)}</div>;
export const CTA = () => (
  <section className="cta night center"><Scene name="silo" /><div className="wrap" data-reveal="">
    <h2>Take control of every drop</h2>
    <p>Tell us about your tank or vehicle and we will recommend the right solution.</p>
    <div className="actions"><Link href="/quote" className="btn gold">Get A Free Quote</Link>
      <a className="btn ghost" href={wa()} target="_blank" rel="noopener">Chat on WhatsApp</a></div>
  </div></section>
);
