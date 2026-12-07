import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { InfoSteps } from "@/components/ui/InfoSteps";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "À emporter" };

export default function EmporterPage() {
  return (
    <>
      <PageHero kicker="Click & collect" title="Prête en" accent="15 minutes" image="/assets/products/pizza-reine.webp" crumbs={[["/a-emporter", "À emporter"]]}
        lead="Commandez en ligne, choisissez votre créneau, passez la prendre. Pas d'attente, pas de surprise : elle sort du four à votre arrivée.">
        <Link href="/commander" className="btn btn-fire">Commander à emporter <Icon name="arrow" /></Link>
      </PageHero>
      <section className="container-x py-16 pb-24">
        <InfoSteps steps={[
          { icon: "bolt", t: "Commandez", d: "En ligne en 30 secondes, ou par téléphone si vous préférez." },
          { icon: "clock", t: "Choisissez l'heure", d: "Dès maintenant ou plus tard dans la journée, par créneaux de 15 minutes." },
          { icon: "store", t: "Récupérez", d: "Au comptoir, sans faire la queue. Paiement en ligne ou sur place." },
        ]} />
        <div className="mt-16 grid items-center gap-8 border hairline bg-gold p-8 text-night md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em]">Offre vue sur le flyer de Joigny</p>
            <h2 className="display mt-2 text-5xl md:text-6xl">1 pizza achetée = <span className="serif-it">1 offerte</span></h2>
            <p className="mt-2 text-sm text-night/70">Selon conditions en restaurant.</p>
          </div>
          <Link href="/offres" className="btn bg-night text-cream">Voir les offres <Icon name="arrow" /></Link>
        </div>
      </section>
    </>
  );
}
