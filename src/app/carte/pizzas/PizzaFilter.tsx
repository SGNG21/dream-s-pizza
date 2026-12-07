"use client";
import { useState } from "react";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/order/ProductCard";

const FILTERS = [
  { id: "all", label: "Toutes", test: () => true },
  { id: "sig", label: "Signatures", test: (p: (typeof PRODUCTS)[number]) => p.category === "signatures" },
  { id: "cla", label: "Classiques", test: (p: (typeof PRODUCTS)[number]) => p.category === "classiques" },
  { id: "veg", label: "Végétariennes", test: (p: (typeof PRODUCTS)[number]) => !!p.badges?.includes("Végétarien") },
  { id: "hot", label: "Épicées", test: (p: (typeof PRODUCTS)[number]) => !!p.badges?.includes("Épicé") },
  { id: "best", label: "Best-sellers", test: (p: (typeof PRODUCTS)[number]) => !!p.badges?.includes("Best-seller") },
];

export function PizzaFilter() {
  const [f, setF] = useState("all");
  const pizzas = PRODUCTS.filter((p) => p.category === "signatures" || p.category === "classiques");
  const list = pizzas.filter(FILTERS.find((x) => x.id === f)!.test);
  return (
    <section className="container-x py-14">
      <div role="toolbar" aria-label="Filtrer les pizzas" className="mb-12 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button key={x.id} onClick={() => setF(x.id)} aria-pressed={f === x.id}
            className={`border px-4 py-2 text-sm font-semibold transition-colors ${f === x.id ? "border-gold bg-gold text-night" : "hairline text-muted hover:text-cream"}`}>
            {x.label} <span className="opacity-60">{pizzas.filter(x.test).length}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
