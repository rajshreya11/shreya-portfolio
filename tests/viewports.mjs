import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";
const dir = "tmp/" + (process.argv[2] || "audit") + "/";
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await b.newPage({
  baseURL:
    process.env.PORTFOLIO_URL ||
    "http://127.0.0.1:" + (process.argv[3] || 3000),
  reducedMotion: "reduce",
});
const issues = [],
  inventory = {};
p.on("pageerror", (e) => issues.push(e.message));
p.on("console", (m) => {
  if (["error", "warning"].includes(m.type()))
    issues.push(m.text().slice(0, 100));
});
async function capture(name, w = 520, fullPage = false) {
  const data = await p.screenshot({
    fullPage,
    type: "jpeg",
    quality: 90,
    path: dir + name + "-full.jpg",
  });
  await sharp(data)
    .resize(w)
    .jpeg({ quality: 88 })
    .toFile(dir + name + ".jpg");
}
const sizes = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1366, 768],
  [1440, 900],
  [1536, 864],
  [1920, 1080],
  [2560, 1440],
  [844, 390],
  [568, 320],
  [932, 430],
  [667, 375],
];
for (const route of [
  "/",
  "/recruiter",
  "/projects/shoppingkart",
  "/projects/speech-to-text",
  "/projects/plate-detection",
  "/missing",
]) {
  const name = route.split("/").pop() || "home";
  const r = await p.goto(route);
  console.log(name, r.status());
  await p.evaluate(() => document.fonts.ready);
  inventory[route] = await p
    .locator("a,button,summary,input,textarea")
    .evaluateAll((els) =>
      els.map((el) => [
        el.ariaLabel || el.innerText,
        el.getAttribute("href") || el.tagName,
      ]),
    );
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height });
    const overflow = await p.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    if (overflow)
      throw Error(route + " overflows by " + overflow + " at " + width);
    if (
      route === "/" &&
      [320, 390, 768, 1024, 1366, 1440, 2560].includes(width)
    )
      await capture("w" + width, width < 500 ? 270 : 520);
    if (width === 390 || width === 1440)
      await capture(name + width, width === 390 ? 130 : 285, true);
  }
  await p.setViewportSize({ width: 1280, height: 800 });
  if (route === "/") {
    for (const id of [
      "about",
      "experience",
      "work",
      "skills",
      "foundation",
      "contact",
    ]) {
      await p.locator("#" + id).evaluate((el) => el.scrollIntoView());
      await capture(id);
    }
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.keyboard.press("Control+k");
    await capture("palette");
    await p.keyboard.press("Escape");
  }
  await p.getByLabel("Toggle theme").first().click();
  await p.waitForTimeout(250);
  await capture(name + "Light", 320, true);
  await p.getByLabel("Toggle theme").first().click();
}
await p.goto("/");
await p.emulateMedia({ reducedMotion: "no-preference" });
await p.waitForTimeout(2500);
await capture("hero", 800);
for (const y of [280, 1300, 700, 0]) {
  await p.mouse.move(870 + y / 10, 400);
  await p.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), y);
  await p.waitForTimeout(390);
  await capture("scroll" + y);
}
await p.getByLabel("Toggle theme").first().click();
await p.waitForTimeout(600);
await capture("liveLight");
fs.writeFileSync(dir + "controls.json", JSON.stringify(inventory, null, 2));
console.log("issues", issues.slice(0, 10));
await b.close();
