// Captures de la séquence au scroll : node tools/story-shots.mjs <url> <prefix> <w> <h>
import { chromium } from "playwright";
const [url, prefix, w = "1440", h = "900"] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
const errs = [];
page.on("pageerror", (e) => errs.push(e.message));
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
const total = await page.evaluate(() => document.querySelector("section")?.getBoundingClientRect().height ?? 0);
const vh = +h;
for (const [i, f] of [0.0, 0.2, 0.37, 0.55, 0.72, 0.92].entries()) {
  const y = Math.round((total - vh) * f);
  // défilement progressif pour que ScrollTrigger suive
  await page.evaluate(async (target) => { const s = window.scrollY; for (let k = 1; k <= 10; k++) { window.scrollTo(0, s + ((target - s) * k) / 10); await new Promise((r) => setTimeout(r, 40)); } }, y);
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${prefix}-${i + 1}.png` });
}
console.log("section height", total, errs.length ? errs : "no page errors");
await browser.close();
