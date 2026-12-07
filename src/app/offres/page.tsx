import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Offres et promotions" };

const OFFERS = [
  { tag: "Vu sur le flyer de Joigny", big: "1 pizza achetée", accent: "= 1 offerte", d: "Sur une sélection de pizzas, selon conditions en restaurant.", cta: "/commander", verified: true },
  { tag: "Démo", big: "Mardi Duo", accent: "2 Large = 24,90 €", d: "Deux pizzas Large au choix, à emporter ou en livraison, tous les mardis soir.", cta: "/carte/pizzas" },
  { tag: "Démo", big: "Midi express", accent: "menu Solo 12,90 €", d: "Du lundi au vendredi, 11h–14h : pizza Medium, boisson et dessert.", cta: "/carte/menus" },
  { tag: "Démo", big: "Boisson offerte", accent: "dès 25 € d'achat", d: "Ajoutez pour 25 € de pizzas au panier, la boisson est pour nous.", cta: "/carte" },
];

export default function OffresPage() {
  return (
    <>
      <PageHero kicker="Offres et promotions" title="Le bon plan" accent="du moment" image="/assets/products/pizza-top.webp" crumbs={[["/offres", "Offres"]]}
        lead="Les offres sont appliquées automatiquement au panier selon le restaurant choisi." />
      <section className="container-x py-16 md:py-24">
        <div className="grid gap-px bg-line md:grid-cols-2">
          {OFFERS.map((o, i) => (
            <Reveal key={o.big} delay={i * 0.06} className={`group relative flex min-h-[340px] flex-col justify-between overflow-hidden p-8 md:p-10 ${i === 0 ? "bg-gold text-night" : "bg-coal"}`}>
              <span className={o.verified ? "text-xs font-extrabold uppercase tracking-[0.16em]" : "tag-demo self-start"}>{o.tag}</span>
              <div>
                <h2 className="display text-[clamp(2.8rem,5vw,4.6rem)]">{o.big}</h2>
                <p className={`serif-it text-3xl md:text-4xl ${i === 0 ? "" : "text-gold"}`}>{o.accent}</p>
                <p className={`mt-4 max-w-sm text-sm ${i === 0 ? "text-night/75" : "text-muted"}`}>{o.d}</p>
              </div>
              <Link href={o.cta} className={`btn mt-8 self-start ${i === 0 ? "bg-night text-cream" : "btn-line"}`}>J&rsquo;en profite <Icon name="arrow" /></Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 grid items-center gap-10 border hairline p-8 md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <p className="eyebrow">Club Dream&rsquo;s</p>
            <h2 className="display mt-3 text-5xl">10 pizzas = <span className="serif-it text-gold">1 offerte</span></h2>
            <p className="mt-3 max-w-lg text-sm text-muted">Chaque pizza commandée en ligne ou au comptoir ajoute un tampon. Programme de démonstration, à brancher sur la fidélité du moteur de commande.</p>
          </div>
          <div className="grid grid-cols-5 gap-2" aria-label="7 tampons sur 10">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} className={`grid h-12 w-12 place-items-center border ${i < 7 ? "border-gold bg-gold/15 text-gold" : "hairline text-muted/40"}`}>
                {i < 7 ? <Icon name="check" /> : i === 9 ? <Icon name="gift" /> : null}
              </span>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
