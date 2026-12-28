"use client";
import { useEffect, useState } from "react";
import { site, products, wa } from "@/lib/content";

export default function EnquiryForm({ quote = false }) {
  const [product, setProduct] = useState("");
  const [sent, setSent] = useState("");
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("product");
    const p = products.find(x => x.slug === s);
    if (p) setProduct(p.name);
  }, []);
  function submit(e) {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value || "whatsapp";
    const data = new FormData(e.currentTarget);
    const lines = [quote ? "QUOTE REQUEST" : "WEBSITE ENQUIRY"];
    for (const [k, v] of data) if (String(v).trim()) lines.push(`${k}: ${String(v).trim()}`);
    const body = lines.join("\n");
    if (via === "email") window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(lines[0] + " - " + data.get("Name"))}&body=${encodeURIComponent(body)}`;
    else window.open(wa(body), "_blank", "noopener");
    setSent(via);
  }
  return (
    <form onSubmit={submit} className="card form">
      <label>Full name<input name="Name" required autoComplete="name" /></label>
      <label>Phone number<input name="Phone" type="tel" required autoComplete="tel" pattern="[0-9+() \-]{7,}" /></label>
      {quote && <>
        <label>What do you want to monitor?
          <select name="Monitoring" defaultValue=""><option value="">Select one</option>
            {["Diesel / fuel tank","Water tank","LPG tank or cylinder","Chemical tank or silo","Vehicle or tanker","Other"].map(o => <option key={o}>{o}</option>)}
          </select></label>
        <label>Product (optional)
          <select name="Product" value={product} onChange={e => setProduct(e.target.value)}><option value="">Not sure, advise me</option>
            {products.map(p => <option key={p.slug}>{p.name}</option>)}
          </select></label>
        <label>Number of tanks or vehicles<input name="Quantity" type="number" min="1" inputMode="numeric" /></label>
        <label>Your location<input name="Location" placeholder="Town and state" /></label>
      </>}
      <label>Message<textarea name="Message" rows="4" required={!quote} /></label>
      <button className="btn gold" value="whatsapp">Send on WhatsApp</button>
      <button className="btn line" value="email">Send by email</button>
      <p className="note" role="status">{sent
        ? `Your ${sent === "email" ? "email app" : "WhatsApp"} should open with the message filled in. Press send there to finish.`
        : "Your message opens in WhatsApp or your email app, ready to send."}</p>
    </form>
  );
}
