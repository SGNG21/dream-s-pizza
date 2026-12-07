/**
 * Adaptateurs de moteurs de commande.
 * Seul `mock` est actif dans la maquette. Les autres sont prêts à être complétés
 * avec les informations du prestataire retenu (voir docs/connecteur-commande.md).
 * Aucun ne contacte une infrastructure réelle.
 */
import type { OrderingAdapter, OrderingConfig, OrderRequest } from "../types";

const utm = (url: string, req: OrderRequest) => {
  const u = new URL(url);
  u.searchParams.set("utm_source", "site-dreams");
  u.searchParams.set("utm_medium", "commande");
  u.searchParams.set("utm_campaign", req.storeSlug);
  u.searchParams.set("mode", req.mode);
  return u.toString();
};

/** Simulation locale : génère un numéro de commande et un délai. */
export const mockAdapter: OrderingAdapter = {
  id: "mock",
  label: "Simulation (maquette)",
  ownsCart: true,
  async submit(req) {
    await new Promise((r) => setTimeout(r, 1400));
    const n = Math.floor(1000 + Math.random() * 8999);
    return { kind: "simulated", orderNumber: `DP-${n}`, eta: req.mode === "livraison" ? "35 min" : "15 min" };
  },
};

/**
 * Dishop : la boutique actuelle vit sur un sous-domaine (dreamspizza.dishop.co).
 * Intégration la plus simple et la plus robuste : lien profond vers le bon restaurant,
 * le panier et le paiement restent chez Dishop.
 */
export const dishopAdapter: OrderingAdapter = {
  id: "dishop",
  label: "Dishop",
  ownsCart: false,
  async submit(req, cfg) {
    if (!cfg.url) return { kind: "error", message: "URL Dishop manquante pour ce restaurant" };
    return { kind: "redirect", url: utm(cfg.url, req) };
  },
};

/** LivePepper : boutique sur sous-domaine ; API POS en XML possible côté serveur (hors maquette). */
export const livepepperAdapter: OrderingAdapter = {
  id: "livepepper",
  label: "LivePepper",
  ownsCart: false,
  async submit(req, cfg) {
    if (!cfg.url) return { kind: "error", message: "URL LivePepper manquante" };
    return { kind: "redirect", url: utm(cfg.url, req) };
  },
};

/** OrdraFood : mode d'intégration à confirmer avec l'éditeur (lien ou iframe). */
export const ordrafoodAdapter: OrderingAdapter = {
  id: "ordrafood",
  label: "OrdraFood",
  ownsCart: false,
  async submit(req, cfg) {
    if (!cfg.url) return { kind: "error", message: "URL OrdraFood manquante" };
    return { kind: "redirect", url: utm(cfg.url, req) };
  },
};

/** Module embarqué en iframe (domaine à autoriser dans la CSP frame-src). */
export const iframeAdapter: OrderingAdapter = {
  id: "iframe",
  label: "Module embarqué",
  ownsCart: false,
  async submit(req, cfg: OrderingConfig) {
    if (!cfg.url) return { kind: "error", message: "URL du module manquante" };
    return { kind: "embed", url: utm(cfg.url, req) };
  },
};

/** Widget JS fourni par le prestataire : chargé à la demande, jamais au chargement de la page. */
export const widgetAdapter: OrderingAdapter = {
  id: "widget",
  label: "Widget prestataire",
  ownsCart: false,
  async submit(_req, cfg) {
    if (!cfg.widgetSrc) return { kind: "error", message: "Script du widget manquant" };
    return { kind: "widget", src: cfg.widgetSrc, storeRef: cfg.storeRef };
  },
};

/** Intégration API : nécessite une route serveur (clés secrètes). Volontairement non implémentée. */
export const apiAdapter: OrderingAdapter = {
  id: "api",
  label: "Intégration API",
  ownsCart: true,
  async submit() {
    return { kind: "error", message: "Intégration API non branchée dans la maquette" };
  },
};

export const ADAPTERS = {
  mock: mockAdapter,
  dishop: dishopAdapter,
  livepepper: livepepperAdapter,
  ordrafood: ordrafoodAdapter,
  iframe: iframeAdapter,
  widget: widgetAdapter,
  api: apiAdapter,
} as const;
