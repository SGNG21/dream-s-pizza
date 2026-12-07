import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { STORES, getStore } from "@/lib/stores";
import { Icon } from "@/components/ui/Icon";
import { StoreActions } from "@/components/order/StoreActions";
import { BestSellers } from "@/components/home/Sections";

export function generateStaticParams() {
  return STORES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getStore(slug);
  return { title: s ? `Pizzeria à ${s.city}` : "Restaurant" };
}

export default async function StorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getStore(slug);
  if (!s) notFound();
  return (
    <>
      <PageHero kicker={`Dream's ${s.department}`} title={s.city} accent="pizzeria" crumbs={[["/restaurants", "Restaurants"], [`/restaurants/${s.slug}`, s.city]]}
        lead={`${s.address}, ${s.postcode} ${s.city}. Sur place, à emporter en ~${s.takeawayMinutes} min ou livrée en ~${s.deliveryMinutes} min.`}>
        <StoreActions slug={s.slug} />
      </PageHero>

      <section className="container-x grid gap-px bg-line py-px md:grid-cols-3">
        <div className="bg-night p-8">
          <h2 className="eyebrow mb-4">Horaires</h2>
          <dl className="space-y-2 text-sm">
            {s.hours.map((h) => <div key={h.days} className="flex justify-between gap-4"><dt className="text-muted">{h.days}</dt><dd className="text-right font-semibold">{h.hours}</dd></div>)}
          </dl>
          {!s.verified && <p className="mt-4"><span className="tag-demo">Horaires de démo</span></p>}
        </div>
        <div className="bg-night p-8">
          <h2 className="eyebrow mb-4">Livraison</h2>
          <p className="text-sm text-muted">Frais {s.deliveryFee.toFixed(2).replace(".", ",")} € · minimum {s.deliveryMin} €</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {s.deliveryZones.map((z) => <li key={z} className="border hairline px-2.5 py-1 text-xs">{z}</li>)}
          </ul>
          <p className="mt-4"><span className="tag-demo">Zones de démo</span></p>
        </div>
        <div className="bg-night p-8">
          <h2 className="eyebrow mb-4">Contact</h2>
          {s.phone ? <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="display flex items-center gap-3 text-3xl hover:text-gold"><Icon name="phone" className="h-6 w-6 text-gold" /> {s.phone}</a> : <p className="text-sm text-muted">Téléphone à confirmer</p>}
          <p className="mt-3 text-sm text-muted">{s.address}<br />{s.postcode} {s.city}</p>
          {!s.verified && <p className="mt-4"><span className="tag-demo">Adresse à confirmer</span></p>}
        </div>
      </section>

      {s.slug === "joigny" && (
        <section className="container-x grid gap-2 py-16 md:grid-cols-3">
          {["reel-interieur", "reel-facade", "reel-salle"].map((p) => (
            <div key={p} className="relative aspect-[4/3] overflow-hidden bg-ash">
              <Image src={`/assets/img/${p}.webp`} alt="Photo du restaurant Dream's Pizza" fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </section>
      )}
      <BestSellers />
    </>
  );
}
