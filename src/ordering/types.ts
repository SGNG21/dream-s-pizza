/**
 * Contrat commun à tous les moteurs de commande.
 *
 * Le site ne parle JAMAIS directement à Dishop, OrdraFood ou LivePepper :
 * il appelle l'OrderingProvider, qui délègue à l'adaptateur configuré pour le restaurant.
 * Changer de prestataire = changer `provider` dans src/lib/stores.ts (aucune page à réécrire).
 * Documentation complète : docs/connecteur-commande.md
 */

export type OrderingProviderId =
  | "mock" // simulation locale (maquette)
  | "dishop" // sous-domaine Dishop (lien profond)
  | "ordrafood"
  | "livepepper"
  | "iframe" // module embarqué autorisé
  | "widget" // script JS fourni par le prestataire
  | "api"; // intégration API (nécessite un backend, hors périmètre maquette)

export type OrderMode = "livraison" | "emporter";

export type OrderingConfig = {
  provider: OrderingProviderId;
  /** Identifiant du restaurant chez le prestataire */
  storeRef: string;
  /** URL de la boutique / du module (lien, iframe) */
  url?: string;
  /** Script du widget (provider "widget") */
  widgetSrc?: string;
};

export type CartLine = {
  key: string;
  productId: string;
  name: string;
  image: string;
  unitPrice: number;
  qty: number;
  options: string[];
};

export type OrderRequest = {
  storeSlug: string;
  mode: OrderMode;
  lines: CartLine[];
  slot?: string;
  customer?: { firstname: string; lastname: string; phone: string; email: string; address?: string };
};

/** Ce que le site doit faire une fois la commande « lancée ». */
export type OrderResult =
  | { kind: "simulated"; orderNumber: string; eta: string }
  | { kind: "redirect"; url: string } // ouvrir la boutique du prestataire
  | { kind: "embed"; url: string } // afficher l'iframe autorisée
  | { kind: "widget"; src: string; storeRef: string } // charger le widget
  | { kind: "error"; message: string };

export interface OrderingAdapter {
  id: OrderingProviderId;
  label: string;
  /** Le panier est-il géré par le site (true) ou par le prestataire (false) ? */
  ownsCart: boolean;
  submit(req: OrderRequest, cfg: OrderingConfig): Promise<OrderResult>;
}
