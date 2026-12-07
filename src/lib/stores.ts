/**
 * Points de vente Dream's Pizza.
 *
 * `verified` indique si l'information a été vérifiée publiquement (voir docs/benchmark.md).
 * Toute donnée non vérifiée est affichée avec le badge « Démo » dans l'interface.
 * `ordering` décrit le moteur de commande branché pour ce restaurant (voir src/ordering).
 */
import type { OrderingConfig } from "@/ordering/types";

export type OpeningSlot = { days: string; hours: string };

export type Store = {
  slug: string;
  city: string;
  postcode: string;
  department: string;
  address: string;
  phone?: string;
  verified: boolean;
  hours: OpeningSlot[];
  closesTonight: string;
  takeawayMinutes: number;
  deliveryMinutes: number;
  deliveryFee: number;
  deliveryMin: number;
  deliveryZones: string[];
  coords: { x: number; y: number }; // position sur la carte stylisée (0-100)
  ordering: OrderingConfig;
};

const DISHOP_PLACEHOLDER = "https://dreamspizza.dishop.co/";

export const STORES: Store[] = [
  {
    slug: "joigny",
    city: "Joigny",
    postcode: "89300",
    department: "Yonne",
    address: "1 avenue Roger Varrey",
    phone: "03 86 91 84 59",
    verified: true,
    hours: [
      { days: "Lun – Jeu", hours: "11h–14h30 · 18h–22h30" },
      { days: "Vendredi", hours: "18h–23h" },
      { days: "Sam – Dim", hours: "11h–14h30 · 18h–23h" },
    ],
    closesTonight: "22h30",
    takeawayMinutes: 15,
    deliveryMinutes: 35,
    deliveryFee: 2.5,
    deliveryMin: 15,
    deliveryZones: ["Joigny", "Saint-Aubin-sur-Yonne", "Champlay", "Paroy-sur-Tholon"],
    coords: { x: 62, y: 74 },
    ordering: { provider: "mock", storeRef: "joigny", url: DISHOP_PLACEHOLDER },
  },
  {
    slug: "migennes",
    city: "Migennes",
    postcode: "89400",
    department: "Yonne",
    address: "21 avenue Roger Salengro",
    verified: true,
    hours: [{ days: "7j/7", hours: "11h–14h · 18h–22h30" }],
    closesTonight: "22h30",
    takeawayMinutes: 15,
    deliveryMinutes: 35,
    deliveryFee: 2.5,
    deliveryMin: 15,
    deliveryZones: ["Migennes", "Laroche-Saint-Cydroine", "Charmoy", "Épineau-les-Voves"],
    coords: { x: 72, y: 82 },
    ordering: { provider: "mock", storeRef: "migennes", url: DISHOP_PLACEHOLDER },
  },
  {
    slug: "bray-sur-seine",
    city: "Bray-sur-Seine",
    postcode: "77480",
    department: "Seine-et-Marne",
    address: "Adresse à confirmer",
    verified: false,
    hours: [{ days: "7j/7", hours: "11h–14h · 18h–22h30" }],
    closesTonight: "22h30",
    takeawayMinutes: 15,
    deliveryMinutes: 30,
    deliveryFee: 2.5,
    deliveryMin: 15,
    deliveryZones: ["Bray-sur-Seine", "Mouy-sur-Seine", "Jaulnes"],
    coords: { x: 58, y: 46 },
    ordering: { provider: "mock", storeRef: "bray", url: DISHOP_PLACEHOLDER },
  },
  {
    slug: "guignes",
    city: "Guignes",
    postcode: "77390",
    department: "Seine-et-Marne",
    address: "Adresse à confirmer",
    verified: false,
    hours: [{ days: "7j/7", hours: "11h–14h · 18h–22h30" }],
    closesTonight: "22h30",
    takeawayMinutes: 15,
    deliveryMinutes: 30,
    deliveryFee: 2.5,
    deliveryMin: 15,
    deliveryZones: ["Guignes", "Yèbles", "Verneuil-l'Étang"],
    coords: { x: 40, y: 28 },
    ordering: { provider: "mock", storeRef: "guignes", url: DISHOP_PLACEHOLDER },
  },
  {
    slug: "dammarie-les-lys",
    city: "Dammarie-les-Lys",
    postcode: "77190",
    department: "Seine-et-Marne",
    address: "Adresse à confirmer",
    verified: false,
    hours: [{ days: "7j/7", hours: "11h–14h · 18h–23h" }],
    closesTonight: "23h",
    takeawayMinutes: 15,
    deliveryMinutes: 35,
    deliveryFee: 2.5,
    deliveryMin: 15,
    deliveryZones: ["Dammarie-les-Lys", "Melun", "Le Mée-sur-Seine", "Vosves"],
    coords: { x: 30, y: 38 },
    ordering: { provider: "mock", storeRef: "dammarie", url: DISHOP_PLACEHOLDER },
  },
];

export const getStore = (slug?: string | null) => STORES.find((s) => s.slug === slug);
