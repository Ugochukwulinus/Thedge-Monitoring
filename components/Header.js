"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
const nav = [["/","Home"],["/about","About Us"],["/products","Products & Services"],["/how-it-works","How It Works"],["/why-choose-us","Why Choose Us"],["/faqs","FAQs"],["/contact","Contact"]];
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header>
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="THEDGE MONITORING home">
          <img src="/img/mark.png" alt="" /><span><b>THEDGE</b><small>MONITORING</small></span>
        </Link>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}<span className="sr">Menu</span></button>
        <nav id="menu" className={open ? "open" : ""}>
          {nav.map(([h, t]) => <Link key={h} href={h} className={(h === "/" ? path === "/" : path.startsWith(h)) ? "on" : ""}>{t}</Link>)}
          <Link href="/quote" className="btn gold">Get A Quote</Link>
        </nav>
      </div>
    </header>
  );
}
