import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function InfoSteps({ steps }: { steps: { icon: string; t: string; d: string }[] }) {
  return (
    <div className="grid gap-px bg-line md:grid-cols-3">
      {steps.map((s, i) => (
        <Reveal key={s.t} delay={i * 0.07} className="bg-night p-8">
          <div className="flex items-center justify-between"><span className="display text-5xl text-cream/15">0{i + 1}</span><Icon name={s.icon} className="h-7 w-7 text-gold" /></div>
          <h3 className="display mt-6 text-3xl tracking-wide">{s.t}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
        </Reveal>
      ))}
    </div>
  );
}
