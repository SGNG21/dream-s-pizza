import type { Metadata } from "next";
import { Suspense } from "react";
import { Funnel } from "./Funnel";

export const metadata: Metadata = { title: "Commander" };

export default function CommanderPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Funnel />
    </Suspense>
  );
}
