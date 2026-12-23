// 넓은 화면(1440)과 휴대폰(390)에서 모든 페이지를 찍고, 옆으로 넘치는 곳을 찾는다.
// 사용법: npm run build && npm start 를 켠 뒤 다른 창에서 npm run shots
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const pages = { home: "/", ieum: "/work/ieum", lego: "/work/lego", missing: "/none" };
mkdirSync("screenshots", { recursive: true });

const browser = await chromium.launch();
for (const width of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 } });
  for (const [name, path] of Object.entries(pages)) {
    const res = await page.goto(base + path, { waitUntil: "networkidle" });
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    console.log(width, path, res.status(), wide ? "옆으로 넘침" : "정상");
    await page.screenshot({ path: `screenshots/${name}-${width}.png`, fullPage: true });
  }
}
await browser.close();
