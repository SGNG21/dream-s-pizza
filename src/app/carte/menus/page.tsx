import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCard } from "@/components/order/ProductCard";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = { title: "Nos menus" };

export default function MenusPage() {
  return (
    <>
      <PageHero kicker="Menus" title="Le bon plan" accent="pour tous" image="/assets/products/pizza-reine.webp" crumbs={[["/carte", "La carte"], ["/carte/menus", "Menus"]]}
        lead="Solo pour le midi, Duo pour la soirée, Family pour le week-end. Pizzas au choix dans toute la carte." />
      <section className="container-x py-16">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.filter((p) => p.category === "menus").map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <p className="mt-10 text-sm text-muted"><span className="tag-demo mr-2">Démo</span>Compositions et prix indicatifs, à aligner sur la carte réelle du moteur de commande.</p>
      </section>
    </>
  );
}
