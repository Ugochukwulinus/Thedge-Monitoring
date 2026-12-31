"use client";
import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/content";
export default function Journey() {
  const [active, setActive] = useState(0);
  const list = useRef(null);
  useEffect(() => {
    // The gauge fills as you scroll. Position is measured on every scroll, so a fast swipe cannot skip a step.
    const ol = list.current;
    const update = () => {
      let step;
      if (matchMedia("(min-width: 900px)").matches) {
        // Four cards sit side by side: spread the steps over the scroll distance that moves them up the screen.
        const top = ol.parentElement.getBoundingClientRect().top;
        const atTop = top + scrollY, max = document.documentElement.scrollHeight - innerHeight;
        const start = Math.min(innerHeight * .8, atTop), end = Math.max(innerHeight * .25, atTop - max);
        step = Math.floor((start - top) / Math.max(1, start - end) * 4);
      } else {
        step = [...ol.children].filter(li => li.getBoundingClientRect().top < innerHeight * .62).length - 1;
      }
      setActive(Math.min(3, Math.max(0, step)));
    };
    update();
    addEventListener("scroll", update, { passive: true }); addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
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
