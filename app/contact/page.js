import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHead } from "@/components/Blocks";
import { site, wa } from "@/lib/content";
export const metadata = { title: "Contact", description: "Visit our Abuja office, call, email or WhatsApp THEDGE MONITORING.", alternates: { canonical: "/contact" } };
export default function Page() {
  return (<>
    <PageHead scene="road" title="Contact Us" sub="Call, WhatsApp, email or visit." />
    <section><div className="wrap split top">
      <div>
        <h2>Abuja Office</h2><p>{site.address}</p>
        <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
        <p>Phone: {site.phones.map((p, i) => <span key={p}>{i > 0 && ", "}<a href={`tel:${p}`}>{p}</a></span>)}</p>
        <div className="actions"><a className="btn gold" href={wa()} target="_blank" rel="noopener">Chat on WhatsApp</a><Link className="btn line" href="/quote">Get A Quote</Link></div>
        <iframe title="Map to our Abuja office" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent("Peemos Complex, 13 Jere Street, Garki 2, Abuja")}&output=embed`} />
      </div>
      <EnquiryForm />
    </div></section>
  </>);
}
