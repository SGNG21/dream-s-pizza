import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { STORES } from "@/lib/stores";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact" title="Une question ?" accent="On vous répond." crumbs={[["/contact", "Contact"]]}
        lead="Pour une commande en cours, appelez directement votre restaurant : c'est le plus rapide." />
      <section className="container-x grid gap-14 py-16 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="eyebrow mb-5">Par restaurant</h2>
          <ul className="divide-y divide-line border-y hairline">
            {STORES.map((s) => (
              <li key={s.slug} className="flex items-center justify-between gap-4 py-4">
                <span><b className="display text-2xl">{s.city}</b><span className="block text-xs text-muted">{s.address}, {s.postcode}</span></span>
                {s.phone ? <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="font-bold text-gold">{s.phone}</a> : <span className="tag-demo">À confirmer</span>}
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </section>
      <section id="mentions" className="container-x scroll-mt-28 border-t hairline py-14 text-sm text-muted">
        <h2 className="eyebrow mb-3">Mentions légales</h2>
        <p>Éditeur, hébergeur, SIRET et directeur de publication à compléter par Dream&rsquo;s Pizza. Ce site est une maquette de démonstration non publiée.</p>
        <p className="mt-3">Hébergement : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
        <p className="mt-3">Conception et réalisation : POLIVIA (Geoffrey Nozza EI), SIREN 883 243 115, 173 rue de Courcelles, 75017 Paris — contact@polivia.fr — polivia.fr</p>
        <h2 id="donnees" className="eyebrow mb-3 mt-8 scroll-mt-28">Données personnelles</h2>
        <p>Aucune donnée n&rsquo;est collectée ni transmise par cette maquette. En production, les données de commande sont traitées par le moteur de commande retenu, selon sa politique de confidentialité.</p>
      </section>
    </>
  );
}
