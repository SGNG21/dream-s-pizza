"use client";
import { useState } from "react";
import { STORES } from "@/lib/stores";
import { Icon } from "@/components/ui/Icon";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="grid place-items-center border hairline p-10 text-center" role="status">
        <Icon name="check" className="h-10 w-10 text-gold" />
        <p className="display mt-4 text-4xl">Message envoyé</p>
        <p className="mt-2 text-sm text-muted">Simulation : rien n&rsquo;a été transmis.</p>
      </div>
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 border hairline p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field">Nom<input required name="name" autoComplete="name" /></label>
        <label className="field">E-mail<input required type="email" name="email" autoComplete="email" /></label>
      </div>
      <label className="field">Restaurant
        <select name="store" className="bg-coal">{STORES.map((s) => <option key={s.slug}>{s.city}</option>)}<option>Question générale</option></select>
      </label>
      <label className="field">Message<textarea required name="message" rows={5} /></label>
      <button className="btn btn-fire justify-self-start">Envoyer <Icon name="arrow" /></button>
      <p className="text-xs text-muted">Formulaire de démonstration : aucune donnée n&rsquo;est envoyée.</p>
    </form>
  );
}
