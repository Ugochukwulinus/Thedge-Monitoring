import Link from "next/link";
import { steps, reasons, faqs, wa } from "@/lib/content";
export const PageHead = ({ title, sub }) => <div className="pagehead"><div className="wrap"><h1>{title}</h1>{sub && <p>{sub}</p>}</div></div>;
export const Steps = () => <ol className="grid steps">{steps.map(([t, d], i) => <li className="card" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol>;
export const Reasons = () => <div className="grid">{reasons.map(([t, d]) => <div className="card accent" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>;
export const Faqs = () => <div>{faqs.map(([q, a]) => <details key={q} className="card"><summary>{q}</summary><p>{a}</p></details>)}</div>;
export const CTA = () => (
  <section className="dark center"><div className="wrap">
    <h2>Take control of every drop</h2>
    <p>Tell us about your tank or vehicle and we will recommend the right solution.</p>
    <div className="actions"><Link href="/quote" className="btn gold">Get A Free Quote</Link>
      <a className="btn ghost" href={wa()} target="_blank" rel="noopener">Chat on WhatsApp</a></div>
  </div></section>
);
