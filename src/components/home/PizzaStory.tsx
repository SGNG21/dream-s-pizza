"use client";
/**
 * Séquence d'ouverture de l'accueil : hero + storytelling en 6 scènes piloté par GSAP ScrollTrigger.
 * La scène 3D reste fixe (sticky) pendant que les textes défilent.
 * Commander reste accessible à tout moment (header, barre mobile, bouton « Passer l'histoire »).
 * Repli : sans WebGL ou avec prefers-reduced-motion, image fixe et textes empilés.
 */
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Icon } from "@/components/ui/Icon";
import { useOrder } from "@/lib/order-store";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PizzaScene = dynamic(() => import("@/components/three/PizzaScene"), { ssr: false });

const INGREDIENTS = ["basil", "tomato", "pepperoni", "mozza", "mushroom", "olive", "chili", "onion"].map((n) => `/assets/ingredients/ing-${n}.webp`);

const SCENES = [
  { k: "01", t: ["La pizza", "qui fait rêver."], p: "Notre signature : pâte maturée 48 heures, sauce tomate mijotée, mozzarella fondante, pepperoni croustillant. Montée à la main, devant vous." },
  { k: "02", t: ["Rien que", "du vrai."], p: "Tomates mûries au soleil, basilic frais, mozzarella fior di latte, charcuteries sélectionnées. Chaque ingrédient a sa raison d'être." },
  { k: "03", t: ["Généreuse", "jusqu'au bord."], p: "On garnit jusqu'à la croûte, sans compter. Plus de 20 recettes, et la vôtre si vous la personnalisez." },
  { k: "04", t: ["Saisie", "à feu vif."], p: "Quelques minutes dans un four brûlant : la croûte gonfle, se tache de brun, le fromage bouillonne. Jamais réchauffée, toujours cuite à la commande." },
  { k: "05", t: ["Le moment", "de vérité."], p: "Une part qui se détache, la mozzarella qui file, la vapeur qui monte. C'est pour cet instant qu'on se lève le matin." },
  { k: "06", t: ["À vous", "de jouer."], p: "Livrée chaude ou prête en 15 minutes au comptoir. Choisissez votre restaurant, on allume le four." },
];

function canUseWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function PizzaStory() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [mode, setMode] = useState<"pending" | "3d" | "static">("pending");
  const [mobile, setMobile] = useState(false);
  const openPicker = useOrder((s) => s.openPicker);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMobile(window.matchMedia("(max-width: 767px)").matches);
    setMode(!reduced && canUseWebGL() ? "3d" : "static");
  }, []);

  useGSAP(
    () => {
      if (mode !== "3d") return;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          root.current?.style.setProperty("--p", String(self.progress));
        },
      });
      // chaque bloc de texte entre puis sort avec la scène qui lui correspond
      gsap.utils.toArray<HTMLElement>("[data-scene]:not([data-scene='1'])").forEach((el, i) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 20%", scrub: 0.6 },
        });
        tl.fromTo(el.querySelectorAll("[data-line]"), { yPercent: 110 }, { yPercent: 0, stagger: 0.08, ease: "power3.out", duration: 0.4 })
          .fromTo(el.querySelectorAll("[data-fade]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, "<0.1")
          .to(el, { opacity: i === SCENES.length - 2 ? 1 : 0, y: i === SCENES.length - 2 ? 0 : -60, duration: 0.3 }, "+=0.5");
      });
      // fond « four » : la lueur monte à la scène 4
      gsap.to("[data-oven]", {
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: "[data-scene='4']", start: "top 90%", end: "bottom 40%", scrub: true },
      });
      gsap.to("[data-oven]", {
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: "[data-scene='5']", start: "top 70%", end: "top 20%", scrub: true },
      });
    },
    { scope: root, dependencies: [mode] }
  );

  const skip = () => document.getElementById("apres-histoire")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section ref={root} aria-label="L'histoire de notre pizza signature" className="relative">
      {/* Scène fixe */}
      <div className="sticky top-0 h-dvh overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_45%,#2a1a10_0%,#120c09_45%,#09090b_75%)]" />
        <div data-oven className="absolute inset-0 opacity-0" style={{ background: "radial-gradient(ellipse at 50% 85%, rgba(255,106,19,.55), rgba(216,50,31,.25) 35%, transparent 70%)" }} />
        <div aria-hidden="true" className="display pointer-events-none absolute -bottom-[0.12em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[30vw] leading-none text-cream/[0.035]">
          DREAM&rsquo;S
        </div>
        {mode === "3d" && <PizzaScene progress={progress} mobile={mobile} ingredients={INGREDIENTS} />}
        {mode === "static" && (
          <div className="absolute right-[-10%] top-1/2 aspect-square w-[min(95vw,760px)] -translate-y-1/2 md:right-[-4%]">
            <div className="heat absolute inset-0 scale-125" />
            <Image src="/assets/products/pizza-top.webp" alt="" fill priority sizes="760px" className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,.8)]" />
          </div>
        )}
        {/* indicateur de progression des scènes */}
        <div className="absolute bottom-8 right-[clamp(1.1rem,4vw,3rem)] z-10 hidden items-center gap-3 md:flex" aria-hidden="true">
          <span className="text-xs font-bold tabular-nums text-muted">01</span>
          <span className="relative h-px w-32 bg-line"><span className="absolute inset-y-0 left-0 bg-gold" style={{ width: "calc(var(--p,0) * 100%)" }} /></span>
          <span className="text-xs font-bold tabular-nums text-muted">06</span>
        </div>
        <button onClick={skip} className="absolute bottom-24 right-4 z-10 text-xs font-bold text-muted underline-offset-4 hover:text-cream hover:underline md:bottom-16 md:right-auto md:left-[clamp(1.1rem,4vw,3rem)]">
          Passer l&rsquo;histoire ↓
        </button>
      </div>

      {/* Textes qui défilent par-dessus la scène */}
      <div className="relative z-10 -mt-[100dvh]">
        {/* Scène 1 = hero */}
        <div data-scene="1" className="container-x flex min-h-dvh flex-col justify-end bg-gradient-to-t from-night via-night/70 to-transparent pb-28 pt-[45dvh] md:justify-center md:bg-none md:pb-0 md:pt-28">
          <p className="eyebrow mb-5 flex items-center gap-2" style={{ animation: "rise .9s var(--ease-out-expo) .2s both" }}>
            <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_12px] shadow-ember" /> Fours allumés · 5 restaurants
          </p>
          <h1 className="display max-w-[11ch] text-[clamp(3.6rem,10.5vw,10rem)]">
            <span className="block overflow-hidden"><span className="block" style={{ animation: "rise 1.1s var(--ease-out-expo) .3s both" }}>In pizza</span></span>
            <span className="block overflow-hidden"><span className="block text-gold" style={{ animation: "rise 1.1s var(--ease-out-expo) .42s both" }}>we crust<span className="text-ember">.</span></span></span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-cream/80 md:text-lg" style={{ animation: "rise 1s var(--ease-out-expo) .6s both" }}>
            Pâte fraîche, feu vif, garnitures qui débordent. Commandez en 30 secondes,
            <span className="serif-it text-gold"> récupérez-la en 15 minutes</span> ou recevez-la brûlante chez vous.
          </p>
          <div className="mt-8 flex flex-wrap gap-3" style={{ animation: "rise 1s var(--ease-out-expo) .75s both" }}>
            <Link href="/commander" className="btn btn-fire min-h-14 px-7 text-base">Commander maintenant <Icon name="arrow" /></Link>
            <button onClick={() => openPicker()} className="btn btn-line min-h-14 px-6 text-base"><Icon name="pin" /> Choisir mon restaurant</button>
          </div>
          <dl className="mt-10 hidden max-w-md grid-cols-3 gap-6 border-t hairline pt-6 md:grid" style={{ animation: "rise 1s var(--ease-out-expo) .9s both" }}>
            {[["48h", "de maturation"], ["15 min", "en click & collect"], ["20+", "recettes"]].map(([a, b]) => (
              <div key={b}><dt className="display text-3xl text-cream">{a}</dt><dd className="text-xs text-muted">{b}</dd></div>
            ))}
          </dl>
        </div>

        {SCENES.slice(1).map((s, i) => {
          const n = i + 2;
          const right = n % 2 === 1;
          return (
            <div key={s.k} data-scene={n} className={`container-x flex min-h-[130dvh] items-end pb-40 md:items-center md:pb-0 ${right ? "md:justify-end" : ""}`}>
              <div className="max-w-lg [text-shadow:0_2px_30px_rgba(0,0,0,.6)]">
                <p data-fade className="eyebrow mb-4">{s.k} / 06</p>
                <h2 className="display text-[clamp(3rem,7.5vw,6.8rem)]">
                  {s.t.map((l, j) => (
                    <span key={j} className="block overflow-hidden">
                      <span data-line className={`block ${j === 1 ? "serif-it text-gold" : ""}`}>{l}</span>
                    </span>
                  ))}
                </h2>
                <p data-fade className="mt-5 max-w-md text-base leading-relaxed text-cream/80 md:text-lg">{s.p}</p>
                {n === 6 && (
                  <div data-fade className="mt-8 flex flex-wrap gap-3">
                    <Link href="/commander" className="btn btn-fire min-h-14 px-7 text-base">Je commande <Icon name="arrow" /></Link>
                    <Link href="/carte" className="btn btn-line min-h-14 px-6 text-base">Voir la carte</Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div id="apres-histoire" />
    </section>
  );
}
