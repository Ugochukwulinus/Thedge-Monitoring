import EnquiryForm from "@/components/EnquiryForm";
import { PageHead } from "@/components/Blocks";
export const metadata = { title: "Get A Quote", description: "Request a free quote for tank or vehicle monitoring.", alternates: { canonical: "/quote" } };
export default function Page() {
  return (<><PageHead title="Get A Free Quote" sub="Tell us what you need to monitor." /><section><div className="wrap narrow"><EnquiryForm quote /></div></section></>);
}
