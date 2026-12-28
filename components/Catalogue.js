"use client";
import { useEffect, useState } from "react";
import { categories, products } from "@/lib/content";
import ProductCard from "./ProductCard";

const needs = [["all","Everything"],["diesel","Diesel / Fuel"],["water","Water"],["lpg","LPG / Gas"],["chemical","Chemicals"],["vehicle","Vehicles"]];

export default function Catalogue() {
  const [need, setNeed] = useState("all");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("need");
    if (needs.some(([id]) => id === q)) setNeed(q);
  }, []);
  return (
    <>
      <div className="chips" role="group" aria-label="What do you want to monitor?">
        {needs.map(([id, label]) => <button key={id} aria-pressed={need === id} onClick={() => setNeed(id)}>{label}</button>)}
      </div>
      {categories.map(c => {
        const list = products.filter(p => p.cat === c.id && (need === "all" || p.uses.includes(need)));
        return list.length ? (
          <div key={c.id} id={c.id} className="group">
            <h2>{c.name}</h2>
            <div className="grid">{list.map(p => <ProductCard key={p.slug} p={p} />)}</div>
          </div>
        ) : null;
      })}
    </>
  );
}
