import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { getChromiumLaunchOptions } from './chromium.mjs';

const prefix = process.argv[2] ?? 'current';
const baseUrl = process.env.MEASURE_URL ?? 'http://127.0.0.1:4173/';
const viewports = [
  { name: '1600x900', width: 1600, height: 900, mobile: false },
  { name: '390x844', width: 390, height: 844, mobile: true },
];

mkdirSync('screenshots', { recursive: true });
const launchOptions = await getChromiumLaunchOptions(chromium.executablePath());
const browser = await chromium.launch(launchOptions);
const report = {};

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    isMobile: viewport.mobile,
    hasTouch: viewport.mobile,
    locale: 'de-DE',
  });
  const page = await context.newPage();
  await page.goto(baseUrl);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.getByRole('button', { name: 'Heute', exact: true }).click();
  await page.getByRole('button', { name: 'Starten', exact: true }).click();
  const card = page.getByTestId('round-card');
  await card.waitFor();
  await page.waitForTimeout(350);

  report[viewport.name] = await page.evaluate(() => {
    const pick = (selector) => {
      const element = document.querySelector(selector);
      if (!element) return null;
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        selector,
        x: Math.round(rect.x * 10) / 10,
        y: Math.round(rect.y * 10) / 10,
        width: Math.round(rect.width * 10) / 10,
        height: Math.round(rect.height * 10) / 10,
        fontSize: style.fontSize,
        minHeight: style.minHeight,
        padding: style.padding,
        gap: style.gap,
      };
    };

    return {
      viewport: { width: window.innerWidth, height: window.innerHeight },
      document: {
        scrollWidth: document.documentElement.scrollWidth,
        scrollHeight: document.documentElement.scrollHeight,
        horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      },
      elements: [
        '.topbar-inner',
        '.brand-title',
        '.topbar-close',
        '.round-screen',
        '.round-meta',
        '.round-progress',
        '.round-seg',
        '.round-count',
        '.round-card',
        '.type-tag',
        '.topic-tag',
        '.card-context',
        '.card-question',
        '.options',
        '.option',
        '.option-marker',
        '.option-text',
      ]
        .map(pick)
        .filter(Boolean),
    };
  });

  await page.screenshot({
    path: `screenshots/${prefix}-${viewport.name}.png`,
    fullPage: false,
  });
  await context.close();
}

await browser.close();
writeFileSync(`screenshots/layout-${prefix}.json`, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
