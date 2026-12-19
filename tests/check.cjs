const { chromium } = require("@playwright/test");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 940 },
      deviceScaleFactor: process.argv.includes("--render") ? 1.8 : 1,
    });
    page.on("pageerror", (e) => console.log(e));
    page.on("console", (e) => {
      if (e.type() === "error") console.log(e.text().slice(0, 220));
    });
    await page.goto(
      process.env.SITE || "http://127.0.0.1:3000/?renderPosters",
      { waitUntil: "domcontentloaded" },
    );
    console.log(await page.title());
    await page.waitForSelector(".stage .loaded canvas", { timeout: 45000 });
    await page.waitForTimeout(2400);
    await page.screenshot({ path: "/private/tmp/hero.png", scale: "css" });
    const home = page.url();
    if (process.argv.includes("--render")) {
      for (const [key, selector] of Object.entries({
        assembly: "",
        voice: "whatelse",
        school: "sgv-school-app",
        factory: "agco-shopfloor",
      })) {
        if (selector)
          await page.goto(
            new URL("./work/" + selector + "/?renderPosters", home).href,
          );
        const target = page.locator(
          (selector ? ".cover-art" : ".stage") + " .loaded canvas",
        );
        await target.waitFor();
        await page.waitForTimeout(2000);
        const raw = await target.evaluate((el) => {
          const s = Math.min(el.width, el.height),
            c = document.createElement("canvas");
          c.width = c.height = s;
          c.getContext("2d").drawImage(
            el,
            (el.width - s) / 2,
            (el.height - s) / 2,
            s,
            s,
            0,
            0,
            s,
            s,
          );
          return c.toDataURL("image/webp", 0.96).split(",")[1];
        });
        console.log(key, raw.length);
        if (raw.length < 6000) throw Error("Empty render");
        fs.writeFileSync("public/" + key + ".webp", Buffer.from(raw, "base64"));
      }
    }
    if (page.url() !== home) await page.goto(home);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(1600);
    await page.screenshot({ path: "/private/tmp/mobile.png", scale: "css" });
  } finally {
    await browser.close();
  }
})();
