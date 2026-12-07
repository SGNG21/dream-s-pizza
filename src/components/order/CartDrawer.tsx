"use client";
import { SafeImage as Image } from "@/components/ui/SafeImage";
import Link from "next/link";
import { useOrder, cartTotal, cartCount } from "@/lib/order-store";
import { getStore } from "@/lib/stores";
import { euro, PRODUCTS } from "@/lib/products";
import { Sheet } from "@/components/ui/Sheet";
import { Icon } from "@/components/ui/Icon";
import { useHydrated } from "@/lib/use-hydrated";

/** Seuil de démo pour la boisson offerte (incitation au panier moyen). */
const REWARD_AT = 25;

export function CartDrawer() {
  const hydrated = useHydrated();
  const { cartOpen, openCart, lines, setQty, storeSlug, mode, setMode, openPicker, add } = useOrder();
  const store = getStore(storeSlug);
  const sub = cartTotal(lines);
  const fee = mode === "livraison" && store ? store.deliveryFee : 0;
  const left = Math.max(0, REWARD_AT - sub);
  const upsell = PRODUCTS.filter((p) => ["tiramisu", "limonade", "cookie"].includes(p.id) && !lines.some((l) => l.productId === p.id)).slice(0, 2);

  return (
    <Sheet
      open={hydrated && cartOpen}
      onClose={() => openCart(false)}
      title="Votre commande"
      footer={
        lines.length > 0 && (
          <div>
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted"><dt>Sous-total</dt><dd>{euro(sub)}</dd></div>
              {mode === "livraison" && <div className="flex justify-between text-muted"><dt>Livraison</dt><dd>{euro(fee)}</dd></div>}
              <div className="flex justify-between pt-1 text-lg font-extrabold"><dt>Total</dt><dd>{euro(sub + fee)}</dd></div>
            </dl>
            <Link href="/commander?etape=validation" onClick={() => openCart(false)} className="btn btn-fire mt-4 w-full">
              Continuer ma commande <Icon name="arrow" />
            </Link>
          </div>
        )
      }
    >
      <button onClick={() => openPicker()} className="mb-4 flex w-full items-center gap-3 border hairline p-3 text-left text-sm hover:border-gold">
        <Icon name="pin" className="h-5 w-5 text-gold" />
        <span className="flex-1">
          <b className="block">{store ? `Dream's ${store.city}` : "Choisir un restaurant"}</b>
          <span className="text-xs text-muted">{store ? store.address : "Pour connaître délais et disponibilités"}</span>
        </span>
        <span className="text-xs font-bold text-gold">Changer</span>
      </button>

      <div className="mb-5 grid grid-cols-2 border hairline p-1" role="radiogroup" aria-label="Mode">
        {(["emporter", "livraison"] as const).map((m) => (
          <button key={m} role="radio" aria-checked={mode === m} onClick={() => setMode(m)}
            className={`flex items-center justify-center gap-2 py-2.5 text-sm font-bold transition-colors ${mode === m ? "bg-cream text-night" : "text-muted hover:text-cream"}`}>
            <Icon name={m === "livraison" ? "scooter" : "store"} /> {m === "livraison" ? "Livraison" : "À emporter"}
          </button>
        ))}
      </div>

      {lines.length === 0 ? (
        <div className="py-12 text-center">
          <p className="display text-4xl">Panier vide</p>
          <p className="mt-2 text-sm text-muted">Une petite faim ? La carte n&rsquo;attend que vous.</p>
          <Link href="/carte" onClick={() => openCart(false)} className="btn btn-line mt-6">Voir la carte</Link>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-line">
            {lines.map((l) => (
              <li key={l.key} className="flex gap-3 py-4">
                <div className="relative h-16 w-16 shrink-0"><Image src={l.image} alt="" fill sizes="64px" className="object-contain" /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-2"><b className="text-sm">{l.name}</b><span className="text-sm font-bold">{euro(l.unitPrice * l.qty)}</span></div>
                  {l.options.length > 0 && <p className="mt-0.5 text-xs leading-snug text-muted">{l.options.join(" · ")}</p>}
                  <div className="mt-2 flex items-center gap-1">
                    <button onClick={() => setQty(l.key, l.qty - 1)} className="grid h-8 w-8 place-items-center border hairline hover:border-gold" aria-label={`Retirer un ${l.name}`}><Icon name="minus" className="h-3.5 w-3.5" /></button>
                    <span className="w-8 text-center text-sm font-bold" aria-live="polite">{l.qty}</span>
                    <button onClick={() => setQty(l.key, l.qty + 1)} className="grid h-8 w-8 place-items-center border hairline hover:border-gold" aria-label={`Ajouter un ${l.name}`}><Icon name="plus" className="h-3.5 w-3.5" /></button>
                    <button onClick={() => setQty(l.key, 0)} className="ml-auto text-xs text-muted underline-offset-2 hover:text-tomato hover:underline">Supprimer</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 border hairline p-4">
            <p className="text-sm">{left > 0 ? <>Plus que <b className="text-gold">{euro(left)}</b> pour une boisson offerte</> : <b className="text-gold">Boisson offerte débloquée</b>}</p>
            <div className="mt-2 h-1 bg-line"><div className="h-full bg-gradient-to-r from-ember to-gold transition-[width] duration-700" style={{ width: `${Math.min(100, (sub / REWARD_AT) * 100)}%` }} /></div>
          </div>

          {upsell.length > 0 && (
            <div className="mt-5">
              <p className="eyebrow mb-2">Pour finir en beauté</p>
              <div className="grid grid-cols-2 gap-2">
                {upsell.map((p) => (
                  <button key={p.id} onClick={() => add({ productId: p.id, name: p.name, image: p.image, unitPrice: p.price, options: [] })}
                    className="flex items-center gap-2 border hairline p-2 text-left text-xs hover:border-gold">
                    <span className="relative h-10 w-10 shrink-0"><Image src={p.image} alt="" fill sizes="40px" className="object-contain" /></span>
                    <span className="flex-1"><b className="block">{p.name}</b>+ {euro(p.price)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <p className="mt-4 text-xs text-muted">{cartCount(lines)} article(s) · prix de démonstration</p>
        </>
      )}
    </Sheet>
  );
}
