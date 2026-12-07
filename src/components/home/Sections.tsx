import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { STORES } from "@/lib/stores";
import { ProductCard } from "@/components/order/ProductCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHead({ kicker, title, accent, lead, children }: { kicker: string; title: string; accent?: string; lead?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
      <Reveal>
        <p className="eyebrow mb-4">{kicker}</p>
        <h2 className="display text-[clamp(2.8rem,6.5vw,5.6rem)]">
          {title} {accent && <span className="serif-it text-gold">{accent}</span>}
        </h2>
        {lead && <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">{lead}</p>}
      </Reveal>
      {children}
    </div>
  );
}

export function Marquee({ items, tone = "gold" }: { items: string[]; tone?: "gold" | "dark" }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden py-4 ${tone === "gold" ? "bg-gold text-night" : "border-y hairline text-cream"}`} aria-hidden="true">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="display flex items-center gap-10 text-3xl tracking-wide md:text-4xl">
            {t}
            <span className="text-ember">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function BestSellers() {
  const items = PRODUCTS.filter((p) => ["dreams", "pepperoni", "margherita", "reine"].includes(p.id));
  return (
    <section className="container-x py-24 md:py-32">
      <SectionHead kicker="La carte" title="Les plus" accent="commandées" lead="Nos incontournables, ceux qui partent les premiers le vendredi soir.">
        <Link href="/carte" className="btn btn-line">Toute la carte <Icon name="arrow" /></Link>
      </SectionHead>
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { n: "01", t: "Choisissez votre Dream's", d: "Votre ville, votre restaurant, livraison ou à emporter. On s'en souvient pour la prochaine fois.", icon: "pin" },
    { n: "02", t: "Composez", d: "Pizzas signatures, classiques ou la vôtre : taille, base, pâte, suppléments.", icon: "flame" },
    { n: "03", t: "Régalez-vous", d: "Prête en ~15 min au comptoir, ou livrée chaude en ~35 min.", icon: "bolt" },
  ];
  return (
    <section className="border-y hairline bg-coal">
      <div className="container-x grid md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08} className={`py-12 md:px-8 md:py-16 ${i > 0 ? "border-t hairline md:border-l md:border-t-0" : ""}`}>
            <div className="flex items-center justify-between">
              <span className="display text-6xl text-cream/15">{s.n}</span>
              <Icon name={s.icon} className="h-7 w-7 text-gold" />
            </div>
            <h3 className="display mt-6 text-3xl tracking-wide">{s.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function StoresTeaser() {
  return (
    <section className="container-x py-24 md:py-32">
      <SectionHead kicker="Nos restaurants" title="Près de" accent="chez vous" lead="Cinq adresses entre l'Yonne et la Seine-et-Marne. Même pâte, même four brûlant, même accueil." />
      <ul className="border-b hairline">
        {STORES.map((s, i) => (
          <li key={s.slug}>
            <Link href={`/restaurants/${s.slug}`} className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 overflow-hidden border-t hairline py-6 md:grid-cols-[5rem_1fr_1fr_auto] md:py-8">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100" />
              <span className="display relative text-2xl text-muted transition-colors group-hover:text-night/50">{String(i + 1).padStart(2, "0")}</span>
              <span className="display relative text-[clamp(2.2rem,5vw,4.2rem)] leading-none transition-colors group-hover:text-night">{s.city}</span>
              <span className="relative hidden text-sm text-muted transition-colors group-hover:text-night/70 md:block">
                {s.verified ? s.address : "Adresse à confirmer"} · {s.postcode}
                <br />Retrait ~{s.takeawayMinutes} min · Livraison ~{s.deliveryMinutes} min
              </span>
              <span className="relative grid h-12 w-12 place-items-center border hairline transition-all group-hover:-rotate-45 group-hover:border-night group-hover:text-night">
                <Icon name="arrow" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RealPhotos() {
  const photos = [
    ["/assets/img/reel-interieur.webp", "La salle de Joigny et son néon « enjoy while we finish »", "md:col-span-2 md:row-span-2"],
    ["/assets/img/reel-pizza-bbq.webp", "Pizza barbecue servie en salle", ""],
    ["/assets/img/reel-facade.webp", "L'enseigne lumineuse Dream's Pizza", ""],
    ["/assets/img/reel-salle.webp", "Coin salle, mobilier clair", ""],
    ["/assets/img/reel-pizza-burger.webp", "Pizza burger dans sa boîte", ""],
  ] as const;
  return (
    <section className="container-x py-24 md:py-32">
      <SectionHead kicker="En vrai" title="Chez" accent="Dream's" lead="Photos prises dans nos restaurants. Le shooting professionnel viendra les remplacer." />
      <div className="grid auto-rows-[220px] grid-cols-2 gap-2 md:grid-cols-4">
        {photos.map(([src, alt, span]) => (
          <figure key={src} className={`group relative overflow-hidden bg-ash ${span}`}>
            <Image src={src} alt={alt} fill sizes="(min-width:768px) 50vw, 50vw" className="object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-3 text-xs text-cream/80 opacity-0 transition-opacity group-hover:opacity-100">{alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  const items = [
    { t: "Pâte moelleuse, pizza bien garnie, et on peut tout personnaliser. Notre adresse du vendredi soir.", a: "Camille R.", c: "Joigny" },
    { t: "Commandé à 19h40, récupéré à 19h55, encore brûlante. Rien à redire.", a: "Mehdi B.", c: "Migennes" },
    { t: "La Pizza Burger est une tuerie. Les enfants ne veulent plus aller ailleurs.", a: "Sophie L.", c: "Joigny" },
    { t: "Livreur sympa, pizza chaude, prix corrects pour la quantité.", a: "Julien P.", c: "Dammarie-les-Lys" },
  ];
  return (
    <section className="border-y hairline bg-coal py-24 md:py-32">
      <div className="container-x">
        <SectionHead kicker="Avis clients" title="Ils en" accent="redemandent">
          <div className="flex items-center gap-4 border hairline p-4">
            <span className="display text-5xl text-gold">4,2</span>
            <span className="text-xs text-muted">
              <span className="flex text-gold">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" filled className="h-4 w-4" />)}</span>
              Note Google de Dream&rsquo;s Joigny<br />(~180 avis, relevée en déc. 2026)
            </span>
          </div>
        </SectionHead>
        <div className="grid gap-px bg-line md:grid-cols-2 xl:grid-cols-4">
          {items.map((r, i) => (
            <Reveal key={r.a} delay={i * 0.06} className="flex flex-col justify-between gap-8 bg-coal p-7">
              <p className="serif-it text-xl leading-snug text-cream/90">&laquo;&nbsp;{r.t}&nbsp;&raquo;</p>
              <p className="text-sm"><b>{r.a}</b> <span className="text-muted">· {r.c}</span></p>
            </Reveal>
          ))}
        </div>
        <p className="mt-5"><span className="tag-demo">Avis de démonstration</span> <span className="text-xs text-muted">Textes fictifs à remplacer par le flux d&rsquo;avis réels (Google, moteur de commande).</span></p>
      </div>
    </section>
  );
}

export function OrderEngineBlock() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="eyebrow mb-4">Commande en ligne</p>
          <h2 className="display text-[clamp(2.6rem,5.5vw,4.8rem)]">Connectée à <span className="serif-it text-gold">votre restaurant</span></h2>
          <ul className="mt-8 space-y-5">
            {[
              ["Moteur de commande intégré", "Carte, options, prix et disponibilités synchronisés pour chaque restaurant."],
              ["Livraison et retrait", "Zones, créneaux, frais et minimum de commande gérés par point de vente."],
              ["Paiement sécurisé", "Géré par le prestataire : le site ne voit jamais une donnée bancaire."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 border-t hairline pt-5">
                <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <span><b className="block">{t}</b><span className="text-sm text-muted">{d}</span></span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative border hairline bg-coal p-6 md:p-8">
            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 text-center text-xs">
              {["Site Dream's", "→", "OrderingProvider", "→", "Dishop · OrdraFood · LivePepper"].map((t, i) =>
                t === "→" ? (
                  <span key={i} className="relative h-px bg-line"><span className="absolute -top-[2px] left-0 h-[5px] w-[5px] rounded-full bg-gold [animation:flow_2s_linear_infinite]" /></span>
                ) : (
                  <span key={i} className={`border p-3 font-bold ${i === 2 ? "border-gold text-gold" : "hairline"}`}>{t}</span>
                )
              )}
            </div>
            <div className="mt-6 border border-dashed border-gold/40 p-5">
              <p className="eyebrow">Emplacement du module de commande</p>
              <p className="mt-2 text-sm text-muted">Lien profond, widget ou iframe autorisée, au choix du prestataire retenu.</p>
              <code className="mt-3 block overflow-x-auto bg-night p-3 text-[0.72rem] text-cream/80">{`stores.ts → ordering: { provider: "dishop", storeRef: "joigny" }`}</code>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t hairline">
      <div className="heat absolute left-1/2 top-full h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2" />
      <div className="container-x relative flex flex-col items-center py-28 text-center md:py-40">
        <h2 className="display text-[clamp(3.2rem,9vw,8.5rem)]">Une petite faim <span className="serif-it block text-gold">de rêve ?</span></h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/commander" className="btn btn-fire min-h-14 px-8 text-base">Commander maintenant <Icon name="arrow" /></Link>
          <Link href="/offres" className="btn btn-line min-h-14 px-7 text-base">Voir les offres</Link>
        </div>
      </div>
    </section>
  );
}
