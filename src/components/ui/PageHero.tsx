import Image from "next/image";
import Link from "next/link";

/** En-tête des pages intérieures : grand titre, fil d'Ariane, visuel détouré optionnel. */
export function PageHero({ kicker, title, accent, lead, image, crumbs = [], children }: {
  kicker: string; title: string; accent?: string; lead?: string; image?: string; crumbs?: [string, string][]; children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b hairline pb-14 pt-32 md:pb-20 md:pt-40">
      <div className="heat absolute -right-40 -top-40 h-[700px] w-[700px] opacity-60" />
      <div className="container-x relative grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <nav aria-label="Fil d'Ariane" className="mb-6 flex flex-wrap gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-cream">Accueil</Link>
            {crumbs.map(([href, label]) => (
              <span key={href} className="flex gap-2"><span aria-hidden="true">/</span><Link href={href} className="hover:text-cream">{label}</Link></span>
            ))}
          </nav>
          <p className="eyebrow mb-4" style={{ animation: "rise .9s var(--ease-out-expo) both" }}>{kicker}</p>
          <h1 className="display text-[clamp(3.2rem,8.5vw,7.5rem)]" style={{ animation: "rise 1.1s var(--ease-out-expo) .1s both" }}>
            {title} {accent && <span className="serif-it block text-gold">{accent}</span>}
          </h1>
          {lead && <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg" style={{ animation: "rise 1s var(--ease-out-expo) .25s both" }}>{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3" style={{ animation: "rise 1s var(--ease-out-expo) .35s both" }}>{children}</div>}
        </div>
        {image && (
          <div className="relative mx-auto aspect-square w-[70%] md:w-full" style={{ animation: "rise 1.2s var(--ease-out-expo) .2s both" }}>
            <Image src={image} alt="" fill priority sizes="(min-width:768px) 40vw, 70vw" className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,.7)] [animation:spin_80s_linear_infinite]" />
          </div>
        )}
      </div>
    </section>
  );
}
