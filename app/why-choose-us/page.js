import { PageHead, Reasons, CTA } from "@/components/Blocks";
export const metadata = { title: "Why Choose Us", description: "Stop fuel theft, avoid run-out and get accurate reports with local support in Nigeria.", alternates: { canonical: "/why-choose-us" } };
export default function Page() {
  return (<><PageHead scene="silo" title="Why Choose Us" sub="Save money. Stop theft. Avoid run-out." /><section><div className="wrap"><h2 className="sr">Our strengths</h2><Reasons /></div></section><CTA /></>);
}
