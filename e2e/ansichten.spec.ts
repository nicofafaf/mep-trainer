import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { CHAINS } from '../src/data/chains';

function shot(name: string): string {
  return fileURLToPath(new URL(`../screenshots/${name}`, import.meta.url));
}

test.beforeAll(() => {
  mkdirSync(fileURLToPath(new URL('../screenshots', import.meta.url)), { recursive: true });
});

/** Prüft bei 390 × 844: kein sichtbarer Text unter 16 px, kein Knopf unter 44 px, kein horizontaler Überlauf. */
async function assertMobileBasics(page: Page) {
  const result = await page.evaluate(() => {
    const smallText: string[] = [];
    const smallButtons: string[] = [];

    for (const element of Array.from(document.querySelectorAll('body *'))) {
      if (!(element instanceof HTMLElement)) continue;
      if (element.closest('.visually-hidden, dialog:not([open])')) continue;
      const style = window.getComputedStyle(element);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      const label =
        element.tagName.toLowerCase() +
        (typeof element.className === 'string' && element.className
          ? '.' + element.className.trim().split(/\s+/).join('.')
          : '');

      if (element.tagName === 'BUTTON' && rect.height < 44) {
        smallButtons.push(`${label} (${Math.round(rect.height)} px): ${element.textContent?.trim()}`);
      }

      const hasDirectText = Array.from(element.childNodes).some(
        (node) => node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').trim().length > 0,
      );
      if (hasDirectText && parseFloat(style.fontSize) < 16) {
        smallText.push(`${label} (${style.fontSize}): ${element.textContent?.trim().slice(0, 40)}`);
      }
    }

    return {
      smallText,
      smallButtons,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    };
  });

  expect(result.smallText, 'Text unter 16 px').toEqual([]);
  expect(result.smallButtons, 'Knopf unter 44 px').toEqual([]);
  expect(result.overflow, 'Horizontaler Überlauf').toBe(false);
}

test('Kette: alle Themen, Kette zuerst, Frage darunter, Druckansicht', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${error.message}`));

  await page.clock.setFixedTime(new Date('2026-12-28T12:00:00+01:00'));
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready.then(() => true));

  // Kette ist die Startansicht.
  await expect(page.getByRole('heading', { level: 1, name: 'Kette' })).toBeVisible();
  const total = CHAINS.length;
  expect(total).toBeGreaterThanOrEqual(35);
  const cards = page.locator('.chain-card');
  await expect(cards).toHaveCount(total);

  for (let index = 0; index < total; index += 1) {
    const card = cards.nth(index);
    const steps = card.locator('.chain-step');
    const count = await steps.count();
    expect(count, `Karte ${index + 1}`).toBeGreaterThanOrEqual(4);
    expect(count, `Karte ${index + 1}`).toBeLessThanOrEqual(5);
    for (let step = 0; step < count; step += 1) {
      const text = (await steps.nth(step).innerText()).trim();
      expect(text.split(/\s+/).length, text).toBeLessThan(8);
    }
    // Zuerst die Kette, die Frage steht darunter.
    const listAboveQuestion = await card.evaluate((node) => {
      const list = node.querySelector('.chain-steps') as HTMLElement;
      const question = node.querySelector('.chain-question') as HTMLElement;
      return list.getBoundingClientRect().bottom <= question.getBoundingClientRect().top + 1;
    });
    expect(listAboveQuestion, `Karte ${index + 1}`).toBe(true);
    await expect(card.locator('.chain-question')).toContainText('?');
    // Keine Erklärtexte oder Quiz-Elemente in der Ketten-Ansicht.
    await expect(card.locator('.card-context, .feedback, .answer-box, .option')).toHaveCount(0);
  }

  await assertMobileBasics(page);
  await page.screenshot({ path: shot('15-kette.png') });

  // Druckansicht: alle Themen, ohne Navigation und Knöpfe.
  await page.emulateMedia({ media: 'print' });
  const print = await page.evaluate(() => {
    const hidden = (selector: string) => {
      const element = document.querySelector(selector);
      return !element || getComputedStyle(element).display === 'none';
    };
    return {
      topbarHidden: hidden('.topbar'),
      navHidden: hidden('.bottom-nav'),
      buttonHidden: hidden('.print-button'),
      cards: document.querySelectorAll('.chain-card').length,
      columns: getComputedStyle(document.querySelector('.chain-grid') as HTMLElement).display,
    };
  });
  expect(print.topbarHidden).toBe(true);
  expect(print.navHidden).toBe(true);
  expect(print.buttonHidden).toBe(true);
  expect(print.cards).toBe(total);
  expect(print.columns).toBe('block');
  await page.screenshot({ path: shot('16-kette-druck.png'), fullPage: true });
  await page.emulateMedia({ media: 'screen' });
  expect(consoleErrors).toEqual([]);
});

test('Mündlich: Frage, Antwort stückweise aufdecken, Saß und Nochmal', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${error.message}`));

  await page.clock.setFixedTime(new Date('2026-12-28T12:00:00+01:00'));
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.getByRole('button', { name: 'Mündlich', exact: true }).click();

  const total = CHAINS.length;
  const card = page.getByTestId('oral-card');
  await expect(card).toBeVisible();
  await expect(page.getByRole('progressbar', { name: `Thema 1 von ${total}` })).toBeVisible();
  const question = (await card.locator('.oral-question').innerText()).trim();
  expect(question.endsWith('?')).toBe(true);

  // Vor dem Aufdecken ist kein Kettenpunkt sichtbar oder im DOM.
  const firstSteps = CHAINS[0].steps;
  await expect(card.locator('.chain-step')).toHaveCount(0);
  await expect(card).not.toContainText(firstSteps[0]);
  await expect(card.getByRole('button', { name: 'Antwort zeigen', exact: true })).toBeVisible();
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('17-muendlich-frage.png') });

  // Antwort zeigen deckt nur Punkt 1 auf.
  await card.getByRole('button', { name: 'Antwort zeigen', exact: true }).click();
  await expect(card.getByTestId('oral-step')).toHaveCount(1);
  await expect(card.getByTestId('oral-step').first()).toHaveText(firstSteps[0]);
  await expect(card).not.toContainText(firstSteps[1]);
  await expect(card.getByRole('button', { name: 'Antwort zeigen', exact: true })).toHaveCount(0);
  await expect(card.getByTestId('oral-step-hidden')).toHaveCount(firstSteps.length - 1);
  await page.screenshot({ path: shot('18-muendlich-schritt.png') });

  // Tippen auf die Kette deckt den nächsten Punkt auf.
  await card.locator('.oral-steps').click();
  await expect(card.getByTestId('oral-step')).toHaveCount(2);
  await expect(card.getByTestId('oral-step').nth(1)).toHaveText(firstSteps[1]);

  // Weiter tippen, bis alle Punkte da sind.
  while ((await card.getByTestId('oral-step').count()) < firstSteps.length) {
    await card.getByRole('button', { name: 'Nächster Punkt', exact: true }).click();
  }
  await expect(card.getByTestId('oral-step')).toHaveCount(firstSteps.length);
  await expect(card.getByTestId('oral-step-hidden')).toHaveCount(0);
  await expect(card.locator('.oral-actions button')).toHaveCount(2);
  await expect(card.getByRole('button', { name: 'Saß', exact: true })).toBeVisible();
  await expect(card.getByRole('button', { name: 'Nochmal', exact: true })).toBeVisible();
  await expect(card.getByRole('button', { name: 'Nächster Punkt', exact: true })).toHaveCount(0);
  await expect(card).not.toContainText('Punkte');
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('19-muendlich-fertig.png') });

  // Nochmal: gleiche Frage, Kette wieder zu.
  await card.getByRole('button', { name: 'Nochmal', exact: true }).click();
  await expect(card.locator('.chain-step')).toHaveCount(0);
  await expect(card.locator('.oral-question')).toHaveText(question);
  await expect(card.getByRole('button', { name: 'Antwort zeigen', exact: true })).toBeVisible();

  // Saß: nächstes Thema.
  await card.getByRole('button', { name: 'Antwort zeigen', exact: true }).click();
  while ((await card.getByTestId('oral-step').count()) < firstSteps.length) {
    await card.getByRole('button', { name: 'Nächster Punkt', exact: true }).click();
  }
  await card.getByRole('button', { name: 'Saß', exact: true }).click();
  await expect(page.getByRole('progressbar', { name: `Thema 2 von ${total}` })).toBeVisible();
  await expect(page.getByTestId('oral-card').locator('.oral-question')).toHaveText(CHAINS[1].question);

  // Alle Themen bis zum Ende durchspielen.
  for (let index = 1; index < CHAINS.length; index += 1) {
    const current = page.getByTestId('oral-card');
    const steps = CHAINS[index].steps;
    await current.getByRole('button', { name: 'Antwort zeigen', exact: true }).click();
    for (let step = 1; step < steps.length; step += 1) {
      await current.getByRole('button', { name: 'Nächster Punkt', exact: true }).click();
    }
    await current.getByRole('button', { name: 'Saß', exact: true }).click();
  }
  await expect(page.getByTestId('oral-end')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1, name: 'Alle durch' })).toBeVisible();
  await page.getByRole('button', { name: 'Von vorn', exact: true }).click();
  await expect(page.getByRole('progressbar', { name: `Thema 1 von ${total}` })).toBeVisible();
  await expect(page.getByTestId('oral-card').locator('.oral-question')).toHaveText(question);
  expect(consoleErrors).toEqual([]);
});

test('Desktop 1600x900: Kette und Mündlich groß, zentriert und ohne Überlauf', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 1600, height: 900 },
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
    locale: 'de-DE',
    timezoneId: 'Europe/Berlin',
  });
  const page = await context.newPage();
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await expect(page.getByRole('heading', { level: 1, name: 'Kette' })).toBeVisible();

  const kette = await page.evaluate(() => {
    const read = (selector: string) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`${selector} fehlt`);
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return { x: rect.x, width: rect.width, height: rect.height, fontSize: parseFloat(style.fontSize) };
    };
    const grid = document.querySelector('.chain-grid') as HTMLElement;
    return {
      viewportWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      cards: document.querySelectorAll('.chain-card').length,
      grid: read('.chain-grid'),
      topbar: read('.topbar-inner'),
      step: read('.chain-step'),
      question: read('.chain-question'),
      columns: getComputedStyle(grid).gridTemplateColumns.split(' ').length,
    };
  });

  expect(kette.viewportWidth).toBe(1600);
  expect(kette.scrollWidth).toBe(1600);
  expect(kette.cards).toBe(CHAINS.length);
  expect(kette.columns).toBe(2);
  expect(kette.grid.width).toBeGreaterThanOrEqual(1099);
  expect(kette.grid.width).toBeLessThanOrEqual(1101);
  expect(Math.abs(kette.grid.x - (1600 - kette.grid.width) / 2)).toBeLessThanOrEqual(1);
  expect(Math.abs(kette.topbar.width - kette.grid.width)).toBeLessThanOrEqual(1);
  expect(kette.step.fontSize).toBeGreaterThanOrEqual(20);
  expect(kette.question.fontSize).toBeGreaterThanOrEqual(20);
  await page.screenshot({ path: shot('20-desktop-kette.png') });

  await page.getByRole('button', { name: 'Mündlich', exact: true }).click();
  await expect(page.getByTestId('oral-card')).toBeVisible();
  await page.waitForTimeout(350);

  const oral = await page.evaluate(() => {
    const read = (selector: string) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`${selector} fehlt`);
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        bottom: rect.bottom,
        fontSize: parseFloat(style.fontSize),
      };
    };
    return {
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      topbar: read('.topbar-inner'),
      card: read('.oral-card'),
      question: read('.oral-question'),
      show: read('.oral-show'),
    };
  });

  expect(oral.viewportWidth).toBe(1600);
  expect(oral.viewportHeight).toBe(900);
  expect(oral.scrollWidth).toBe(1600);
  expect(oral.scrollHeight).toBeLessThanOrEqual(900);
  expect(oral.card.width).toBeGreaterThanOrEqual(1099);
  expect(oral.card.width).toBeLessThanOrEqual(1101);
  expect(Math.abs(oral.card.x - (1600 - oral.card.width) / 2)).toBeLessThanOrEqual(1);
  expect(Math.abs(oral.topbar.width - oral.card.width)).toBeLessThanOrEqual(1);
  // Die Karte füllt die Fläche über der festen Navigation (68 px hoch).
  expect(oral.card.height).toBeGreaterThanOrEqual(600);
  expect(oral.card.bottom).toBeGreaterThanOrEqual(790);
  expect(oral.card.bottom).toBeLessThanOrEqual(832);
  expect(oral.question.fontSize).toBeGreaterThanOrEqual(32);
  expect(oral.show.height).toBeGreaterThanOrEqual(64);
  await page.screenshot({ path: shot('21-desktop-muendlich.png') });
  await context.close();
});
