"use client";
import { flushSync } from "react-dom";
import { useEffect, useState } from "react";
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  function toggle(e) {
    const next = !dark, root = document.documentElement;
    const apply = () => { root.dataset.theme = next ? "dark" : "light"; flushSync(() => setDark(next)); try { localStorage.setItem("theme", root.dataset.theme); } catch {} };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--tx", r.x + r.width / 2 + "px");
    root.style.setProperty("--ty", r.y + r.height / 2 + "px");
    document.startViewTransition(apply);
  }
  return (
    <button className="theme" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={dark}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {dark ? <><circle cx="12" cy="12" r="4.500"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19"/></>
          : <path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/>}
      </svg>
    </button>
  );
}
