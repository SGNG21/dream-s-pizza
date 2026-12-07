"use client";
/** Sélection du restaurant puis du mode (livraison / à emporter). Accessible depuis tout le site. */
import { useEffect, useState } from "react";
import { STORES } from "@/lib/stores";
import { useOrder } from "@/lib/order-store";
import { Icon } from "@/components/ui/Icon";
import { Sheet } from "@/components/ui/Sheet";
import type { OrderMode } from "@/ordering/types";

export function StorePicker() {
  const { pickerOpen, openPicker, storeSlug, mode, setStore, setMode } = useOrder();
  const [slug, setSlug] = useState<string | null>(null);
  const [m, setM] = useState<OrderMode | null>(null);

  useEffect(() => {
    if (pickerOpen) {
      setSlug(storeSlug);
      setM(mode);
    }
  }, [pickerOpen, storeSlug, mode]);

  const confirm = () => {
    if (!slug || !m) return;
    setStore(slug);
    setMode(m);
    openPicker(false);
  };

  return (
    <Sheet open={pickerOpen} onClose={() => openPicker(false)} title="Votre Dream's" side="center">
      <StoreChooser slug={slug} onSlug={setSlug} mode={m} onMode={setM} />
      <button onClick={confirm} disabled={!slug || !m} className="btn btn-fire mt-6 w-full disabled:opacity-40">
        Valider et voir la carte <Icon name="arrow" />
      </button>
    </Sheet>
  );
}

/** Bloc réutilisé par le tunnel /commander. */
export function StoreChooser({
  slug,
  onSlug,
  mode,
  onMode,
}: {
  slug: string | null;
  onSlug: (s: string) => void;
  mode: OrderMode | null;
  onMode: (m: OrderMode) => void;
}) {
  const store = STORES.find((s) => s.slug === slug);
  return (
    <div>
      <p className="eyebrow mb-3">1 · Ville</p>
      <ul className="grid gap-px bg-line sm:grid-cols-2" role="radiogroup" aria-label="Restaurant">
        {STORES.map((s, i) => {
          const on = s.slug === slug;
          return (
            <li key={s.slug} className="bg-coal">
              <button
                role="radio"
                aria-checked={on}
                onClick={() => onSlug(s.slug)}
                className={`group flex w-full items-center gap-4 p-4 text-left transition-colors ${on ? "bg-gold text-night" : "hover:bg-ash"}`}
              >
                <span className={`display text-2xl ${on ? "text-night/50" : "text-muted/50"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <b className="display block text-2xl tracking-wide">{s.city}</b>
                  <span className={`text-xs ${on ? "text-night/70" : "text-muted"}`}>
                    {s.postcode} · {s.department}
                    {!s.verified && " · adresse à confirmer"}
                  </span>
                </span>
                <span className={`grid h-7 w-7 place-items-center border ${on ? "border-night bg-night text-gold" : "hairline"}`}>
                  {on && <Icon name="check" className="h-4 w-4" />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="eyebrow mb-3 mt-6">2 · Mode</p>
      <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Mode de commande">
        {(
          [
            { id: "emporter", label: "À emporter", icon: "store", detail: store ? `Prête en ~${store.takeawayMinutes} min` : "Retrait au comptoir" },
            { id: "livraison", label: "Livraison", icon: "scooter", detail: store ? `~${store.deliveryMinutes} min · ${store.deliveryFee.toFixed(2).replace(".", ",")} €` : "Chez vous, bien chaude" },
          ] as const
        ).map((o) => {
          const on = mode === o.id;
          return (
            <button
              key={o.id}
              role="radio"
              aria-checked={on}
              onClick={() => onMode(o.id)}
              className={`flex flex-col gap-2 border p-4 text-left transition-colors ${on ? "border-gold bg-gold/10" : "hairline hover:border-cream/40"}`}
            >
              <Icon name={o.icon} className={`h-6 w-6 ${on ? "text-gold" : "text-muted"}`} />
              <b className="text-base">{o.label}</b>
              <span className="text-xs text-muted">{o.detail}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
