import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import Effects from "@/components/Effects";
import Link from "next/link";
import Header from "@/components/Header";
import { site, wa, categories } from "@/lib/content";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "THEDGE MONITORING | Tank Level & Fuel Monitoring in Nigeria", template: "%s | THEDGE MONITORING" },
  description: "Real-time monitoring for water, diesel, fuel, LPG and chemical tanks and tanker trucks. Stop theft and run-out. Abuja, Nigeria.",
  openGraph: { siteName: site.name, type: "website", locale: "en_NG" },
};
export const viewport = { themeColor: "#050B1F" };
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")`;

export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body>
      <Effects />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <footer><div className="wrap cols">
        <div><h2>{site.name}</h2><p>{site.tagline}</p></div>
        <div><h2>Products</h2>{categories.map(c => <Link key={c.id} href={`/products#${c.id}`}>{c.name}</Link>)}</div>
        <div><h2>Contact</h2><p>{site.address}</p><a href={`mailto:${site.email}`}>{site.email}</a>
          {site.phones.map(p => <a key={p} href={`tel:${p}`}>{p}</a>)}</div>
      </div><p className="wrap copy">© 2026 {site.name}<br />A subsidiary of {site.legal}<br />Email: <a href={`mailto:${site.email}`}>{site.email}</a></p></footer>
      <aside aria-label="Quick contact"><a className="wafloat" href={wa()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c0 3.5 3 6.5 6.500 6.5l1-1.6-2.200-1.100-.9 1c-1.300-.5-2.500-1.700-3-3l1-.9-1.100-2.200z" fill="#fff" stroke="none"/></svg>
      </a></aside>
    </body></html>
  );
}
