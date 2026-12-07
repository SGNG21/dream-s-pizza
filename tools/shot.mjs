// Capture rapide : node tools/shot.mjs <url> <out.png> <width> <height> [scrollY] [waitMs]
import { chromium } from "playwright";
const [url, out, w = "1440", h = "900", sy = "0", wait = "2500"] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
const logs = [];
page.on("console", (m) => { if (["error", "warning"].includes(m.type())) logs.push(`${m.type()}: ${m.text()}`); });
page.on("pageerror", (e) => logs.push("pageerror: " + e.message));
await page.goto(url, { waitUntil: "networkidle" });
if (+sy) { await page.evaluate((y) => window.scrollTo(0, y), +sy); }
await page.waitForTimeout(+wait);
await page.screenshot({ path: out });
console.log(logs.slice(0, 15).join("\n") || "no console errors");
await browser.close();
