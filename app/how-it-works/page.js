import { PageHead, Steps, CTA } from "@/components/Blocks";
export const metadata = { title: "How It Works", description: "Site survey, sensor installation, live levels on your phone and alerts.", alternates: { canonical: "/how-it-works" } };
export default function Page() {
  return (<><PageHead scene="road" title="How It Works" sub="Four simple steps" /><section><div className="wrap"><h2 className="sr">The four steps</h2><Steps /></div></section><CTA /></>);
}
