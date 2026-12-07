"use client";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { euro } from "@/lib/products";
import { useOrder } from "@/lib/order-store";
import { Icon } from "@/components/ui/Icon";

/**
 * Fiche produit : visuel détouré qui tourne au survol, prix, ajout direct ou personnalisation.
 * Volontairement sans « carte arrondie » : filets fins, photo qui déborde, typographie forte.
 */
export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { customize, add, openCart } = useOrder();
  const [added, setAdded] = useState(false);
  const [src, setSrc] = useState(product.image);
  const isPizza = product.category === "signatures" || product.category === "classiques";

  const onAdd = () => {
    if (product.customizable) return customize(product.id);
    add({ productId: product.id, name: product.name, image: product.image, unitPrice: product.price, options: [] });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
    setTimeout(() => openCart(), 350);
  };

  return (
    <article className="group relative flex flex-col border-t hairline pt-5">
      <button onClick={onAdd} className="relative mx-auto block aspect-square w-[82%] focus-visible:outline-offset-8" aria-label={`${product.customizable ? "Personnaliser" : "Ajouter"} ${product.name}`}>
        <span className="heat absolute inset-[-8%] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <Image
          src={src}
          onError={() => setSrc("/assets/products/pizza-top.webp")}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 80vw"
          className={`object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,.65)] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] ${isPizza ? "group-hover:rotate-[24deg] group-hover:scale-[1.06]" : "group-hover:-translate-y-2 group-hover:scale-[1.04]"}`}
        />
      </button>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          {product.badges && (
            <p className="mb-1.5 flex flex-wrap gap-x-3 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-gold">
              {product.badges.map((b) => <span key={b}>{b}</span>)}
            </p>
          )}
          <h3 className="display text-[1.9rem] tracking-wide">{product.name}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">{product.description}</p>
        </div>
        <p className="shrink-0 pt-6 text-right">
          {isPizza && <span className="block text-[0.65rem] text-muted">dès</span>}
          <span className="text-lg font-extrabold">{euro(product.price)}</span>
        </p>
      </div>
      <button onClick={onAdd} className={`btn btn-sm mt-4 self-start ${added ? "bg-basil text-cream" : "btn-line"}`}>
        {added ? <><Icon name="check" /> Ajouté</> : product.customizable ? <>Personnaliser <Icon name="arrow" /></> : <><Icon name="plus" /> Ajouter</>}
      </button>
    </article>
  );
}
