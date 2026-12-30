import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { CHAINS } from '../src/data/chains';
import { EXAM_PARTS, EXAM_TASKS } from '../src/data/exam';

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

  // „Deine Prüfung“ ist die Startansicht; Kette liegt als zweiter Reiter dahinter.
  await expect(page.getByRole('heading', { level: 1, name: 'Deine Prüfung' })).toBeVisible();
  await page.getByRole('button', { name: 'Kette', exact: true }).click();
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
  await expect(page.getByRole('heading', { level: 1, name: 'Deine Prüfung' })).toBeVisible();
  await page.getByRole('button', { name: 'Kette', exact: true }).click();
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

test('Deine Prüfung: vier Aufgaben, Sprech-Ketten, Lösungen und Mündlich-Modus', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${error.message}`));

  await page.clock.setFixedTime(new Date('2026-12-28T12:00:00+01:00'));
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready.then(() => true));

  // Erster Reiter ist „Deine Prüfung“.
  await expect(page.getByRole('heading', { level: 1, name: 'Deine Prüfung' })).toBeVisible();
  const tabs = await page.locator('.bottom-nav .nav-item').allTextContents();
  expect(tabs[0]).toContain('Prüfung');
  expect(tabs[1]).toContain('Kette');

  // Genau vier Aufgaben mit Wortlaut in kurz, Sprech-Kette und Lösung.
  const cards = page.locator('.exam-card');
  await expect(cards).toHaveCount(4);
  for (let t = 0; t < EXAM_TASKS.length; t += 1) {
    const task = EXAM_TASKS[t];
    const card = cards.nth(t);
    await expect(card.getByRole('heading', { level: 2 })).toContainText(
      `Aufgabe ${task.number}: ${task.title}`,
    );
    await expect(card).toContainText(`${task.points} P`);
    const parts = card.locator('.exam-part');
    await expect(parts).toHaveCount(task.parts.length);

    for (let p = 0; p < task.parts.length; p += 1) {
      const part = task.parts[p];
      const section = parts.nth(p);
      await expect(section.locator('.exam-part-label')).toHaveText(part.label);
      await expect(section.locator('.exam-short')).toHaveText(part.short);

      const steps = section.locator('.chain-step');
      await expect(steps).toHaveCount(part.steps.length);
      for (let s = 0; s < part.steps.length; s += 1) {
        const text = (await steps.nth(s).innerText()).trim();
        expect(text, part.id).toBe(part.steps[s]);
        expect(text.split(/\s+/).length, text).toBeLessThan(8);
      }

      const solution = section.locator('.exam-solution-list li');
      await expect(solution).toHaveCount(part.solution.length);
      for (let s = 0; s < part.solution.length; s += 1) {
        const text = (await solution.nth(s).innerText()).trim();
        expect(text.split(/\s+/).length, text).toBeLessThan(8);
      }

      // Wortlaut oben, dann die Kette, dann die Lösung.
      const stacked = await section.evaluate((node) => {
        const short = node.querySelector('.exam-short') as HTMLElement;
        const chain = node.querySelector('.chain-steps') as HTMLElement;
        const solutionBox = node.querySelector('.exam-solution') as HTMLElement;
        return (
          short.getBoundingClientRect().bottom <= chain.getBoundingClientRect().top + 1 &&
          chain.getBoundingClientRect().bottom <= solutionBox.getBoundingClientRect().top + 1
        );
      });
      expect(stacked, `Reihenfolge ${part.id}`).toBe(true);
    }
  }

  await assertMobileBasics(page);
  await page.screenshot({ path: shot('22-pruefung.png') });

  // Mündlich üben: Frage groß, Antwort stückweise aufdecken, Saß und Nochmal.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByTestId('exam-start-oral').click();
  const total = EXAM_PARTS.length;
  const card = page.getByTestId('exam-oral-card');
  await expect(card).toBeVisible();
  await expect(page.getByRole('progressbar', { name: `Teil 1 von ${total}` })).toBeVisible();

  const first = EXAM_PARTS[0];
  const firstSolution = first.part.solution;
  await expect(card.locator('.oral-question')).toHaveText(first.part.question);
  await expect(card.locator('.chain-step')).toHaveCount(0);
  await expect(card).not.toContainText(firstSolution[0]);
  await expect(card.getByRole('button', { name: 'Antwort zeigen', exact: true })).toBeVisible();
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('23-pruefung-muendlich.png') });

  // Antwort zeigen deckt nur den ersten Lösungsstichpunkt auf.
  await card.getByRole('button', { name: 'Antwort zeigen', exact: true }).click();
  await expect(card.getByTestId('exam-oral-step')).toHaveCount(1);
  await expect(card.getByTestId('exam-oral-step').first()).toHaveText(firstSolution[0]);
  await expect(card).not.toContainText(firstSolution[1]);
  await expect(card.getByTestId('exam-oral-step-hidden')).toHaveCount(firstSolution.length - 1);

  // Tippen auf die Lösung deckt den nächsten Punkt auf.
  await card.locator('.oral-steps').click();
  await expect(card.getByTestId('exam-oral-step')).toHaveCount(2);
  while ((await card.getByTestId('exam-oral-step').count()) < firstSolution.length) {
    await card.getByRole('button', { name: 'Nächster Punkt', exact: true }).click();
  }
  await expect(card.getByTestId('exam-oral-step')).toHaveCount(firstSolution.length);
  await expect(card.getByTestId('exam-oral-step-hidden')).toHaveCount(0);
  await expect(card.locator('.oral-actions button')).toHaveCount(2);
  await expect(card.getByRole('button', { name: 'Saß', exact: true })).toBeVisible();
  await expect(card.getByRole('button', { name: 'Nochmal', exact: true })).toBeVisible();
  await expect(card.getByRole('button', { name: 'Nächster Punkt', exact: true })).toHaveCount(0);
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('24-pruefung-fertig.png') });

  // Nochmal: gleiche Frage, Lösung wieder zu.
  await card.getByRole('button', { name: 'Nochmal', exact: true }).click();
  await expect(card.locator('.chain-step')).toHaveCount(0);
  await expect(card.locator('.oral-question')).toHaveText(first.part.question);
  await expect(card.getByRole('button', { name: 'Antwort zeigen', exact: true })).toBeVisible();

  // Übersicht führt zurück zu den vier Aufgaben.
  await card.getByRole('button', { name: 'Übersicht', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Deine Prüfung' })).toBeVisible();

  // Alle zwölf Teilaufgaben durchspielen, dann zurück zur Übersicht.
  await page.getByTestId('exam-start-oral').click();
  for (let index = 0; index < total; index += 1) {
    const current = page.getByTestId('exam-oral-card');
    const solution = EXAM_PARTS[index].part.solution;
    await current.getByRole('button', { name: 'Antwort zeigen', exact: true }).click();
    for (let step = 1; step < solution.length; step += 1) {
      await current.getByRole('button', { name: 'Nächster Punkt', exact: true }).click();
    }
    await expect(current.getByTestId('exam-oral-step')).toHaveCount(solution.length);
    await current.getByRole('button', { name: 'Saß', exact: true }).click();
  }
  await expect(page.getByTestId('exam-oral-end')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1, name: 'Alle durch' })).toBeVisible();
  await page.getByRole('button', { name: 'Zur Übersicht', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Deine Prüfung' })).toBeVisible();
  await expect(page.locator('.exam-card')).toHaveCount(4);

  // Der bisherige Lernstoff bleibt erreichbar.
  await page.getByRole('button', { name: 'Kette', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Kette' })).toBeVisible();
  await expect(page.locator('.chain-card')).toHaveCount(CHAINS.length);
  expect(consoleErrors).toEqual([]);
});

test('Desktop 1600x900: Deine Prüfung zweispaltig und Mündlich groß ohne Überlauf', async ({
  browser,
}) => {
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
  await expect(page.getByRole('heading', { level: 1, name: 'Deine Prüfung' })).toBeVisible();

  const overview = await page.evaluate(() => {
    const read = (selector: string) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`${selector} fehlt`);
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return { x: rect.x, width: rect.width, fontSize: parseFloat(style.fontSize) };
    };
    const grid = document.querySelector('.exam-grid') as HTMLElement;
    return {
      viewportWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      cards: document.querySelectorAll('.exam-card').length,
      grid: read('.exam-grid'),
      topbar: read('.topbar-inner'),
      step: read('.exam-step-missing, .exam-card .chain-step'),
      short: read('.exam-short'),
      columns: getComputedStyle(grid).gridTemplateColumns.split(' ').length,
    };
  });

  expect(overview.viewportWidth).toBe(1600);
  expect(overview.scrollWidth).toBe(1600);
  expect(overview.cards).toBe(4);
  expect(overview.columns).toBe(2);
  expect(overview.grid.width).toBeGreaterThanOrEqual(1099);
  expect(overview.grid.width).toBeLessThanOrEqual(1101);
  expect(Math.abs(overview.grid.x - (1600 - overview.grid.width) / 2)).toBeLessThanOrEqual(1);
  expect(Math.abs(overview.topbar.width - overview.grid.width)).toBeLessThanOrEqual(1);
  expect(overview.step.fontSize).toBeGreaterThanOrEqual(20);
  expect(overview.short.fontSize).toBeGreaterThanOrEqual(18);
  await page.screenshot({ path: shot('25-desktop-pruefung.png') });

  await page.getByTestId('exam-start-oral').click();
  const card = page.getByTestId('exam-oral-card');
  await expect(card).toBeVisible();
  await page.waitForTimeout(350);

  const oral = await page.evaluate(() => {
    const read = (selector: string) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`${selector} fehlt`);
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        x: rect.x,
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
      card: read('.exam-oral-screen .oral-card'),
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
  expect(oral.card.height).toBeGreaterThanOrEqual(600);
  expect(oral.card.bottom).toBeGreaterThanOrEqual(790);
  expect(oral.card.bottom).toBeLessThanOrEqual(832);
  expect(oral.question.fontSize).toBeGreaterThanOrEqual(32);
  expect(oral.show.height).toBeGreaterThanOrEqual(64);
  await page.screenshot({ path: shot('26-desktop-pruefung-muendlich.png') });
  await context.close();
});
