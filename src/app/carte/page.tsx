import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCard } from "@/components/order/ProductCard";
import { CATEGORY_LABELS, PRODUCTS, type Category } from "@/lib/products";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Notre carte" };
const CATS = Object.keys(CATEGORY_LABELS) as Category[];

export default function CartePage() {
  return (
    <>
      <PageHero kicker="Notre carte" title="Faites-vous" accent="plaisir" image="/assets/products/pizza-margherita.webp" crumbs={[["/carte", "La carte"]]}
        lead="Tomates italiennes, mozzarella fior di latte, pâte maturée 48 heures. Tout est monté à la commande et personnalisable.">
        <Link href="/carte/pizzas" className="btn btn-fire">Les pizzas <Icon name="arrow" /></Link>
        <Link href="/carte/menus" className="btn btn-line">Les menus</Link>
      </PageHero>
      <nav aria-label="Catégories" className="sticky top-[4.5rem] z-30 border-b hairline bg-night/85 backdrop-blur-xl">
        <div className="container-x flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
          {CATS.map((c) => (
            <a key={c} href={`#${c}`} className="shrink-0 border hairline px-4 py-2 text-sm font-semibold text-muted transition-colors hover:border-gold hover:text-cream">{CATEGORY_LABELS[c]}</a>
          ))}
        </div>
      </nav>
      {CATS.map((c) => (
        <section key={c} id={c} className="container-x scroll-mt-36 py-16 md:py-20">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">{CATEGORY_LABELS[c]}</h2>
            <span className="tag-demo">Prix de démo</span>
          </div>
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PRODUCTS.filter((p) => p.category === c).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ))}
    </>
  );
}
