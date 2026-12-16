import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:4173";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const viewports = [
  { width: 320, capture: false },
  { width: 375, capture: true },
  { width: 768, capture: true },
  { width: 1024, capture: true },
  { width: 1440, capture: true },
  { width: 1920, capture: false },
];
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
const report = [];

await mkdir("qa", { recursive: true });

try {
  for (const { width, capture } of viewports) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const consoleErrors = [];
    const failedRequests = [];
    page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
    page.on("requestfailed", (request) => failedRequests.push(`${request.method()} ${request.url()}: ${request.failure()?.errorText}`));
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let top = 0; top < pageHeight; top += 700) {
      await page.evaluate((scrollTop) => window.scrollTo(0, scrollTop), top);
      await page.waitForTimeout(100);
    }
    await page.waitForTimeout(1500);
    await page.evaluate(async () => {
      const images = [...document.images];
      images.forEach((image) => { image.loading = "eager"; });
      await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
    });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const metrics = await page.evaluate(() => {
      const visible = (element) => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) > 0 && rect.width > 0 && rect.height > 0;
      };
      const h1 = document.querySelector(".home-v2-copy h1");
      const footer = document.querySelector("footer");
      const hero = document.querySelector(".home-v2-hero");
      const sourceCard = document.querySelector(".home-v2-source-card");
      const interactive = [...document.querySelectorAll("a, button")].filter(visible);
      const brokenImages = [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.currentSrc || image.src);
      const numbers = [...document.querySelectorAll(".home-v2-numbers__value")].map((node) => node.innerText.trim());
      const headlineLines = [...(h1?.querySelectorAll("span") ?? [])].map((line) => Math.round(line.getBoundingClientRect().width));
      const sectionSelectors = [".home-v2-hero", ".home-v2-numbers", ".home-v2-how", ".home-v2-marketplace", ".home-v2-audiences", ".home-v2-aggregation", ".home-v2-signin", ".home-v2-safety", ".home-v2-materials-marquee", ".home-v2-final-cta"];
      return {
        width: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        bodyBackground: getComputedStyle(document.body).backgroundColor,
        bodyFont: getComputedStyle(document.body).fontFamily,
        headingFont: h1 ? getComputedStyle(h1).fontFamily : "missing",
        fontFaces: [...document.fonts].filter(({ status }) => status === "loaded").map(({ family }) => family),
        footerBackground: footer ? getComputedStyle(footer).backgroundColor : "missing",
        headlineLines,
        statCardBottomGap: hero && sourceCard ? Math.round(hero.getBoundingClientRect().bottom - sourceCard.getBoundingClientRect().bottom) : null,
        visibleInteractiveUnder44: interactive.filter((element) => {
          const rect = element.getBoundingClientRect();
          return rect.width < 44 || rect.height < 44;
        }).map((element) => ({ text: element.innerText.trim(), tag: element.tagName, width: Math.round(element.getBoundingClientRect().width), height: Math.round(element.getBoundingClientRect().height) })),
        numbers,
        sectionBackgrounds: sectionSelectors.map((selector) => ({ selector, background: getComputedStyle(document.querySelector(selector)).backgroundColor })),
        sourceLinks: [...document.querySelectorAll(".home-v2-numbers__note a")].map((link) => link.href),
        marqueeDurations: [...document.querySelectorAll(".home-v2-materials-marquee__track")].map((track) => getComputedStyle(track).animationDuration),
        placeholdersVisible: document.body.innerText.includes("[OWNER TO CONFIRM: listing fees, if any]") && document.body.innerText.includes("[OWNER TO CONFIRM: launch area, default Lagos]"),
        categorySectionPresent: document.body.innerText.includes("Browse by category"),
        brokenImages,
      };
    });

    await page.evaluate(() => {
      window.scrollTo(0, Math.floor(document.documentElement.scrollHeight * 0.4));
    });
    await page.waitForTimeout(150);
    const helperVisibleMidPage = await page.locator(".home-v2-helper").evaluate((node) => node.classList.contains("is-visible"));
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(150);
    const helperHiddenAtFooter = await page.locator(".home-v2-helper").evaluate((node) => !node.classList.contains("is-visible"));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.getByRole("tab", { name: "Sellers" }).click();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    if (capture) await page.screenshot({ path: `qa/landing-v2-${width}.png`, fullPage: true, animations: "disabled" });

    const sellersTab = page.getByRole("tab", { name: "Sellers" });
    await sellersTab.focus();
    await page.keyboard.press("ArrowRight");
    const keyboardTabs = await page.getByRole("tab", { name: "Aggregators" }).getAttribute("aria-selected");
    const aggregatorCard = await page.getByRole("heading", { name: "Find small lots" }).isVisible();
    const aggregatorPhone = await page.locator(".home-v2-how-phone-sticky .home-v2-step-phone").getAttribute("aria-label");
    await page.getByRole("tab", { name: "Recyclers" }).click();
    const recyclerCard = await page.getByRole("heading", { name: "Post what you need" }).isVisible();
    const soonTags = await page.getByText("Coming soon", { exact: true }).count();
    await page.getByRole("tab", { name: "Sellers" }).click();
    await page.locator(".home-v2-step-card").last().evaluate((node) => node.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(300);
    const lastStepActive = await page.locator(".home-v2-step-card.is-active h3").innerText();
    const stepPhoneLabel = await page.locator(width < 768 ? ".home-v2-step-card.is-active .home-v2-step-phone" : ".home-v2-how-phone-sticky .home-v2-step-phone").getAttribute("aria-label");

    const faqButton = page.getByRole("button", { name: "How does payment work?" });
    await faqButton.focus();
    await page.keyboard.press("Enter");
    const faqKeyboard = await faqButton.getAttribute("aria-expanded");

    const firstPill = page.locator(".home-v2-material-pill").first();
    const firstMarqueeRow = page.locator(".home-v2-materials-marquee__row").first();
    await firstMarqueeRow.evaluate((node) => node.scrollIntoView({ block: "center" }));
    const rowBox = await firstMarqueeRow.boundingBox();
    await page.mouse.move(rowBox.x + rowBox.width / 2, rowBox.y + rowBox.height / 2);
    await page.waitForTimeout(100);
    const marqueeHover = await page.locator(".home-v2-materials-marquee__track").first().evaluate((node) => getComputedStyle(node).animationPlayState);
    await firstPill.evaluate((node) => node.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(100);
    const focusBox = await firstPill.boundingBox();
    await page.mouse.move(focusBox.x + focusBox.width / 2, focusBox.y + focusBox.height / 2);
    await firstPill.focus();
    const marqueeFocus = await page.locator(".home-v2-materials-marquee__track").first().evaluate((node) => getComputedStyle(node).animationPlayState);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(300);
    const reducedBefore = await page.evaluate(() => [".home-v2-listing", ".home-v2-source-card", ".home-v2-signin-preview"].map((selector) => {
      const rect = document.querySelector(selector).getBoundingClientRect();
      return { selector, x: rect.x, y: rect.y };
    }));
    await page.waitForTimeout(350);
    const reducedMotion = await page.evaluate((before) => {
      const after = before.map(({ selector }) => {
        const rect = document.querySelector(selector).getBoundingClientRect();
        return { selector, x: rect.x, y: rect.y };
      });
      return {
        runningAnimationCount: document.getAnimations().filter((animation) => {
          const target = animation.effect?.target;
          return animation.playState === "running" && target instanceof Element && getComputedStyle(target).animationName !== "none";
        }).length,
        motionDeltaPx: Math.max(...before.map((start, index) => Math.hypot(start.x - after[index].x, start.y - after[index].y))),
        hiddenContent: [...document.querySelectorAll("main h1, main h2, main h3, main p, main a, main button")].filter((node) => {
          const style = getComputedStyle(node);
          return style.display !== "none" && (style.visibility === "hidden" || Number(style.opacity) === 0);
        }).map((node) => node.textContent?.trim()).filter(Boolean),
        marqueeAnimation: getComputedStyle(document.querySelector(".home-v2-materials-marquee__track")).animationName,
      };
    }, reducedBefore);

    report.push({
      ...metrics,
      overflowPass: metrics.scrollWidth <= width,
      marketingBackgroundPass: metrics.bodyBackground === "rgb(227, 248, 216)",
      fontsPass: metrics.bodyFont.includes("Plus Jakarta Sans") && metrics.headingFont.includes("Plus Jakarta Sans") && metrics.fontFaces.includes("Plus Jakarta Sans"),
      footerPass: metrics.footerBackground === "rgb(17, 23, 19)",
      interactions: { keyboardTabs, aggregatorCard, aggregatorPhone, recyclerCard, soonTags, lastStepActive, stepPhoneLabel, faqKeyboard, marqueeHover, marqueeFocus, helperVisibleMidPage: width < 768 ? helperVisibleMidPage : "not applicable", helperHiddenAtFooter: width < 768 ? helperHiddenAtFooter : "not applicable" },
      reducedMotion,
      consoleErrors,
      failedRequests,
    });
    await page.close();
  }
} finally {
  await browser.close();
}

for (const result of report) console.log(JSON.stringify(result));
