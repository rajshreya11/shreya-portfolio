import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("tmp", { recursive: true });
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const c = await b.newContext({
    baseURL: process.env.PORTFOLIO_URL || "http://localhost:3000",
    permissions: ["clipboard-write"],
  });
  const p = await c.newPage();
  p.setDefaultTimeout(7000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 180));
  });
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.goto("/");
  await p.waitForTimeout(2800);
  console.log("canvas", await p.locator("canvas").count());
  async function shot(name, w) {
    await sharp(await p.screenshot())
      .resize(w)
      .png()
      .toFile("tmp/" + name + ".png");
  }
  await shot("desktop", 900);
  await p.locator(".intro .p2").click();
  assert.match(await p.locator(".intro .caption").innerText(), /Java/);
  await p.locator(".intro .p2").click();
  await p.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await p.setViewportSize({ width, height: width === 390 ? 1170 : 850 });
    console.log(
      width,
      await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      0,
    );
    if (width === 390) {
      await shot("mobile", 320);
      await p.getByLabel("Menu and commands").first().click();
      await p.keyboard.press("Escape");
    }
  }
  await p.getByLabel("Toggle theme").first().click();
  await shot("light", 800);
  await p.getByLabel("Toggle theme").first().click();
  const click = (t) => p.getByText(t, { exact: true }).first().click();
  await click("Add to cart +");
  await p.getByLabel("Increase Studio").click();
  await click("Total ₹4998");
  assert.match(await p.locator(".trace").innerText(), /PUT.*quantity.*2/);
  await click("Remove");
  assert.match(await p.locator(".trace").innerText(), /DELETE/);
  await p.getByLabel("Transcript", { exact: true }).fill("Sample");
  await click("Save edit");
  await p.getByLabel("Search history").fill("Sample");
  assert.equal(await p.locator(".record").count(), 1);
  await click("Copy transcript");
  for (let i = 0; i < 5; i++) await click("Next stage →");
  assert.match(await p.locator(".explain").innerText(), /Authenticity/);
  await click("Reset");
  await p.keyboard.press("Control+k");
  await p.getByRole("dialog").waitFor();
  await p.keyboard.press("Escape");
  const result = await new AxeBuilder({ page: p })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  console.log(
    "axe",
    result.violations.map((v) => [v.id, v.nodes[0].target, v.nodes.length]),
  );
  for (const url of [
    "/recruiter",
    "/projects/shoppingkart",
    "/projects/speech-to-text",
    "/projects/plate-detection",
    "/Shreya_Raj_Resume.pdf",
    "/robots.txt",
    "/sitemap.xml",
  ])
    assert.equal((await c.request.get(url)).status(), 200);
  assert.deepEqual(errors, []);
  assert.equal(result.violations.length, 0);
  console.log("functional tests passed");
} finally {
  await b.close();
}
