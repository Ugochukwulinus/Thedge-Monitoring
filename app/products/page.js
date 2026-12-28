import Catalogue from "@/components/Catalogue";
import { PageHead, CTA } from "@/components/Blocks";
export const metadata = { title: "Products & Services", description: "Fuel, water, LPG and chemical tank sensors and vehicle monitoring, with installation and support.", alternates: { canonical: "/products" } };
export default function Page() {
  return (<>
    <PageHead title="Products & Services" sub="We supply, install and support 16 monitoring products, plus power backup." />
    <section><div className="wrap"><Catalogue /></div></section>
    <CTA />
  </>);
}
