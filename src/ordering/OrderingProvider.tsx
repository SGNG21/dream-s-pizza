"use client";
/**
 * OrderingProvider : point d'entrée unique entre le site et le moteur de commande.
 *
 * Les composants appellent `useOrdering().submit(...)` sans savoir quel prestataire est branché.
 * L'adaptateur est choisi à partir de la configuration du restaurant (src/lib/stores.ts).
 * Pour forcer un prestataire sur tout le site : NEXT_PUBLIC_ORDERING_PROVIDER=dishop
 */
import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { ADAPTERS } from "./adapters";
import type { OrderingAdapter, OrderRequest, OrderResult, OrderingProviderId } from "./types";
import { getStore } from "@/lib/stores";

type Ctx = {
  adapterFor: (storeSlug?: string | null) => OrderingAdapter;
  submit: (req: OrderRequest) => Promise<OrderResult>;
};

const OrderingContext = createContext<Ctx | null>(null);

const FORCED = process.env.NEXT_PUBLIC_ORDERING_PROVIDER as OrderingProviderId | undefined;

export function OrderingProvider({ children }: { children: ReactNode }) {
  const adapterFor = useCallback((storeSlug?: string | null) => {
    const cfg = getStore(storeSlug)?.ordering;
    const id = FORCED ?? cfg?.provider ?? "mock";
    return ADAPTERS[id] ?? ADAPTERS.mock;
  }, []);

  const submit = useCallback(
    async (req: OrderRequest): Promise<OrderResult> => {
      const store = getStore(req.storeSlug);
      if (!store) return { kind: "error", message: "Restaurant inconnu" };
      const adapter = adapterFor(req.storeSlug);
      const result = await adapter.submit(req, store.ordering);
      if (result.kind === "redirect") window.open(result.url, "_blank", "noopener");
      return result;
    },
    [adapterFor]
  );

  const value = useMemo(() => ({ adapterFor, submit }), [adapterFor, submit]);
  return <OrderingContext.Provider value={value}>{children}</OrderingContext.Provider>;
}

export function useOrdering() {
  const ctx = useContext(OrderingContext);
  if (!ctx) throw new Error("useOrdering doit être utilisé sous <OrderingProvider>");
  return ctx;
}
