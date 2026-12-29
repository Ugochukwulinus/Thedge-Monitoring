"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/lib/content";
const nav = [["/","Home"],["/about","About Us"],["/products","Products & Services"],["/how-it-works","How It Works"],["/why-choose-us","Why Choose Us"],["/faqs","FAQs"],["/contact","Contact"]];
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); document.documentElement.classList.remove("locked"); }, [path]);
  useEffect(() => { document.documentElement.classList.toggle("locked", open); }, [open]);
  useEffect(() => {
    if (!open) return;
    const esc = e => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);
  return (
    <header className={open ? "is-open" : ""}>
      <div className="topbar"><div className="wrap">Email: <a href={`mailto:${site.email}`}>{site.email}</a></div></div>
      <div className="wrap bar">
        <Link href="/" className="brand">
          <i><img src="/img/mark.png" alt="" /></i><span><b>THEDGE</b><small>MONITORING</small></span>
        </Link>
        <nav id="menu" data-lenis-prevent>
          {nav.map(([h, t], i) => <Link key={h} href={h} style={{ "--i": i }} onClick={() => setOpen(false)} className={(h === "/" ? path === "/" : path.startsWith(h)) ? "on" : ""}>{t}</Link>)}
          <Link href="/quote" className="btn gold" style={{ "--i": nav.length }} onClick={() => setOpen(false)}>Get A Quote</Link>
        </nav>
        <ThemeToggle />
        <button className="burger" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
    </header>
  );
}
