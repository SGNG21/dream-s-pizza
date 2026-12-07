import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { STORES } from "@/lib/stores";
import { Icon } from "@/components/ui/Icon";
import { StoreActions } from "@/components/order/StoreActions";

export const metadata: Metadata = { title: "Nos restaurants" };

export default function RestaurantsPage() {
  return (
    <>
      <PageHero kicker="Nos restaurants" title="Cinq fours," accent="une même passion" crumbs={[["/restaurants", "Restaurants"]]}
        lead="Entre l'Yonne et la Seine-et-Marne. Choisissez votre restaurant pour voir ses horaires, ses délais et commander." />
      <section className="container-x grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
        {/* Carte stylisée (pas de tuiles externes) */}
        <div className="relative aspect-[4/5] border hairline bg-coal lg:sticky lg:top-28 lg:self-start" aria-label="Carte des restaurants">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M5 30 C 25 25, 35 45, 55 42 S 80 60, 95 80" stroke="rgba(120,160,255,.35)" strokeWidth="1.2" fill="none" />
            <path d="M40 0 L45 100 M0 55 L100 60 M70 0 L62 100" stroke="rgba(246,235,217,.06)" strokeWidth=".4" />
            <text x="8" y="26" fill="rgba(246,235,217,.25)" fontSize="3">La Seine</text>
            <text x="70" y="96" fill="rgba(246,235,217,.25)" fontSize="3">L&apos;Yonne</text>
          </svg>
          {STORES.map((s) => (
            <Link key={s.slug} href={`/restaurants/${s.slug}`} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.coords.x}%`, top: `${s.coords.y}%` }}>
              <span className="relative block h-4 w-4">
                <span className="absolute inset-0 animate-ping rounded-full bg-ember/50" />
                <span className="absolute inset-0 rounded-full border-2 border-night bg-gold" />
              </span>
              <span className="display absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap text-xl tracking-wide transition-colors group-hover:text-gold">{s.city}</span>
            </Link>
          ))}
          <p className="absolute bottom-3 left-3 text-[0.65rem] text-muted">Carte schématique, non à l&rsquo;échelle</p>
        </div>

        <ul className="divide-y divide-line border-y hairline">
          {STORES.map((s) => (
            <li key={s.slug} className="py-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link href={`/restaurants/${s.slug}`} className="display text-5xl hover:text-gold">{s.city}</Link>
                  <p className="mt-2 text-sm text-muted">{s.address}, {s.postcode} · {s.department}</p>
                </div>
                {!s.verified && <span className="tag-demo">À confirmer</span>}
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <span className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4 text-gold" /> Ouvert jusqu&rsquo;à {s.closesTonight}</span>
                <span>Retrait ~{s.takeawayMinutes} min</span>
                <span>Livraison ~{s.deliveryMinutes} min</span>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <StoreActions slug={s.slug} />
                <Link href={`/restaurants/${s.slug}`} className="text-sm font-bold text-muted underline-offset-4 hover:text-cream hover:underline">Fiche du restaurant</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
