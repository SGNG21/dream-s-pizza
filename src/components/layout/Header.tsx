"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { useOrder, cartCount } from "@/lib/order-store";
import { getStore } from "@/lib/stores";
import { Icon } from "@/components/ui/Icon";
import { useHydrated } from "@/lib/use-hydrated";

const NAV = [
  { href: "/carte", label: "La carte" },
  { href: "/offres", label: "Offres" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/la-marque", label: "La marque" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const hydrated = useHydrated();
  const { storeSlug, mode, lines, openPicker, openCart } = useOrder();
  const store = hydrated ? getStore(storeSlug) : undefined;
  const count = hydrated ? cartCount(lines) : 0;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || menu ? "border-b hairline bg-night/80 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="container-x flex h-[4.5rem] items-center gap-6">
          <Link href="/" aria-label="Accueil Dream's Pizza" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Navigation principale" className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {NAV.map((n) => {
              const active = pathname === n.href || pathname.startsWith(n.href + "/");
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`relative px-3 py-2 text-sm font-semibold transition-colors ${active ? "text-cream" : "text-muted hover:text-cream"}`}
                >
                  {n.label}
                  <span className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ${active ? "scale-x-100" : "scale-x-0"}`} />
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button
              onClick={() => openPicker()}
              className="hidden items-center gap-2 border hairline px-3 py-2 text-left text-xs transition-colors hover:border-gold md:flex"
              aria-label="Choisir mon restaurant"
            >
              <span className={`h-2 w-2 rounded-full ${store ? "bg-basil shadow-[0_0_10px] shadow-basil" : "bg-muted"}`} />
              <span className="leading-tight">
                <b className="block font-bold text-cream">{store ? store.city : "Choisir mon restaurant"}</b>
                <span className="text-muted">
                  {store ? `${mode === "livraison" ? "Livraison" : "À emporter"} · ouvert jusqu'à ${store.closesTonight}` : "Livraison ou à emporter"}
                </span>
              </span>
            </button>

            <button onClick={() => openCart()} className="relative grid h-11 w-11 place-items-center border hairline transition-colors hover:border-gold" aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`}>
              <Icon name="bag" />
              {count > 0 && (
                <span key={count} className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center bg-ember px-1 text-[0.68rem] font-extrabold text-night [animation:pop_.5s_var(--ease-out-expo)]">
                  {count}
                </span>
              )}
            </button>

            <Link href="/commander" className="btn btn-fire hidden sm:inline-flex">
              Commander <Icon name="arrow" />
            </Link>

            <button
              className="grid h-11 w-11 place-items-center border hairline lg:hidden"
              onClick={() => setMenu((v) => !v)}
              aria-expanded={menu}
              aria-controls="menu-mobile"
              aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0 h-0.5 w-5 bg-cream transition-transform duration-500 ${menu ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-cream transition-transform duration-500 ${menu ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile plein écran */}
      <div
        id="menu-mobile"
        className={`fixed inset-0 z-40 bg-night pt-24 transition-[clip-path] duration-700 ease-[var(--ease-in-out-quart)] lg:hidden ${
          menu ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!menu}
      >
        <nav className="container-x flex flex-col" aria-label="Menu mobile">
          {[{ href: "/", label: "Accueil" }, ...NAV, { href: "/contact", label: "Contact" }].map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              tabIndex={menu ? 0 : -1}
              className="display border-b hairline py-3 text-5xl text-cream transition-[transform,opacity] duration-700"
              style={{ transitionDelay: menu ? `${120 + i * 50}ms` : "0ms", transform: menu ? "none" : "translateY(30px)", opacity: menu ? 1 : 0 }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="container-x mt-8 flex gap-3">
          <button onClick={() => { setMenu(false); openPicker(); }} className="btn btn-line flex-1" tabIndex={menu ? 0 : -1}>
            <Icon name="pin" /> Mon restaurant
          </button>
        </div>
      </div>
    </>
  );
}
