import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/home/Sections";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "La marque" };

const STEPS = [
  { n: "48h", t: "La pâte", d: "Farine de blé, eau, sel, levure, et du temps. 48 heures de maturation pour une pâte légère, alvéolée, digeste." },
  { n: "100%", t: "Les sauces", d: "Tomate mijotée, crème, barbecue fumé, tikka : préparées dans nos cuisines." },
  { n: "20+", t: "Les recettes", d: "Des classiques aux signatures, et la vôtre : chaque pizza se personnalise." },
  { n: "15'", t: "Le four", d: "Cuite à la commande, servie dans la foulée. Jamais réchauffée." },
];

export default function MarquePage() {
  return (
    <>
      <PageHero kicker="La marque" title="On ne fait pas des pizzas." accent="On fait des envies." crumbs={[["/la-marque", "La marque"]]}
        lead="Dream's Pizza est née d'une idée simple : la pizza du quotidien mérite le même soin qu'une pizza de chef. Généreuse, rapide, à deux pas de chez vous." />
      <section className="container-x grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative aspect-[16/10] overflow-hidden bg-ash">
          <Image src="/assets/img/reel-interieur.webp" alt="La salle du restaurant de Joigny, mur jaune et néon" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          <span className="absolute bottom-3 left-3 bg-night/80 px-2 py-1 text-[0.65rem] text-muted">Photo réelle · Joigny</span>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="serif-it text-3xl leading-snug text-cream md:text-4xl">« Artisanal dans l&rsquo;assiette, moderne dans la commande. »</p>
          <p className="mt-6 text-base leading-relaxed text-muted">
            Chaque restaurant garde son esprit de quartier, avec l&rsquo;organisation d&rsquo;une enseigne : une équipe qui connaît ses habitués,
            des recettes qui ne changent pas d&rsquo;un four à l&rsquo;autre, et une commande en ligne qui part directement en cuisine.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-px bg-line">
            {["Goût", "Générosité", "Rapidité", "Proximité"].map((v) => <li key={v} className="display bg-night p-5 text-3xl">{v}</li>)}
          </ul>
        </Reveal>
      </section>
      <Marquee tone="dark" items={["Pâte maturée 48h", "Sauces maison", "Garnie jusqu'au bord", "Cuite à la minute"]} />
      <section className="container-x py-24">
        <div className="grid gap-px bg-line md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06} className="bg-night p-8">
              <span className="display text-7xl text-gold">{s.n}</span>
              <h2 className="display mt-6 text-3xl">{s.t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted"><span className="tag-demo mr-2">À valider</span>Process et chiffres à confirmer avec Dream&rsquo;s Pizza avant mise en ligne.</p>
        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/commander" className="btn btn-fire">Goûter la différence <Icon name="arrow" /></Link>
          <Link href="/restaurants" className="btn btn-line">Nos restaurants</Link>
        </div>
      </section>
    </>
  );
}
