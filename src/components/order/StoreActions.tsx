"use client";
import Link from "next/link";
import { useOrder } from "@/lib/order-store";
import { Icon } from "@/components/ui/Icon";

/** Boutons « Commander ici » d'une fiche restaurant : mémorise le restaurant et le mode. */
export function StoreActions({ slug }: { slug: string }) {
  const { setStore, setMode } = useOrder();
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="/commander?etape=carte" onClick={() => { setStore(slug); setMode("emporter"); }} className="btn btn-fire"><Icon name="store" /> À emporter</Link>
      <Link href="/commander?etape=carte" onClick={() => { setStore(slug); setMode("livraison"); }} className="btn btn-line"><Icon name="scooter" /> En livraison</Link>
    </div>
  );
}
