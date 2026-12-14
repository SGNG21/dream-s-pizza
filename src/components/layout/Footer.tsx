import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { STORES } from "@/lib/stores";

const COLS = [
  { title: "Commander", links: [["/commander", "Commander en ligne"], ["/livraison", "Livraison"], ["/a-emporter", "À emporter"], ["/offres", "Offres et promotions"]] },
  { title: "La carte", links: [["/carte", "Toute la carte"], ["/carte/pizzas", "Pizzas"], ["/carte/menus", "Menus"], ["/carte#desserts", "Desserts et boissons"]] },
  { title: "Dream's", links: [["/la-marque", "La marque"], ["/restaurants", "Nos restaurants"], ["/faq", "FAQ"], ["/contact", "Contact"]] },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t hairline bg-coal pb-28 pt-20 lg:pb-10">
      <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="max-w-xs">
          <Logo size="md" />
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Pizzas généreuses, montées à la main et cuites à la minute. Sur place, à emporter ou livrées chaudes.
          </p>
          <div className="mt-6 flex gap-2">
            {["Instagram", "Facebook", "TikTok"].map((s) => (
              <a key={s} href="#" className="border hairline px-3 py-2 text-xs font-bold text-muted transition-colors hover:border-gold hover:text-cream">
                {s}
              </a>
            ))}
          </div>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="eyebrow mb-4">{c.title}</h2>
            <ul className="space-y-2.5 text-sm">
              {c.links.map(([href, label]) => (
                <li key={href}><Link href={href} className="text-muted transition-colors hover:text-cream">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
        <nav aria-label="Restaurants">
          <h2 className="eyebrow mb-4">Restaurants</h2>
          <ul className="space-y-2.5 text-sm">
            {STORES.map((s) => (
              <li key={s.slug}><Link href={`/restaurants/${s.slug}`} className="text-muted transition-colors hover:text-cream">{s.city}</Link></li>
            ))}
          </ul>
        </nav>
      </div>

      <div aria-hidden="true" className="display pointer-events-none mt-16 select-none whitespace-nowrap text-center text-[23vw] leading-[0.78] text-cream/[0.04]">
        DREAM&rsquo;S
      </div>

      <div className="container-x mt-6 flex flex-col gap-3 border-t hairline pt-6 text-xs text-muted md:flex-row md:justify-between">
        <span>© 2026 Dream&rsquo;s Pizza · Maquette de démonstration, non contractuelle. Site réalisé par Polivia.</span>
        <span className="flex gap-5">
          <Link href="/contact#mentions" className="hover:text-cream">Mentions légales</Link>
          <Link href="/faq#allergenes" className="hover:text-cream">Allergènes</Link>
          <Link href="/contact#donnees" className="hover:text-cream">Données personnelles</Link>
        </span>
      </div>
    </footer>
  );
}
