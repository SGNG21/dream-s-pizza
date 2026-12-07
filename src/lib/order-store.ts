"use client";
/**
 * État client de la commande : restaurant choisi, mode, panier, panneaux ouverts.
 * Persisté en localStorage pour que le choix du restaurant suive le visiteur de page en page.
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, OrderMode } from "@/ordering/types";

type UI = {
  cartOpen: boolean;
  pickerOpen: boolean;
  customizing: string | null; // id produit en cours de personnalisation
};

type OrderState = UI & {
  storeSlug: string | null;
  mode: OrderMode | null;
  lines: CartLine[];
  lastAdded: number;
  setStore: (slug: string) => void;
  setMode: (m: OrderMode) => void;
  add: (line: Omit<CartLine, "key" | "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  openCart: (v?: boolean) => void;
  openPicker: (v?: boolean) => void;
  customize: (id: string | null) => void;
};

export const useOrder = create<OrderState>()(
  persist(
    (set) => ({
      storeSlug: null,
      mode: null,
      lines: [],
      lastAdded: 0,
      cartOpen: false,
      pickerOpen: false,
      customizing: null,
      setStore: (slug) => set({ storeSlug: slug }),
      setMode: (mode) => set({ mode }),
      add: (line, qty = 1) =>
        set((s) => {
          const key = `${line.productId}|${line.options.join(",")}`;
          const found = s.lines.find((l) => l.key === key);
          const lines = found
            ? s.lines.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
            : [...s.lines, { ...line, key, qty }];
          return { lines, lastAdded: Date.now() };
        }),
      setQty: (key, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty } : l)),
        })),
      clear: () => set({ lines: [] }),
      openCart: (v = true) => set({ cartOpen: v, pickerOpen: false }),
      openPicker: (v = true) => set({ pickerOpen: v, cartOpen: false }),
      customize: (id) => set({ customizing: id }),
    }),
    {
      name: "dreams-order",
      partialize: (s) => ({ storeSlug: s.storeSlug, mode: s.mode, lines: s.lines }),
    }
  )
);

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);
export const cartTotal = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty * l.unitPrice, 0);
