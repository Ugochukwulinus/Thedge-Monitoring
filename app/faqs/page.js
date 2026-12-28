import { PageHead, Faqs, CTA } from "@/components/Blocks";
export const metadata = { title: "FAQs", description: "Questions about tank monitoring, installation, alerts and power options.", alternates: { canonical: "/faqs" } };
export default function Page() {
  return (<><PageHead title="Frequently Asked Questions" /><section><div className="wrap narrow"><Faqs /></div></section><CTA /></>);
}
