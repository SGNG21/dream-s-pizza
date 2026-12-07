import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { InfoSteps } from "@/components/ui/InfoSteps";
import { STORES } from "@/lib/stores";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Livraison" };

export default function LivraisonPage() {
  return (
    <>
      <PageHero kicker="Livraison" title="Chaude" accent="jusqu'à votre porte" image="/assets/products/pizza-margherita.webp" crumbs={[["/livraison", "Livraison"]]}
        lead="Sacs isothermes, tournées courtes, suivi de la commande en direct. Comptez environ 35 minutes selon votre restaurant.">
        <Link href="/commander" className="btn btn-fire">Me faire livrer <Icon name="arrow" /></Link>
      </PageHero>
      <section className="container-x py-16">
        <InfoSteps steps={[
          { icon: "pin", t: "Votre adresse", d: "On vérifie que vous êtes dans la zone du restaurant le plus proche." },
          { icon: "flame", t: "Cuite à la commande", d: "Votre pizza entre au four quand le livreur est prêt à partir." },
          { icon: "scooter", t: "Livrée chaude", d: "Suivi en temps réel, paiement en ligne ou à la livraison." },
        ]} />
      </section>
      <section className="container-x pb-24">
        <h2 className="display mb-8 text-5xl">Zones et <span className="serif-it text-gold">tarifs</span></h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.14em] text-muted"><tr className="border-b hairline"><th className="py-3 font-bold">Restaurant</th><th className="font-bold">Communes desservies</th><th className="font-bold">Délai</th><th className="font-bold">Frais</th><th className="font-bold">Minimum</th></tr></thead>
            <tbody>
              {STORES.map((s) => (
                <tr key={s.slug} className="border-b hairline align-top">
                  <td className="display py-4 text-2xl">{s.city}</td>
                  <td className="py-4 pr-4 text-muted">{s.deliveryZones.join(", ")}</td>
                  <td className="py-4">~{s.deliveryMinutes} min</td>
                  <td className="py-4">{s.deliveryFee.toFixed(2).replace(".", ",")} €</td>
                  <td className="py-4">{s.deliveryMin} €</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4"><span className="tag-demo">Zones et tarifs de démonstration</span></p>
      </section>
    </>
  );
}
