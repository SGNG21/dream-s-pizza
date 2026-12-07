import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { OrderingProvider } from "@/ordering/OrderingProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileOrderBar } from "@/components/layout/MobileOrderBar";
import { CartDrawer } from "@/components/order/CartDrawer";
import { StorePicker } from "@/components/order/StorePicker";
import { Customizer } from "@/components/order/Customizer";
import { DemoRibbon } from "@/components/layout/DemoRibbon";

// Polices auto-hébergées (SIL Open Font License, voir docs/licences.md)
const anton = localFont({ src: "../assets/fonts/anton-latin-400-normal.woff2", variable: "--font-anton", display: "swap" });
const fraunces = localFont({
  src: [
    { path: "../assets/fonts/fraunces-latin-wght-normal.woff2", style: "normal" },
    { path: "../assets/fonts/fraunces-latin-wght-italic.woff2", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});
const manrope = localFont({ src: "../assets/fonts/manrope-latin-wght-normal.woff2", variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Dream's Pizza · In pizza we crust", template: "%s · Dream's Pizza" },
  description:
    "Pizzas généreuses, montées à la main et cuites à la minute. Commande en ligne, click & collect et livraison dans nos restaurants de l'Yonne et de Seine-et-Marne.",
  robots: { index: false, follow: false }, // maquette : ne pas indexer
};

export const viewport: Viewport = { themeColor: "#09090b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${anton.variable} ${fraunces.variable} ${manrope.variable}`}>
      <body className="grain">
        <OrderingProvider>
          <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn btn-fire">
            Aller au contenu
          </a>
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
          <MobileOrderBar />
          <CartDrawer />
          <StorePicker />
          <Customizer />
          <DemoRibbon />
        </OrderingProvider>
      </body>
    </html>
  );
}
