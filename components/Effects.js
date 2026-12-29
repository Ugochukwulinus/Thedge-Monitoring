"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let lenis;
export default function Effects() {
  const path = usePathname();
  // Momentum scrolling (mouse/trackpad). Phones keep their native iOS/Android momentum.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.15, anchors: { offset: -80 }, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  useEffect(() => {
    lenis?.resize();
    const root = document.documentElement;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    const watch = () => document.querySelectorAll("[data-reveal]:not(.in)").forEach(el => io.observe(el));
    root.classList.add("fx"); watch();
    const mo = new MutationObserver(watch); mo.observe(document.querySelector("main"), { childList: true, subtree: true });
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--scroll", max > 0 ? scrollY / max : 0);
      root.style.setProperty("--y", scrollY);
      document.querySelectorAll("[data-parallax]").forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        el.style.setProperty("--p", ((r.top + r.height / 2 - innerHeight / 2) / innerHeight).toFixed(3));
      });
    }); };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); mo.disconnect(); removeEventListener("scroll", onScroll); };
  }, [path]);
  return <div className="progress" aria-hidden="true" />;
}
