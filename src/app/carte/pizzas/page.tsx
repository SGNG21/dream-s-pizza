import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PizzaFilter } from "./PizzaFilter";

export const metadata: Metadata = { title: "Nos pizzas" };

export default function PizzasPage() {
  return (
    <>
      <PageHero kicker="Pizzas" title="Signatures" accent="& classiques" image="/assets/products/pizza-top.webp" crumbs={[["/carte", "La carte"], ["/carte/pizzas", "Pizzas"]]}
        lead="Plus de 20 recettes. Changez la taille, la base, la pâte, retirez ou ajoutez ce que vous voulez." />
      <PizzaFilter />
    </>
  );
}
