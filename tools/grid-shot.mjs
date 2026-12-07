import { chromium } from "playwright";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3100/carte/pizzas", { waitUntil: "networkidle" });
await p.evaluate(() => window.scrollTo(0, 880)); await p.waitForTimeout(1500);
await p.evaluate(async () => { for (let y = 880; y < 2600; y += 300) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); } window.scrollTo(0, 880); });
await p.waitForTimeout(1500);
await p.screenshot({ path: "/mnt/project-files/dreams-pizza-site/captures/carte-pizzas-grille.png" });
await b.close();
