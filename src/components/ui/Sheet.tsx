"use client";
/** Panneau modal (latéral ou centré) : focus piégé, Échap pour fermer, scroll de la page bloqué. */
import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

export function Sheet({
  open,
  onClose,
  title,
  side = "right",
  children,
  footer,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  side?: "right" | "center";
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => ref.current?.querySelector<HTMLElement>("button, a, input")?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);

  const panelPos =
    side === "right"
      ? `right-0 top-0 h-dvh w-full sm:w-[440px] ${open ? "translate-x-0" : "translate-x-full"}`
      : `left-1/2 top-1/2 max-h-[92dvh] w-[calc(100%-1.5rem)] ${wide ? "max-w-4xl" : "max-w-2xl"} -translate-x-1/2 ${open ? "-translate-y-1/2 opacity-100" : "-translate-y-[45%] opacity-0"}`;

  return (
    <div className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-night/70 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === "string" ? title : undefined}
        className={`absolute flex flex-col border hairline bg-coal shadow-2xl shadow-black transition-[transform,opacity] duration-600 ease-[var(--ease-out-expo)] ${panelPos}`}
      >
        <div className="flex items-center justify-between border-b hairline px-5 py-4">
          <h2 className="display text-3xl tracking-wide">{title}</h2>
          <button onClick={onClose} className="grid h-10 w-10 place-items-center border hairline hover:border-gold" aria-label="Fermer">
            <Icon name="close" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">{children}</div>
        {footer && <div className="border-t hairline px-5 py-4">{footer}</div>}
      </div>
    </div>
  );
}
