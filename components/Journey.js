"use client";
import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/content";
export default function Journey() {
  const [active, setActive] = useState(0);
  const list = useRef(null);
  useEffect(() => {
    // Desktop shows all four steps side by side, so it steps through them on a timer.
    if (matchMedia("(min-width: 900px)").matches) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const t = setInterval(() => setActive(a => (a + 1) % 4), 2500);
      return () => clearInterval(t);
    }
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(+e.target.dataset.i)), { rootMargin: "-55% 0px -35% 0px" });
    list.current.querySelectorAll("li").forEach(li => io.observe(li));
    return () => io.disconnect();
  }, []);
  return (
    <div className="journey">
      <div className="gauge" aria-hidden="true">
        <div className="liquid" style={{ "--level": `${(active + 1) * 24}%` }}><Wave /></div>
        <strong>{active + 1}<em>/4</em></strong>
      </div>
      <ol ref={list}>{steps.map(([t, d], i) => <li key={t} data-i={i} onMouseEnter={() => setActive(i)} className={i === active ? "on" : ""}><h3><span>{i + 1}.</span> {t}</h3><p>{d}</p></li>)}</ol>
    </div>
  );
}
export function Wave() {
  return <svg className="wave" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30q150-40 300 0t300 0 300 0 300 0v30H0z" /></svg>;
}
