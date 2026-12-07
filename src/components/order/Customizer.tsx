"use client";
/** Personnalisation d'une pizza : taille, base, pâte, ingrédients retirés, suppléments. */
import { SafeImage as Image } from "@/components/ui/SafeImage";
import { useEffect, useMemo, useState } from "react";
import { useOrder } from "@/lib/order-store";
import { BASES, CRUSTS, EXTRAS, SIZES, euro, getProduct } from "@/lib/products";
import { Sheet } from "@/components/ui/Sheet";
import { Icon } from "@/components/ui/Icon";

export function Customizer() {
  const { customizing, customize, add, openCart } = useOrder();
  const product = customizing ? getProduct(customizing) : undefined;
  const [size, setSize] = useState<string>("m");
  const [base, setBase] = useState<string>("tomate");
  const [crust, setCrust] = useState<string>("classique");
  const [removed, setRemoved] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product) return;
    setSize("m");
    setBase(product.base && (BASES as readonly string[]).includes(product.base) ? product.base : "tomate");
    setCrust("classique");
    setRemoved([]);
    setExtras([]);
    setQty(1);
  }, [product]);

  const unit = useMemo(() => {
    if (!product) return 0;
    const s = SIZES.find((x) => x.id === size)?.delta ?? 0;
    const c = CRUSTS.find((x) => x.id === crust)?.delta ?? 0;
    const e = extras.reduce((n, id) => n + (EXTRAS.find((x) => x.id === id)?.price ?? 0), 0);
    return product.price + s + c + e;
  }, [product, size, crust, extras]);

  if (!product) return <Sheet open={false} onClose={() => {}} title="">{null}</Sheet>;
  const toggle = (arr: string[], v: string, set: (a: string[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const submit = () => {
    const opts = [
      SIZES.find((x) => x.id === size)!.label,
      ...(product.base && base !== product.base ? [`Base ${base}`] : []),
      ...(crust !== "classique" ? [CRUSTS.find((x) => x.id === crust)!.label] : []),
      ...removed.map((r) => `Sans ${r.toLowerCase()}`),
      ...extras.map((e) => `+ ${EXTRAS.find((x) => x.id === e)!.label}`),
    ];
    add({ productId: product.id, name: product.name, image: product.image, unitPrice: unit, options: opts }, qty);
    customize(null);
    setTimeout(() => openCart(), 250);
  };

  return (
    <Sheet
      open={!!product}
      onClose={() => customize(null)}
      title={product.name}
      side="center"
      wide
      footer={
        <div className="flex items-center gap-3">
          <div className="flex items-center border hairline">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-11 place-items-center" aria-label="Moins"><Icon name="minus" /></button>
            <span className="w-8 text-center font-bold" aria-live="polite">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} className="grid h-12 w-11 place-items-center" aria-label="Plus"><Icon name="plus" /></button>
          </div>
          <button onClick={submit} className="btn btn-fire min-h-12 flex-1">
            Ajouter · {euro(unit * qty)}
          </button>
        </div>
      }
    >
      <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <div className="heat absolute inset-0 scale-110" />
          <div className="relative aspect-square">
            <Image src={product.image} alt={product.name} fill sizes="(min-width:768px) 380px, 90vw" className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,.7)] [animation:spin_60s_linear_infinite]" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>
        </div>

        <div className="space-y-6">
          <fieldset>
            <legend className="eyebrow mb-2">Taille</legend>
            <div className="grid grid-cols-3 gap-2">
              {SIZES.map((s) => (
                <button key={s.id} onClick={() => setSize(s.id)} aria-pressed={size === s.id}
                  className={`border p-3 text-left transition-colors ${size === s.id ? "border-gold bg-gold/10" : "hairline hover:border-cream/40"}`}>
                  <b className="block text-sm">{s.label}</b>
                  <span className="block text-[0.7rem] text-muted">{s.detail}</span>
                  <span className="mt-1 block text-xs font-bold text-gold">{euro(product.price + s.delta)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {product.base && (
            <fieldset>
              <legend className="eyebrow mb-2">Base</legend>
              <div className="flex flex-wrap gap-2">
                {[...new Set([product.base, ...BASES])].map((b) => (
                  <button key={b} onClick={() => setBase(b)} aria-pressed={base === b}
                    className={`border px-3 py-2 text-sm capitalize transition-colors ${base === b ? "border-gold bg-gold/10" : "hairline hover:border-cream/40"}`}>
                    {b}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend className="eyebrow mb-2">Pâte</legend>
            <div className="flex flex-wrap gap-2">
              {CRUSTS.map((c) => (
                <button key={c.id} onClick={() => setCrust(c.id)} aria-pressed={crust === c.id}
                  className={`border px-3 py-2 text-sm transition-colors ${crust === c.id ? "border-gold bg-gold/10" : "hairline hover:border-cream/40"}`}>
                  {c.label}{c.delta > 0 && <span className="text-muted"> +{euro(c.delta)}</span>}
                </button>
              ))}
            </div>
          </fieldset>

          {product.ingredients.length > 0 && (
            <fieldset>
              <legend className="eyebrow mb-2">Ingrédients (touchez pour retirer)</legend>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((i) => {
                  const off = removed.includes(i);
                  return (
                    <button key={i} onClick={() => toggle(removed, i, setRemoved)} aria-pressed={!off}
                      className={`border px-3 py-1.5 text-sm transition-all ${off ? "hairline text-muted line-through" : "border-cream/30"}`}>
                      {i}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend className="eyebrow mb-2">Ajouter, sans supplément</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {EXTRAS.map((e) => {
                const on = extras.includes(e.id);
                return (
                  <button key={e.id} onClick={() => toggle(extras, e.id, setExtras)} aria-pressed={on}
                    className={`flex items-center justify-between gap-2 border px-3 py-2 text-left text-xs transition-colors ${on ? "border-gold bg-gold/10" : "hairline hover:border-cream/40"}`}>
                    <span>{e.label}</span><span className="text-muted">{e.price ? `+${euro(e.price)}` : "inclus"}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </div>
    </Sheet>
  );
}
