import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";
const viewports = [
  { width: 320, height: 812, capture: false },
  { width: 375, height: 812, capture: true },
  { width: 640, height: 900, capture: false },
  { width: 768, height: 1024, capture: true },
  { width: 1024, height: 900, capture: false },
  { width: 1280, height: 800, capture: true },
  { width: 1536, height: 900, capture: true },
  { width: 1920, height: 1080, capture: false },
];

await mkdir("qa", { recursive: true });
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : {}),
});
let failed = false;

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const result = await page.evaluate(() => {
      const heading = document.querySelector("h1");
      const footer = document.querySelector("footer");
      const buttons = [...document.querySelectorAll("button")];
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        bodyBackground: getComputedStyle(document.body).backgroundColor,
        bodyFont: getComputedStyle(document.body).fontFamily,
        headingFont: heading ? getComputedStyle(heading).fontFamily : "missing",
        headingSize: heading ? getComputedStyle(heading).fontSize : "missing",
        footerBackground: footer ? getComputedStyle(footer).backgroundColor : "missing",
        buttonHeights: buttons.map((button) => Math.round(button.getBoundingClientRect().height)),
        fontFaces: [...document.fonts]
          .filter(({ status }) => status === "loaded")
          .map(({ family }) => family)
          .filter((family) => !family.includes("Fallback")),
        fontsLoaded: [...document.fonts].some(
          ({ family, status }) => family.includes("Instrument Serif") && status === "loaded",
        ) && [...document.fonts].some(
          ({ family, status }) => family.includes("Plus Jakarta Sans") && status === "loaded",
        ),
      };
    });

    if (viewport.capture) {
      await page.screenshot({ path: `qa/home-${viewport.width}.png`, fullPage: true });
    }
    console.log(`${viewport.width}px`, JSON.stringify(result));
    if (
      result.overflow ||
      result.bodyBackground !== "rgb(255, 255, 255)" ||
      !result.fontsLoaded ||
      result.buttonHeights.some((height) => height < 44)
    ) {
      failed = true;
    }
    await page.close();
  }
} finally {
  await browser.close();
}

if (failed) process.exitCode = 1;
