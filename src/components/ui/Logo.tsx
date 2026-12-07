/**
 * Logo typographique fidèle à l'enseigne : le A de DREAM'S est une part de pizza.
 * Version vectorielle redessinée pour la maquette (à remplacer par le fichier officiel du client).
 */
export function SliceMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 66" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="slice-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc93c" />
          <stop offset="1" stopColor="#ff7a12" />
        </linearGradient>
      </defs>
      <path d="M30 2 L58 60 Q30 67 2 60 Z" fill="url(#slice-g)" />
      <path d="M4 55.5 Q30 62.5 56 55.5 L58 60 Q30 67 2 60 Z" fill="#c4560f" />
      <circle cx="30" cy="33" r="5.2" fill="#09090b" />
      <circle cx="20.5" cy="46.5" r="3.8" fill="#09090b" />
      <circle cx="39.5" cy="47.5" r="4.4" fill="#09090b" />
    </svg>
  );
}

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const h = size === "lg" ? "text-6xl" : size === "sm" ? "text-2xl" : "text-[1.9rem]";
  return (
    <span className="inline-flex flex-col leading-none select-none" aria-label="Dream's Pizza">
      <span className={`display ${h} flex items-end text-cream`} aria-hidden="true">
        DRE
        <SliceMark className="mx-[0.02em] h-[0.86em] w-auto -translate-y-[0.02em]" />
        M&rsquo;S
      </span>
      <span aria-hidden="true" className="mt-1 flex items-center gap-2 text-[0.58em] font-extrabold tracking-[0.32em] text-gold">
        <span className={size === "lg" ? "text-lg" : "text-[0.62rem]"}>PIZZA</span>
        <span className={`serif-it text-muted ${size === "lg" ? "text-base" : "text-[0.66rem]"} tracking-normal`}>in pizza we crust</span>
      </span>
    </span>
  );
}
