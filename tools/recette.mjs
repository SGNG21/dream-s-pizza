// Recette Playwright : toutes les pages × 5 largeurs, erreurs console, débordement horizontal,
// assets en échec, parcours de commande complet. Usage : node tools/recette.mjs http://localhost:3100 docs/recette
import { chromium } from "playwright";
import fs from "node:fs";

const [base = "http://localhost:3100", outDir = "docs/recette"] = process.argv.slice(2);
fs.mkdirSync(`${outDir}/captures`, { recursive: true });

const PAGES = ["/", "/carte", "/carte/pizzas", "/carte/menus", "/offres", "/restaurants", "/restaurants/joigny", "/restaurants/guignes", "/commander", "/livraison", "/a-emporter", "/la-marque", "/contact", "/faq"];
const SIZES = [[1920, 1080], [1440, 900], [768, 1024], [390, 844], [360, 780]];

const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const report = { date: new Date().toISOString(), pages: [], flow: null };

for (const [w, h] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 800, isMobile: w < 800 });
  const page = await ctx.newPage();
  for (const path of PAGES) {
    const errors = [], failed = [];
    page.removeAllListeners("console"); page.removeAllListeners("pageerror"); page.removeAllListeners("requestfailed"); page.removeAllListeners("response");
    page.on("console", (m) => m.type() === "error" && !m.text().includes("404") && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url().replace(base, "")}`));
    const t0 = Date.now();
    await page.goto(base + path, { waitUntil: "networkidle" });
    const loadMs = Date.now() - t0;
    await page.waitForTimeout(path === "/" ? 2500 : 900);
    const m = await page.evaluate(() => {
      const nav = performance.getEntriesByType("navigation")[0];
      const lcp = performance.getEntriesByType("largest-contentful-paint").at(-1);
      return {
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        domContentLoaded: Math.round(nav?.domContentLoadedEventEnd ?? 0),
        lcp: Math.round(lcp?.startTime ?? 0),
        orderCtaVisible: [...document.querySelectorAll("a[href^='/commander'], button")].some((el) => {
          const r = el.getBoundingClientRect();
          return /Commander|€/.test(el.textContent || "") && r.top >= 0 && r.bottom <= window.innerHeight && r.width > 0;
        }),
      };
    });
    const name = `${w}${path === "/" ? "_accueil" : path.replace(/\//g, "_")}.png`;
    await page.screenshot({ path: `${outDir}/captures/${name}` });
    report.pages.push({ width: w, path, loadMs, ...m, errors, failed: [...new Set(failed)] });
    console.log(`${w} ${path} overflow=${m.overflowX} cta=${m.orderCtaVisible} errors=${errors.length} failed=${failed.length}`);
  }
  await ctx.close();
}

// Parcours de commande complet (mobile 390)
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const steps = [];
const snap = async (n) => { await page.waitForTimeout(700); await page.screenshot({ path: `${outDir}/captures/flow-${String(steps.length + 1).padStart(2, "0")}-${n}.png` }); steps.push(n); };
try {
  await page.goto(base + "/commander", { waitUntil: "networkidle" });
  await snap("restaurant");
  await page.getByRole("radio", { name: /Joigny/ }).click();
  await page.getByRole("radio", { name: /À emporter/ }).click();
  await snap("mode");
  await page.getByRole("button", { name: /Voir la carte/ }).click();
  await snap("carte");
  await page.getByRole("button", { name: /^Personnaliser La Dream's$/ }).click();
  await snap("personnalisation");
  await page.getByRole("button", { name: /^Large/ }).click();
  await page.getByRole("button", { name: /Burrata/ }).click();
  await page.getByRole("button", { name: /^Ajouter ·/ }).click();
  await page.waitForTimeout(900);
  await snap("panier-lateral");
  await page.keyboard.press("Escape");
  await page.getByRole("tab", { name: "Boissons" }).click();
  await page.getByRole("button", { name: /^Ajouter Limonade/ }).click();
  await page.waitForTimeout(900);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /Voir mon panier/ }).click();
  await snap("panier");
  await page.getByRole("button", { name: /Valider mon panier/ }).click();
  await page.getByRole("radio", { name: /Dès que possible/ }).click();
  await page.getByLabel("Prénom").fill("Camille");
  await page.getByLabel("Nom", { exact: true }).fill("Martin");
  await page.getByLabel("Téléphone").fill("06 12 34 56 78");
  await page.getByLabel("E-mail").fill("camille@example.com");
  await snap("validation");
  await page.getByRole("button", { name: /Confirmer la commande/ }).click();
  await page.getByText("au four !").waitFor({ timeout: 8000 });
  await page.waitForTimeout(6000);
  await snap("confirmation");
  report.flow = { ok: true, steps };
} catch (e) {
  await page.screenshot({ path: `${outDir}/captures/flow-erreur.png` });
  report.flow = { ok: false, steps, error: String(e).slice(0, 400) };
}
console.log("flow", JSON.stringify(report.flow));
fs.writeFileSync(`${outDir}/recette.json`, JSON.stringify(report, null, 2));
await browser.close();
