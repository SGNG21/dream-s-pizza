import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "FAQ" };

const FAQ: { cat: string; id?: string; items: [string, string][] }[] = [
  { cat: "Commander", items: [
    ["Comment commander en ligne ?", "Cliquez sur « Commander », choisissez votre restaurant puis livraison ou à emporter. Composez votre panier et validez : la commande part directement en cuisine."],
    ["Puis-je commander pour plus tard ?", "Oui, choisissez un créneau au moment de valider, jusqu'à la fermeture du restaurant."],
    ["Puis-je personnaliser ma pizza ?", "Taille, base, pâte, ingrédients retirés ou ajoutés : tout se règle sur la fiche de la pizza."],
  ]},
  { cat: "Livraison et retrait", items: [
    ["Quels sont les délais ?", "Environ 15 minutes à emporter et 35 minutes en livraison, selon l'affluence. Le délai exact s'affiche avant de valider."],
    ["Livrez-vous chez moi ?", "Chaque restaurant a sa zone. Saisissez votre adresse lors de la commande pour le vérifier."],
  ]},
  { cat: "Paiement", items: [
    ["Quels moyens de paiement ?", "Carte bancaire en ligne, titres-restaurant et paiement sur place selon le restaurant."],
    ["Le paiement est-il sécurisé ?", "Il est géré par notre prestataire de commande. Le site Dream's ne voit ni ne stocke vos données bancaires."],
  ]},
  { cat: "Allergènes", id: "allergenes", items: [
    ["Où trouver la liste des allergènes ?", "Chaque fiche produit indique ses allergènes (gluten, lait, œuf, fruits à coque…). La liste complète est disponible en restaurant."],
    ["Proposez-vous des pizzas végétariennes ?", "Oui : Margherita, 4 Fromages, Chèvre Miel, Végétarienne, et toutes les pizzas personnalisables sans viande."],
  ]},
];

export default function FaqPage() {
  return (
    <>
      <PageHero kicker="FAQ" title="Questions" accent="fréquentes" crumbs={[["/faq", "FAQ"]]} lead="Tout ce qu'il faut savoir avant de passer commande." />
      <section className="container-x grid gap-14 py-16 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Rubriques" className="flex gap-2 overflow-x-auto lg:sticky lg:top-28 lg:flex-col lg:self-start">
          {FAQ.map((f) => <a key={f.cat} href={`#${f.id ?? f.cat}`} className="shrink-0 text-sm font-semibold text-muted hover:text-cream">{f.cat}</a>)}
        </nav>
        <div className="space-y-14">
          {FAQ.map((f) => (
            <div key={f.cat} id={f.id ?? f.cat} className="scroll-mt-28">
              <h2 className="display mb-4 text-4xl">{f.cat}</h2>
              <div className="border-t hairline">
                {f.items.map(([q, a]) => (
                  <details key={q} className="group border-b hairline">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                      {q}
                      <span className="grid h-8 w-8 shrink-0 place-items-center border hairline text-gold transition-transform duration-500 group-open:rotate-45">+</span>
                    </summary>
                    <p className="pb-6 pr-12 text-sm leading-relaxed text-muted">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
