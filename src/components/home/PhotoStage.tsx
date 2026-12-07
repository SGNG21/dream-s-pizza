"use client";
/**
 * Scène photographique de l'histoire (approche B) : photographies HD détourées, animées en plusieurs plans.
 * Une pizza réelle ne se « fabrique » pas en géométrie : on enchaîne de vraies images (pâte → sauce → cuite),
 * on les fait tourner dans leur plan (rotation naturelle d'une photo vue du dessus), on les fait flotter
 * avec une ombre de contact, et la part qui se détache est une prise de vue à part entière.
 * Tout est piloté par un seul timeline GSAP scrubé sur la section parente.
 */
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const S = "/assets/story/";
const I = "/assets/ingredients/";
// part qui se détache : vidéo Wan 2.2 (image → vidéo) découpée en 41 images, lues au rythme du scroll
const PULL_FRAMES = 41;
const pullSrc = (size: "lg" | "sm", i: number) => `/assets/video/pull/${size}/${String(i + 1).padStart(2, "0")}.webp`;

// ingrédients extraits de la photo de la pizza elle-même : mêmes lumières, même rendu
// [fichier, x %, y % (par rapport au centre de la pizza), taille en % de la pizza, flou px (profondeur), rotation]
const INGS: [string, number, number, number, number, number][] = [
  ["ing-basil", -62, -38, 15, 0, -20],
  ["ing-pepperoni", 58, -52, 17, 0, 18],
  ["ing-basil2", 66, 30, 13, 0, 40],
  ["ing-pepperoni2", -70, 44, 19, 2, -12],
  ["ing-basil3", 8, -74, 9, 1.5, 70],
  ["ing-pepperoni3", 30, 70, 12, 1, 30],
];

export function PhotoStage({ trigger }: { trigger: React.RefObject<HTMLElement | null> }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frames = useRef<HTMLImageElement[]>([]);
  const current = useRef(0);

  const draw = (i: number) => {
    current.current = i;
    const c = canvas.current;
    const img = frames.current[i];
    if (!c || !img?.complete || !img.naturalWidth) return;
    const w = c.clientWidth, h = c.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const s = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight);
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(img, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
  };

  // préchargement différé des images de la vidéo, pour ne pas peser sur le premier affichage
  useEffect(() => {
    const size = window.matchMedia("(max-width: 767px)").matches ? "sm" : "lg";
    const t = window.setTimeout(() => {
      frames.current = Array.from({ length: PULL_FRAMES }, (_, i) => {
        const im = new Image();
        im.decoding = "async";
        im.src = pullSrc(size, i);
        if (i === 0) im.onload = () => draw(current.current);
        return im;
      });
    }, 1200);
    const onResize = () => draw(current.current);
    window.addEventListener("resize", onResize);
    return () => { window.clearTimeout(t); window.removeEventListener("resize", onResize); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 768px)", mob: "(max-width: 767px)" }, (ctx) => {
        const desk = ctx.conditions?.desk;
        // positions par scène (desktop : en face du texte ; mobile : en haut, centré)
        const R = desk ? "24vw" : "0vw";
        const L = desk ? "-22vw" : "0vw";
        const Y = desk ? "0vh" : "-17vh";
        const sc = desk ? 1 : 0.78;

        gsap.set("[data-pz]", { x: R, y: Y, scale: sc });
        const proxy = { f: 0 };
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: trigger.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
        });
        // rotation lente et continue dans le plan, sur toute l'histoire
        tl.to("[data-spin]", { rotate: 140, ease: "none", duration: 6 }, 0);

        // 1 → 2 : retour aux ingrédients bruts, la pizza cuite laisse place à la pâte
        tl.to("[data-pz]", { scale: sc * 0.92, duration: 0.8 }, 0.6)
          .to("[data-l='baked']", { opacity: 0, duration: 0.5 }, 0.8)
          .to("[data-l='dough']", { opacity: 1, duration: 0.5 }, 0.8)
          .to("[data-flour]", { opacity: 1, duration: 0.6 }, 0.9)
          .fromTo("[data-ing]", { opacity: 0, x: 0, y: 0, scale: 0.4 }, { opacity: 1, x: (i, el) => el.dataset.x + "%", y: (i, el) => el.dataset.y + "%", scale: 1, stagger: 0.05, duration: 0.7, ease: "power3.out" }, 0.75)
          .to("[data-ing]", { x: (i, el) => +el.dataset.x! * 1.08 + "%", y: (i, el) => +el.dataset.y! * 1.08 - 30 + "%", rotate: "+=25", duration: 0.5, ease: "none" }, 1.45)
          // 3 : assemblage, les garnitures tombent sur la pizza
          .to("[data-ing]", { x: 0, y: 0, scale: 0.5, opacity: 0, stagger: 0.04, duration: 0.5, ease: "power2.in" }, 1.95)
          .to("[data-l='cheesed']", { opacity: 1, duration: 0.45 }, 2.25)
          // 2 → 3 : la pâte passe à gauche, la sauce se pose
          .to("[data-pz]", { x: L, scale: sc, duration: 1 }, 1.6)
          .to("[data-flour]", { opacity: 0, duration: 0.4 }, 1.7)
          .to("[data-l='sauced']", { opacity: 1, duration: 0.5 }, 1.85)
          // 3 → 4 : enfournement, la lueur monte et la pizza cuit sous nos yeux
          .to("[data-pz]", { x: R, scale: sc * 0.96, duration: 1 }, 2.6)
          .to("[data-l='baked']", { opacity: 1, duration: 0.6 }, 2.95)
          .fromTo("[data-oven-bg]", { opacity: 0, scale: 1.08 }, { opacity: 0.6, scale: 1, duration: 0.6 }, 2.7)
          .to("[data-oven-bg]", { opacity: 0, duration: 0.5 }, 3.7)
          .fromTo("[data-heat]", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 2.8)
          .to("[data-heat]", { opacity: 0, duration: 0.5 }, 3.8)
          // 4 → 5 : la part qui se détache (prise de vue dédiée, en plein cadre)
          .to("[data-pz]", { opacity: 0, scale: sc * 1.15, duration: 0.6 }, 3.75)
          .fromTo("[data-pull]", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 3.8)
          .fromTo(proxy, { f: 0 }, { f: PULL_FRAMES - 1, duration: 1.05, ease: "none", onUpdate: () => draw(Math.round(proxy.f)) }, 3.8)
          .to("[data-pull]", { opacity: 0, duration: 0.4 }, 4.9)
          // 5 → 6 : pizza héroïne en trois-quarts, prête à commander
          .fromTo("[data-hero34]", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.6 }, 5.0);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* four à bois, en fond de la scène de cuisson */}
      <div data-oven-bg className="absolute inset-0 opacity-0" style={{ maskImage: "radial-gradient(ellipse 75% 70% at 50% 55%, #000 30%, transparent 85%)", WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 55%, #000 30%, transparent 85%)" }}>
        <img src={`${S}oven.webp`} alt="" loading="lazy" className="h-full w-full object-cover blur-[2px] brightness-75" />
      </div>
      {/* pizza vue du dessus, en couches */}
      <div data-pz className="absolute left-1/2 top-1/2 -ml-[min(23vw,330px)] -mt-[min(23vw,330px)] aspect-square w-[min(46vw,660px)] max-md:-ml-[45vw] max-md:-mt-[45vw] max-md:w-[90vw]">
        <div className="absolute inset-[4%] translate-y-[9%] rounded-full bg-black/80 blur-[38px]" />
        <div className="float-y absolute inset-0">
          <div data-spin className="absolute inset-0">
            <img data-l="dough" src={`${S}dough.webp`} alt="" className="absolute inset-0 h-full w-full opacity-0" />
            <img data-l="sauced" src={`${S}sauced.webp`} alt="" className="absolute inset-0 h-full w-full opacity-0" />
            <img data-l="cheesed" src={`${S}cheesed.webp`} alt="" className="absolute inset-0 h-full w-full opacity-0" />
            <img data-l="baked" src={`${S}top-pepperoni.webp`} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full" />
          </div>
          <div data-heat className="absolute -inset-[12%] rounded-full opacity-0 blur-2xl mix-blend-screen" style={{ background: "radial-gradient(circle, rgba(255,140,40,.0) 45%, rgba(255,106,19,.16) 60%, transparent 75%)" }} />
        </div>
        {INGS.map(([f, x, y, size, blur, rot]) => (
          <div key={f} data-ing data-x={Math.round((x * 100) / size)} data-y={Math.round((y * 100) / size)} className="absolute left-1/2 top-1/2 opacity-0" style={{ width: `${size}%`, marginLeft: `-${size / 2}%`, marginTop: `-${size / 2}%` }}>
            <img src={`${I}${f}.webp`} alt="" className="w-full drop-shadow-[0_18px_22px_rgba(0,0,0,.6)]" style={{ filter: blur ? `blur(${blur}px)` : undefined, transform: `rotate(${rot}deg)` }} />
          </div>
        ))}
        <div data-flour className="absolute -inset-[18%] opacity-0" style={{ background: "radial-gradient(circle at 30% 40%, rgba(255,255,255,.07), transparent 40%), radial-gradient(circle at 75% 70%, rgba(255,255,255,.05), transparent 35%)" }} />
      </div>

      {/* la part qui se détache : séquence vidéo pilotée par le scroll */}
      <div data-pull className="absolute left-[-2%] top-1/2 aspect-[832/480] w-[76%] -translate-y-1/2 opacity-0 max-md:left-[-10%] max-md:top-[12%] max-md:w-[120%] max-md:translate-y-0" style={{ maskImage: "radial-gradient(ellipse 58% 62% at 50% 50%, #000 55%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 58% 62% at 50% 50%, #000 55%, transparent 100%)" }}>
        <canvas ref={canvas} className="h-full w-full" />
      </div>

      {/* pizza héroïne trois-quarts pour l'appel à commander */}
      <div data-hero34 className="absolute right-[-6vw] top-[46%] w-[min(64vw,980px)] -translate-y-1/2 opacity-0 max-md:right-auto max-md:left-1/2 max-md:top-[30%] max-md:w-[120vw] max-md:-translate-x-1/2" style={{ maskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, #000 60%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, #000 60%, transparent 100%)" }}>
        <img src={`${S}hero-34.webp`} alt="" loading="lazy" className="float-y h-auto w-full" />
      </div>
    </div>
  );
}
