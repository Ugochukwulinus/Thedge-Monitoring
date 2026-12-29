import { PageHead, CTA } from "@/components/Blocks";
export const metadata = { title: "About Us", description: "THEDGE MONITORING provides smart fluid level monitoring solutions in Nigeria.", alternates: { canonical: "/about" } };
export default function Page() {
  return (<>
    <PageHead scene="silo" title="About Us" sub="Smart fluid level monitoring" />
    <section><div className="wrap narrow">
      <p className="lead">THEDGE MONITORING provides smart fluid level monitoring solutions for homes, businesses, factories, fleets and government.</p>
      <p>We supply, install and support sensors that show you your tank level live on your phone, and alert you for theft, leakage, low level and refill.</p>
    </div></section>
    <CTA />
  </>);
}
