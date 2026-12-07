"use client";
/**
 * Tunnel de commande simulé :
 * restaurant → mode → carte → personnalisation → panier → créneau & coordonnées → validation simulée.
 * La validation passe par l'OrderingProvider : brancher un vrai moteur ne change pas cette page.
 */
import { SafeImage as Image } from "@/components/ui/SafeImage";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useOrder, cartTotal, cartCount } from "@/lib/order-store";
import { getStore } from "@/lib/stores";
import { CATEGORY_LABELS, PRODUCTS, euro, type Category } from "@/lib/products";
import { StoreChooser } from "@/components/order/StorePicker";
import { ProductCard } from "@/components/order/ProductCard";
import { Icon } from "@/components/ui/Icon";
import { useOrdering } from "@/ordering/OrderingProvider";
import { useHydrated } from "@/lib/use-hydrated";
import type { OrderResult } from "@/ordering/types";

const STEPS = [
  { id: "restaurant", label: "Restaurant" },
  { id: "carte", label: "Carte" },
  { id: "panier", label: "Panier" },
  { id: "validation", label: "Validation" },
] as const;
type StepId = (typeof STEPS)[number]["id"] | "confirmation";

function slots(mode: "livraison" | "emporter" | null, minutes: number) {
  const now = new Date();
  const start = new Date(now.getTime() + minutes * 60000);
  start.setMinutes(Math.ceil(start.getMinutes() / 15) * 15, 0, 0);
  return Array.from({ length: 8 }, (_, i) => {
    const d = new Date(start.getTime() + i * 15 * 60000);
    return `${String(d.getHours()).padStart(2, "0")}h${String(d.getMinutes()).padStart(2, "0")}`;
  }).map((s, i) => (i === 0 ? `Dès que possible (${s})` : s)).slice(0, mode ? 8 : 0);
}

export function Funnel() {
  const hydrated = useHydrated();
  const params = useSearchParams();
  const router = useRouter();
  const order = useOrder();
  const { submit, adapterFor } = useOrdering();
  const store = getStore(order.storeSlug);
  const requested = (params.get("etape") as StepId) || null;
  const [step, setStep] = useState<StepId>("restaurant");
  const [cat, setCat] = useState<Category>("signatures");
  const [slot, setSlot] = useState<string | null>(null);
  const [form, setForm] = useState({ firstname: "", lastname: "", phone: "", email: "", address: "" });
  const [pay, setPay] = useState("ligne");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<OrderResult | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  // étape demandée par l'URL, sinon la première étape utile
  useEffect(() => {
    if (!hydrated) return;
    const ready = !!(order.storeSlug && order.mode);
    if (requested && ready) setStep(requested);
    else if (ready) setStep(order.lines.length ? "panier" : "carte");
    else setStep("restaurant");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, requested]);

  const go = (s: StepId) => {
    setStep(s);
    router.replace(`/commander?etape=${s}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sub = cartTotal(order.lines);
  const fee = order.mode === "livraison" && store ? store.deliveryFee : 0;
  const total = sub + fee;
  const minOk = order.mode !== "livraison" || !store || sub >= store.deliveryMin;
  const slotList = useMemo(() => slots(order.mode, order.mode === "livraison" ? store?.deliveryMinutes ?? 35 : store?.takeawayMinutes ?? 15), [order.mode, store]);
  const idx = STEPS.findIndex((s) => s.id === step);

  const validate = async () => {
    const e: string[] = [];
    if (!slot) e.push("Choisissez un créneau.");
    if (!form.firstname.trim()) e.push("Indiquez votre prénom.");
    if (!/^[0-9 +.]{10,}$/.test(form.phone.trim())) e.push("Indiquez un numéro de téléphone valide.");
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.push("Indiquez un e-mail valide.");
    if (order.mode === "livraison" && form.address.trim().length < 6) e.push("Indiquez votre adresse de livraison.");
    setErrors(e);
    if (e.length || !store || !order.mode) return;
    setBusy(true);
    const r = await submit({ storeSlug: store.slug, mode: order.mode, lines: order.lines, slot: slot!, customer: form });
    setBusy(false);
    setResult(r);
    if (r.kind === "simulated") {
      order.clear();
      go("confirmation");
    }
  };

  if (!hydrated) return <div className="min-h-dvh" />;

  return (
    <div className="container-x pb-32 pt-28 md:pt-32">
      {/* Étapes */}
      {step !== "confirmation" && (
        <ol className="mb-10 grid grid-cols-4 border-b hairline" aria-label="Étapes de la commande">
          {STEPS.map((s, i) => {
            const done = i < idx, cur = i === idx;
            const can = i === 0 || (store && order.mode && (i < 2 || order.lines.length > 0));
            return (
              <li key={s.id}>
                <button disabled={!can} onClick={() => go(s.id)} aria-current={cur ? "step" : undefined}
                  className={`relative flex w-full items-center gap-2 py-4 text-left text-xs font-bold uppercase tracking-[0.12em] sm:text-sm ${cur ? "text-cream" : done ? "text-gold" : "text-muted"} disabled:cursor-not-allowed`}>
                  <span className={`grid h-6 w-6 shrink-0 place-items-center border text-[0.7rem] ${cur ? "border-gold bg-gold text-night" : done ? "border-gold" : "hairline"}`}>{done ? <Icon name="check" className="h-3.5 w-3.5" /> : i + 1}</span>
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gold transition-transform duration-700 ${cur || done ? "scale-x-100" : "scale-x-0"}`} />
                </button>
              </li>
            );
          })}
        </ol>
      )}

      <div className={step === "confirmation" ? "" : "grid gap-10 lg:grid-cols-[1fr_340px]"}>
        <div className="min-w-0">
          {step === "restaurant" && (
            <section style={{ animation: "rise .7s var(--ease-out-expo) both" }}>
              <h1 className="display mb-8 text-[clamp(2.8rem,6vw,5rem)]">Où et <span className="serif-it text-gold">comment ?</span></h1>
              <StoreChooser slug={order.storeSlug} onSlug={order.setStore} mode={order.mode} onMode={order.setMode} />
              <button disabled={!store || !order.mode} onClick={() => go("carte")} className="btn btn-fire mt-8 min-h-14 px-8 disabled:opacity-40">Voir la carte <Icon name="arrow" /></button>
            </section>
          )}

          {step === "carte" && (
            <section style={{ animation: "rise .7s var(--ease-out-expo) both" }}>
              <h1 className="display mb-6 text-[clamp(2.8rem,6vw,5rem)]">La carte <span className="serif-it text-gold">de {store?.city}</span></h1>
              <div role="tablist" className="sticky top-[4.5rem] z-20 -mx-1 mb-10 flex gap-1 overflow-x-auto bg-night/90 px-1 py-3 backdrop-blur [scrollbar-width:none]">
                {(Object.keys(CATEGORY_LABELS) as Category[]).map((c) => (
                  <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                    className={`shrink-0 border px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? "border-gold bg-gold text-night" : "hairline text-muted hover:text-cream"}`}>
                    {CATEGORY_LABELS[c]}
                  </button>
                ))}
              </div>
              <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
                {PRODUCTS.filter((p) => p.category === cat).map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </section>
          )}

          {step === "panier" && (
            <section style={{ animation: "rise .7s var(--ease-out-expo) both" }}>
              <h1 className="display mb-8 text-[clamp(2.8rem,6vw,5rem)]">Votre <span className="serif-it text-gold">panier</span></h1>
              {order.lines.length === 0 ? (
                <p className="text-muted">Panier vide. <button className="font-bold text-gold underline" onClick={() => go("carte")}>Retour à la carte</button></p>
              ) : (
                <ul className="divide-y divide-line border-y hairline">
                  {order.lines.map((l) => (
                    <li key={l.key} className="flex items-center gap-4 py-5">
                      <span className="relative h-20 w-20 shrink-0"><Image src={l.image} alt="" fill sizes="80px" className="object-contain" /></span>
                      <div className="min-w-0 flex-1">
                        <b className="display text-2xl">{l.name}</b>
                        {l.options.length > 0 && <p className="text-xs text-muted">{l.options.join(" · ")}</p>}
                        <div className="mt-2 flex items-center gap-1">
                          <button onClick={() => order.setQty(l.key, l.qty - 1)} className="grid h-9 w-9 place-items-center border hairline" aria-label="Moins"><Icon name="minus" className="h-3.5 w-3.5" /></button>
                          <span className="w-8 text-center font-bold">{l.qty}</span>
                          <button onClick={() => order.setQty(l.key, l.qty + 1)} className="grid h-9 w-9 place-items-center border hairline" aria-label="Plus"><Icon name="plus" className="h-3.5 w-3.5" /></button>
                        </div>
                      </div>
                      <span className="font-extrabold">{euro(l.unitPrice * l.qty)}</span>
                    </li>
                  ))}
                </ul>
              )}
              <button onClick={() => go("carte")} className="btn btn-line mt-6"><Icon name="plus" /> Ajouter autre chose</button>
            </section>
          )}

          {step === "validation" && (
            <section style={{ animation: "rise .7s var(--ease-out-expo) both" }}>
              <h1 className="display mb-8 text-[clamp(2.8rem,6vw,5rem)]">Dernière <span className="serif-it text-gold">étape</span></h1>
              <h2 className="eyebrow mb-3">{order.mode === "livraison" ? "Heure de livraison" : "Heure de retrait"}</h2>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Créneau">
                {slotList.map((s) => (
                  <button key={s} role="radio" aria-checked={slot === s} onClick={() => setSlot(s)}
                    className={`border px-3 py-3 text-sm font-semibold transition-colors ${slot === s ? "border-gold bg-gold text-night" : "hairline hover:border-cream/40"} ${s.startsWith("Dès") ? "col-span-2" : ""}`}>{s}</button>
                ))}
              </div>
              <h2 className="eyebrow mb-3 mt-10">Vos coordonnées</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field">Prénom<input value={form.firstname} onChange={(e) => setForm({ ...form, firstname: e.target.value })} autoComplete="given-name" /></label>
                <label className="field">Nom<input value={form.lastname} onChange={(e) => setForm({ ...form, lastname: e.target.value })} autoComplete="family-name" /></label>
                <label className="field">Téléphone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} type="tel" autoComplete="tel" placeholder="06 12 34 56 78" /></label>
                <label className="field">E-mail<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" autoComplete="email" /></label>
                {order.mode === "livraison" && (
                  <label className="field sm:col-span-2">Adresse de livraison<input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} autoComplete="street-address" placeholder={`Rue, ${store?.city}`} /></label>
                )}
              </div>
              {order.mode === "emporter" && store && (
                <p className="mt-4 flex items-center gap-2 text-sm text-muted"><Icon name="store" className="h-4 w-4 text-gold" /> Retrait au comptoir : {store.address}, {store.city}</p>
              )}
              <h2 className="eyebrow mb-3 mt-10">Paiement</h2>
              <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Paiement">
                {[["ligne", "En ligne", "Page sécurisée du prestataire"], ["place", order.mode === "livraison" ? "À la livraison" : "Au comptoir", "CB ou espèces"], ["tr", "Titre-restaurant", "Selon le restaurant"]].map(([id, t, d]) => (
                  <button key={id} role="radio" aria-checked={pay === id} onClick={() => setPay(id)}
                    className={`border p-4 text-left transition-colors ${pay === id ? "border-gold bg-gold/10" : "hairline"}`}>
                    <b className="block text-sm">{t}</b><span className="text-xs text-muted">{d}</span>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted">Maquette : aucun paiement n&rsquo;est effectué, aucune donnée bancaire n&rsquo;est demandée.</p>
              {errors.length > 0 && (
                <ul role="alert" className="mt-6 space-y-1 border border-tomato/50 bg-tomato/10 p-4 text-sm">{errors.map((e) => <li key={e}>{e}</li>)}</ul>
              )}
              {result?.kind === "error" && <p role="alert" className="mt-6 text-sm text-tomato">{result.message}</p>}
            </section>
          )}

          {step === "confirmation" && <Confirmation result={result} storeCity={store?.city} mode={order.mode} slot={slot} />}
        </div>

        {/* Récapitulatif persistant */}
        {step !== "confirmation" && (
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border hairline bg-coal p-5">
              <button onClick={() => go("restaurant")} className="flex w-full items-center gap-3 border-b hairline pb-4 text-left">
                <Icon name={order.mode === "livraison" ? "scooter" : "store"} className="h-6 w-6 text-gold" />
                <span className="flex-1 text-sm">
                  <b className="block">{store ? `Dream's ${store.city}` : "Aucun restaurant"}</b>
                  <span className="text-xs text-muted">{order.mode ? (order.mode === "livraison" ? `Livraison ~${store?.deliveryMinutes} min` : `À emporter ~${store?.takeawayMinutes} min`) : "Choisissez un mode"}</span>
                </span>
                <span className="text-xs font-bold text-gold">Modifier</span>
              </button>
              <dl className="space-y-1.5 pt-4 text-sm">
                <div className="flex justify-between text-muted"><dt>{cartCount(order.lines)} article(s)</dt><dd>{euro(sub)}</dd></div>
                {order.mode === "livraison" && <div className="flex justify-between text-muted"><dt>Livraison</dt><dd>{euro(fee)}</dd></div>}
                <div className="flex justify-between pt-2 text-xl font-extrabold"><dt>Total</dt><dd>{euro(total)}</dd></div>
              </dl>
              {!minOk && store && <p className="mt-3 text-xs text-gold">Minimum de commande en livraison : {euro(store.deliveryMin)}</p>}
              {step === "carte" && <button disabled={!order.lines.length} onClick={() => go("panier")} className="btn btn-fire mt-5 w-full disabled:opacity-40">Voir mon panier <Icon name="arrow" /></button>}
              {step === "panier" && <button disabled={!order.lines.length || !minOk} onClick={() => go("validation")} className="btn btn-fire mt-5 w-full disabled:opacity-40">Valider mon panier <Icon name="arrow" /></button>}
              {step === "validation" && (
                <button disabled={busy || !order.lines.length} onClick={validate} className="btn btn-fire mt-5 w-full disabled:opacity-60">
                  {busy ? "Envoi en cuisine…" : <>Confirmer la commande · {euro(total)}</>}
                </button>
              )}
              <p className="mt-4 text-[0.68rem] text-muted">Moteur : {adapterFor(order.storeSlug).label}</p>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

function Confirmation({ result, storeCity, mode, slot }: { result: OrderResult | null; storeCity?: string; mode: string | null; slot: string | null }) {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const t = [1200, 3200, 5600].map((ms, i) => setTimeout(() => setStage(i + 1), ms));
    return () => t.forEach(clearTimeout);
  }, []);
  const stages = ["Reçue", "En préparation", "Au four", mode === "livraison" ? "En route" : "Prête"];
  return (
    <section className="mx-auto max-w-2xl py-10 text-center" style={{ animation: "rise .8s var(--ease-out-expo) both" }}>
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold text-night [animation:pop_.7s_var(--ease-out-expo)]"><Icon name="check" className="h-10 w-10" /></div>
      <h1 className="display mt-8 text-[clamp(3rem,8vw,6rem)]">C&rsquo;est parti <span className="serif-it block text-gold">au four !</span></h1>
      <p className="mt-4 text-muted">
        Commande <b className="text-cream">{result?.kind === "simulated" ? result.orderNumber : "DP-0000"}</b> · Dream&rsquo;s {storeCity} · {slot}
      </p>
      <ol className="mt-12 grid grid-cols-4 gap-2 text-left" aria-label="Suivi de commande">
        {stages.map((s, i) => (
          <li key={s}>
            <span className="block h-1 overflow-hidden bg-line"><span className="block h-full bg-gold transition-[width] duration-[1.5s]" style={{ width: stage >= i ? "100%" : "0%" }} /></span>
            <span className={`mt-2 block text-xs font-bold ${stage >= i ? "text-cream" : "text-muted"}`}>{s}</span>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-xs text-muted">Simulation : le suivi réel sera fourni par le moteur de commande.</p>
      <Link href="/" className="btn btn-line mt-8">Retour à l&rsquo;accueil</Link>
    </section>
  );
}
