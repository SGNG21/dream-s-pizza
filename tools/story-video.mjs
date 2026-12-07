// Enregistre un défilement lent de l'histoire : node tools/story-video.mjs <url> <dossier> <w> <h>
import { chromium } from "playwright";
const [url, dir, w = "1440", h = "900"] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, recordVideo: { dir, size: { width: +w, height: +h } } });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
const total = await page.evaluate(() => document.querySelector("section").getBoundingClientRect().height - innerHeight);
const steps = 420;
for (let k = 0; k <= steps; k++) { await page.evaluate((y) => window.scrollTo(0, y), (total * k) / steps); await page.waitForTimeout(40); }
await page.waitForTimeout(1500);
await ctx.close(); await browser.close();
