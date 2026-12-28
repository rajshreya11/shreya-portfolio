import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const baseURL = process.env.PORTFOLIO_URL || "http://127.0.0.1:3000";
  const p = await b.newPage({
    baseURL,
    viewport: { width: 1280, height: 800 },
  });
  p.setDefaultTimeout(5000);
  p.on("console", (m) => console.log(m.text().slice(0, 160)));
  p.on("pageerror", (e) => console.log(e.message));
  await p.addInitScript(() => {
    let draws = 0;
    for (const key of [
      "drawArrays",
      "drawArraysInstanced",
      "drawElements",
      "drawElementsInstanced",
    ]) {
      const proto = WebGL2RenderingContext.prototype;
      const draw = proto[key];
      proto[key] = function (...args) {
        if (this.canvas.isConnected) draws++;
        return draw.apply(this, args);
      };
    }
    window.sampleFrames = async () => {
      let frames = [],
        prev = performance.now();
      draws = 0;
      for (let i = 0; i < 18; i++) {
        await new Promise(requestAnimationFrame);
        let now = performance.now();
        frames.push([Math.round(now - prev), draws]);
        draws = 0;
        prev = now;
      }
      return frames;
    };
  });
  await p.goto("/");
  await p.locator(".intro .model:not(.fallback) canvas").waitFor();
  await p.waitForTimeout(900);
  console.log(
    "Frame ms / draw calls",
    await p.evaluate(() => window.sampleFrames()),
  );
  const cdp = await p.context().newCDPSession(p);
  console.log("JS heap", await cdp.send("Runtime.getHeapUsage"));
  await p.mouse.move(1120, 320, { steps: 5 });
  await p.locator(".intro .p3").click();
  await p.locator(".intro .layerInfo").waitFor();
  await p.locator('.intro [aria-label="Close layer details"]').click();
  await p.evaluate(() =>
    scrollTo({
      top: document.getElementById("work").offsetTop + 250,
      behavior: "instant",
    }),
  );
  await p.locator("canvas").first().waitFor({ state: "detached" });
  await p.waitForTimeout(1000);
  await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await p.locator(".intro canvas").waitFor();
  await p
    .locator(".intro canvas")
    .evaluate((canvas) =>
      canvas
        .getContext("webgl2")
        .getExtension("WEBGL_lose_context")
        .loseContext(),
    );
  await p.locator(".intro .fallback").waitFor();
  await p.locator(".intro .p2").click();
  assert.match(await p.locator(".intro .layerInfo").innerText(), /Java/);
  await p.keyboard.press("Control+k");
  await p.getByText("Reduce motion", { exact: true }).click();
  await p.keyboard.press("Escape");
  await p.reload();
  await p.locator("html[data-still]").waitFor();
  await p.setViewportSize({ width: 1280, height: 800 });
  await p.addStyleTag({ content: "body{zoom:2}" });
  console.log(
    "CSS 200% zoom inside 1280",
    await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  );
  await p.close();
  const slow = await b.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
  });
  const s = await slow.context().newCDPSession(slow);
  await s.send("Network.enable");
  await s.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 160000,
    uploadThroughput: 80000,
  });
  await slow.goto("/", { waitUntil: "commit" });
  await slow.locator("h1").waitFor();
  await slow.locator("nav a[download]").waitFor();
  console.log("Slow network identity and download visible");
} finally {
  await b.close();
}
