"use client";
import { useEffect, useState } from "react";
const items = [["Refill detected","Diesel tank is filling","#22c55e"],["Low level","Water tank at 18%","#ffc61a"],["Sudden drop","Possible theft on Truck 2","#ff5a4f"]];
export default function Alerts() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setN(x => x + 1), 2800);
    return () => clearInterval(t);
  }, []);
  const [title, text, color] = items[n % items.length];
  return (
    <div className="alertbox">
      <div key={n} className="alert" style={{ "--c": color }}><span className="ping" /><div><b>{title}</b><p>{text}</p></div></div>
      <small>Example alerts, not live data</small>
    </div>
  );
}
