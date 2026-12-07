"use client";
/** Barre de commande toujours visible sur mobile : restaurant + panier + Commander. */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOrder, cartCount, cartTotal } from "@/lib/order-store";
import { getStore } from "@/lib/stores";
import { euro } from "@/lib/products";
import { Icon } from "@/components/ui/Icon";
import { useHydrated } from "@/lib/use-hydrated";

export function MobileOrderBar() {
  const hydrated = useHydrated();
  const pathname = usePathname();
  const { lines, storeSlug, openCart, openPicker } = useOrder();
  if (pathname === "/commander") return null;
  const count = hydrated ? cartCount(lines) : 0;
  const store = hydrated ? getStore(storeSlug) : undefined;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t hairline bg-night/90 p-3 backdrop-blur-xl lg:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
      <div className="flex items-center gap-2">
        <button onClick={() => openPicker()} className="flex min-h-12 min-w-0 flex-1 items-center gap-2 border hairline px-3 text-left text-xs">
          <Icon name="pin" className="h-4 w-4 shrink-0 text-gold" />
          <span className="truncate font-bold">{store ? store.city : "Mon restaurant"}</span>
        </button>
        {count > 0 ? (
          <button onClick={() => openCart()} className="btn btn-fire min-h-12 flex-[1.3]">
            <Icon name="bag" /> {count} · {euro(cartTotal(lines))}
          </button>
        ) : (
          <Link href="/commander" className="btn btn-fire min-h-12 flex-[1.3]">Commander <Icon name="arrow" /></Link>
        )}
      </div>
    </div>
  );
}
