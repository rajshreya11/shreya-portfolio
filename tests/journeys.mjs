import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const baseURL = process.env.PORTFOLIO_URL || "http://127.0.0.1:3000";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--disable-webgl"],
});
fs.mkdirSync("tmp", { recursive: true });
const routes = [
  "/",
  "/projects/shoppingkart",
  "/projects/speech-to-text",
  "/projects/plate-detection",
  "/recruiter",
  "/missing",
];
const issues = [];
try {
  const c = await b.newContext({
    baseURL,
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
    viewport: { width: 1280, height: 800 },
  });
  const p = await c.newPage();
  p.setDefaultTimeout(5500);
  p.on("pageerror", (e) => issues.push(e.message));
  const click = (t) => p.getByText(t, { exact: true }).first().click();
  await p.goto("/");
  await p.waitForFunction(
    () => document.documentElement.style.getPropertyValue("--progress") !== "",
  );
  await p.keyboard.press("Tab");
  assert.equal(
    await p.evaluate(() => document.activeElement.className),
    "skip",
  );
  await p.keyboard.press("Enter");
  assert.equal(await p.evaluate(() => document.activeElement.id), "main");
  await p.keyboard.press("Control+k");
  await p.getByRole("dialog").waitFor();
  await p.keyboard.press("Escape");
  await p.locator('nav a[href="/#experience"]').click();
  await p.locator("#experience summary").click();
  await p.locator("#work a.btn").first().click();
  await p.waitForURL("**/projects/shoppingkart");
  await p.locator(".grid button").last().click();
  await click("Add to cart +");
  await click("← Browse products");
  await p.locator(".grid button").nth(1).click();
  await click("Add to cart +");
  await p.getByText("Total ₹4598").waitFor();
  await p.getByLabel("Decrease Type").click();
  await p.getByText("Total ₹999").waitFor();
  await click("Remove");
  await p.getByText("Your cart is empty.").waitFor();
  for (const i of [1, 2, 3]) {
    assert.equal(new URL(p.url()).pathname, routes[i]);
    const stages = p.locator(".stages button");
    for (const stage of await stages.all()) {
      await stage.click();
      assert.equal(await stage.getAttribute("aria-pressed"), "true");
    }
    await click("Restart");
    if (i === 2) {
      await p.locator(".record").last().click();
      const original = await p.locator("textarea").inputValue();
      await p.locator("textarea").fill("discard me");
      await click("Discard");
      assert.equal(await p.locator("textarea").inputValue(), original);
      await click("Copy transcript");
      assert.equal(
        await p.evaluate(() => navigator.clipboard.readText()),
        original,
      );
      await p.getByLabel("Search history").fill("xyz123");
      await p.getByText(/No results/).waitFor();
      assert.equal(await p.locator('a[href*="SpeechToText"]').count(), 1);
    }
    if (i === 3) {
      await click("Next stage →");
      await click("← Previous");
      assert.equal(await p.locator(".vision + p").count(), 1);
    }
    await p.locator('a.btn[href^="/projects"]').click();
  }
  await p.waitForURL("**/projects/shoppingkart");
  await p.goBack();
  await p.waitForURL("**/projects/plate-detection");
  await p.goForward();
  await p.waitForURL("**/projects/shoppingkart");
  await p.locator(".grid").waitFor();
  await p.reload();
  await p.getByText("← Selected work").click();
  await p.waitForURL("**/#work");
  await p.locator('.strip a[href="/recruiter"]').click();
  await p.waitForURL("**/recruiter");
  const [d] = await Promise.all([
    p.waitForEvent("download"),
    p.locator("main a[download]").click(),
  ]);
  assert.deepEqual(
    fs.readFileSync(await d.path()),
    fs.readFileSync("public/Shreya_Raj_Resume.pdf"),
  );
  await p.pdf({
    path: "tmp/print.pdf",
    format: "A4",
    margin: { top: "12mm", bottom: "12mm", left: "12mm", right: "12mm" },
  });
  console.log("Keyboard, case studies, history, recruiter and download passed");
  const ratios = {};
  for (const theme of ["dark", "light"]) {
    if (theme === "light")
      await p.locator('nav [aria-label="Toggle theme"]').click();
    for (const route of routes) {
      const response = await p.goto(route);
      assert.equal(response.status(), route === "/missing" ? 404 : 200);
      await p.waitForSelector("html." + theme);
      if (route !== "/missing")
        assert.equal(
          await p.locator('meta[name="twitter:card"]').getAttribute("content"),
          "summary_large_image",
        );
      assert.equal(await p.locator("h1").count(), 1);
      if (route === "/")
        ratios[theme] = await p.evaluate(() => {
          const lum = (rgb) =>
            rgb
              .match(/\d+/g)
              .slice(0, 3)
              .reduce((s, n, i) => {
                const v = n / 255;
                return (
                  s +
                  [0.2126, 0.7152, 0.0722][i] *
                    (v < 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
                );
              }, 0);
          const bg = lum(getComputedStyle(document.body).backgroundColor);
          return Object.fromEntries(
            ["h1", ".hero p", ".special", ".pin", ".location"].map((sel) => {
              const fg = lum(
                getComputedStyle(document.querySelector(sel)).color,
              );
              return [
                sel,
                ((Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05)).toFixed(
                  2,
                ),
              ];
            }),
          );
        });
      const r = await new AxeBuilder({ page: p })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      for (const v of r.violations)
        issues.push([
          route,
          theme,
          v.id,
          v.nodes[0].target,
          v.nodes[0].failureSummary,
        ]);
    }
  }
  console.log("contrast", ratios, "issues", issues);
  const phone = await b.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    permissions: ["clipboard-read", "clipboard-write"],
  });
  await phone.goto("/");
  await phone.waitForFunction(
    () => document.documentElement.style.getPropertyValue("--progress") !== "",
  );
  await phone.locator('nav [aria-label="Menu and commands"]').tap();
  await phone.locator('dialog a[href="/#work"]').tap();
  await phone.waitForURL("**/#work");
  await phone.locator(".grid button").last().tap();
  await phone.locator('nav [aria-label="Toggle theme"]').tap();
  await phone.reload();
  await phone.waitForSelector("html.light");
  await phone.locator("#contact button").first().tap();
  assert.equal(
    await phone.evaluate(() => navigator.clipboard.readText()),
    "rajshreya2810@gmail.com",
  );
  await phone.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await phone.locator("#contact button").first().tap();
  await phone.locator(".failure").waitFor();
  await phone.locator(".intro .p1").tap();
  await phone.getByLabel("Close layer details").click();
  const [mobilePdf] = await Promise.all([
    phone.waitForEvent("download"),
    phone.locator("nav a[download]").tap(),
  ]);
  assert.equal(mobilePdf.suggestedFilename(), "Shreya_Raj_Resume.pdf");
  const plain = await b.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 568 },
  });
  await plain.route("**/*.{webp,svg,png}", (r) => r.abort());
  for (const route of routes.slice(0, -1)) {
    await plain.goto(route);
    assert(await plain.locator("h1").isVisible());
    assert(await plain.locator("nav a[download]").isVisible());
  }
  const low = await b.newPage({ baseURL });
  await low.goto("/");
  await low.waitForTimeout(1700);
  assert(await low.locator(".intro .fallback").isVisible());
  await low.locator(".intro .p0").click();
  await low.locator(".intro .layerInfo").waitFor();
  console.log(
    "Touch, theme persistence, clipboard error, no JS/images and disabled WebGL passed",
  );
  assert.deepEqual(issues, []);
} finally {
  await b.close();
}
