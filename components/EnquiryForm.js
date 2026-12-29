"use client";
import { useEffect, useState } from "react";
import { site, products, wa } from "@/lib/content";

const shapes = ["Not sure / Advise me","Horizontal Cylindrical Tank","Vertical Cylindrical Tank","Rectangular / Square Tank","Underground Tank","Vehicle Fuel Tank","LPG Cylinder / Gas Bottle","Silo","Other"];
const materials = ["Not sure / Advise me","Steel / Metal","Plastic / Polyethylene","Fibreglass","Concrete","Stainless Steel","Other"];
const contents = ["Diesel / Fuel","Petrol / Gasoline","Water","LPG / Gas","Chemical — please tell us which chemical in Message box","Oil / Lubricant","Other"];

// Size boxes shown for each shape: [field name, label, input props]
const metres = { type: "number", min: "0", step: "any", inputMode: "decimal" };
const length = ["Length", "Length (m)", metres], height = ["Height", "Height (m)", metres], diameter = ["Diameter", "Diameter (m)", metres];
const typeBox = [["Type", "Tell us the vehicle / tank type", {}]];
const sizes = {
  "Horizontal Cylindrical Tank": [length, diameter],
  "Vertical Cylindrical Tank": [height, diameter],
  "Rectangular / Square Tank": [length, ["Width", "Width (m)", metres], height],
  "Underground Tank": typeBox,
  "Vehicle Fuel Tank": typeBox,
  "LPG Cylinder / Gas Bottle": [["Cylinder size", "Cylinder size in Kg", { placeholder: "e.g. 12.5kg, 25kg, 50kg" }]],
  "Silo": [height, diameter],
  "Other": typeBox,
};

// The order the client wants in the message.
const quoteOrder = ["Name","Phone","What to monitor","Product","Number of tanks","Shape","Dimensions","Capacity","Material","Contents","Location","Message","Photo"];

function quoteLines(data) {
  const get = k => String(data.get(k) || "").trim();
  const shape = get("Shape");
  const dimensions = (sizes[shape] || []).map(([name]) => get(name) && `${name}: ${get(name)}${["Length","Width","Height","Diameter"].includes(name) ? " m" : ""}`).filter(Boolean).join(", ");
  const chemical = get("Contents").startsWith("Chemical");
  const photo = data.get("Photo")?.name;
  const values = {
    Name: get("Name"), Phone: get("Phone"), "What to monitor": get("Monitoring"), Product: get("Product") || "Not sure, advise me",
    "Number of tanks": get("Quantity"), Shape: shape, Dimensions: dimensions, Capacity: get("Capacity"), Material: get("Material"),
    Contents: chemical ? `Chemical: ${get("Chemical") || "not stated"}` : get("Contents"),
    Location: get("Location"), Message: get("Message"), Photo: photo ? `${photo} (I will attach it to this message)` : "",
  };
  return quoteOrder.map(k => `${k}: ${values[k] || "Not given"}`);
}

export default function EnquiryForm({ quote = false }) {
  const [product, setProduct] = useState("");
  const [sent, setSent] = useState("");
  const [shape, setShape] = useState("");
  const [content, setContent] = useState("");
  const [photo, setPhoto] = useState("");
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
    if (quote) lines.push(...quoteLines(data));
    else for (const [k, v] of data) if (String(v).trim()) lines.push(`${k}: ${String(v).trim()}`);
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
        <label>Tank / Vehicle Shape
          <select name="Shape" required value={shape} onChange={e => setShape(e.target.value)}><option value="" disabled>Select one</option>
            {shapes.map(o => <option key={o}>{o}</option>)}
          </select></label>
        {sizes[shape] && <fieldset key={shape}>
          <legend>Tank Dimensions</legend>
          {sizes[shape].map(([name, label, props]) => <label key={name}>{label}<input name={name} {...props} /></label>)}
          <p className="note">Don't worry if you don't know exact size. Give your best estimate.</p>
        </fieldset>}
        <label>Tank Capacity (Optional)<input name="Capacity" placeholder="e.g. 5,000 litres" aria-describedby="cap-help" />
          <span className="note" id="cap-help">If you know it, what is your tank capacity?</span></label>
        <label>Tank Material
          <select name="Material" required defaultValue=""><option value="" disabled>Select one</option>
            {materials.map(o => <option key={o}>{o}</option>)}
          </select></label>
        <label>What is inside the tank?
          <select name="Contents" required value={content} onChange={e => setContent(e.target.value)}><option value="" disabled>Select one</option>
            {contents.map(o => <option key={o}>{o}</option>)}
          </select></label>
        {content.startsWith("Chemical") && <label>Which chemical?<input name="Chemical" placeholder="e.g. Acid, Ammonia, Solvent" /></label>}
        <label className="upload">{photo || "Upload photo of your tank (optional)"}
          <input name="Photo" type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0]?.name || "")} /></label>
        <p className="note">One photo helps us recommend the right sensor faster. After WhatsApp or your email app opens, attach the photo there before you press send.</p>
        <label>Your location<input name="Location" placeholder="Town and state" /></label>
      </>}
      <label>Message<textarea name="Message" rows="4" required={!quote} /></label>
      <button className="btn gold" value="whatsapp">Send on WhatsApp</button>
      <button className="btn line" value="email">Send by email</button>
      <p className="note" role="status">{sent
        ? `Your ${sent === "email" ? "email app" : "WhatsApp"} should open with the message filled in. ${photo ? "Attach your photo there, then press" : "Press"} send there to finish.`
        : "Your message opens in WhatsApp or your email app, ready to send."}</p>
    </form>
  );
}
