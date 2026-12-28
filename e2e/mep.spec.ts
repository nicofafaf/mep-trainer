import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';

function shot(name: string): string {
  return fileURLToPath(new URL(`../screenshots/${name}`, import.meta.url));
}

test.beforeAll(() => {
  mkdirSync(fileURLToPath(new URL('../screenshots', import.meta.url)), { recursive: true });
});

/** Scrollt einen Abschnitt sauber unter die feste Kopfzeile, ohne Animation. */
async function scrollToTopOf(page: Page, selector: string) {
  await page.locator(selector).first().evaluate((element) => {
    const top = element.getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo(0, Math.max(0, top));
  });
}

/**
 * Prüft bei 390 × 844: kein sichtbarer Text unter 16 px, kein Knopf unter 44 px,
 * kein horizontaler Überlauf.
 */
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

interface StoredState {
  mepWritten: number;
  topicStates: Record<string, { status: string; rounds: number }>;
  activeRoundId?: string;
  rounds: {
    id: string;
    date: string;
    taskIds: string[];
    index: number;
    completedAt?: string;
    analysis?: { topic: string; color: string }[];
    outcomes: Record<string, { selfcheck: string; correct: boolean | null }>;
  }[];
}

async function storedState(page: Page): Promise<StoredState> {
  return page.evaluate(() => JSON.parse(localStorage.getItem('mep-lernwerk:v2') ?? 'null'));
}

test('Tagesrunde: alle sechs Kartentypen, Selbstcheck, Rundenanalyse, Lernplan, MEP und Reset', async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${error.message}`));

  await page.goto('/');
  await page.evaluate(() => document.fonts.ready.then(() => true));

  // Startseite: nur "Heute: 1 Ding" und ein Startknopf.
  await expect(page.getByRole('heading', { level: 1, name: 'Heute: 1 Ding' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Starten', exact: true })).toBeVisible();
  await expect(page.locator('.home')).toContainText('Heute: 1 Ding');
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('01-heute.png') });

  await page.getByRole('button', { name: 'Starten', exact: true }).click();
  await expect(page.getByTestId('round-card')).toBeVisible();
  await expect(page.getByRole('progressbar', { name: 'Karte 1 von 8' })).toBeVisible();

  // Das rote Thema für die Analyse steht fest, bevor die erste Karte beantwortet wird.
  await expect.poll(async () => (await storedState(page))?.rounds?.length ?? 0).toBe(1);
  const roundInfo = (await storedState(page)).rounds[0];
  expect(roundInfo.taskIds).toHaveLength(8);
  const miniId = roundInfo.taskIds.find((id) => id.endsWith('-mini')) as string;
  const redTopic = miniId.replace(/-mini$/, '');

  const seenTypes = new Set<string>();
  const shots = new Set<string>();
  const answerInRound: Record<string, string> = {
    choice: 'Gewusst',
    cloze: 'Gewusst',
    order: 'Gewusst',
    find_error: 'Gewusst',
    what_missing: 'Gewusst',
    mini_case: 'Gewusst',
  };

  for (let position = 0; position < 8; position += 1) {
    const card = page.getByTestId('round-card');
    await expect(card).toBeVisible();
    await expect(page.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      String(position + 1),
    );

    const type = (await card.getAttribute('data-task-type')) as string;
    const taskId = (await card.getAttribute('data-task-id')) as string;
    seenTypes.add(type);
    answerInRound[type] = taskId.startsWith(`${redTopic}-`) ? 'Nicht gewusst' : 'Gewusst';

    // Vor der Antwort: eine Frage, ein Satz Kontext, keine Antwort sichtbar.
    await expect(card.locator('.card-context')).toBeVisible();
    await expect(card.locator('.card-question')).toBeVisible();
    await expect(card.locator('.answer-box')).toHaveCount(0);
    await page.waitForTimeout(260);

    if (!shots.has(type) && type !== 'choice' && type !== 'order') {
      await scrollToTopOf(page, '.round-card');
      await page.screenshot({ path: shot(`02-${type}.png`) });
    }

    if (type === 'order') {
      if (!shots.has('order-question')) {
        shots.add('order-question');
        await scrollToTopOf(page, '.round-card');
        await page.screenshot({ path: shot('02-order.png') });
      }
      const upButton = card.locator('.order-btn').nth(1);
      await upButton.click();
      await card.getByRole('button', { name: 'Prüfen' }).click();
      await expect(card.locator('.feedback')).toBeVisible();
      await expect(card.locator('.answer-box')).toHaveCount(0);
      await card.getByRole('button', { name: 'Antwort zeigen' }).click();
    } else if (type === 'mini_case') {
      const submit = card.getByRole('button', { name: 'Antwort zeigen' });
      await expect(submit).toBeDisabled();
      await card.getByLabel(/Deine Antwort/).fill('Aufgaben teilen, Fristen sehen, alles an einem Ort.');
      await submit.click();
      await expect(card.locator('.feedback-neutral')).toBeVisible();
      await expect(card.locator('.answer-box')).toBeVisible();
    } else {
      const options = card.locator('.option');
      await expect(options).toHaveCount(4);
      const correctIndex = type === 'find_error' ? 2 : 0;
      const pick = type === 'choice' ? 1 : correctIndex;
      if (type === 'choice' && !shots.has('choice')) {
        await scrollToTopOf(page, '.round-card');
        await page.screenshot({ path: shot('03-choice-frage.png') });
      }
      await options.nth(pick).click();
      await expect(card.locator('.feedback')).toBeVisible();
      if (type === 'choice') {
        await expect(card.locator('.feedback-bad')).toBeVisible();
        if (!shots.has('choice-feedback')) {
          shots.add('choice-feedback');
          await page.waitForTimeout(240);
          await scrollToTopOf(page, '.round-card');
          await page.screenshot({ path: shot('04-choice-feedback.png') });
        }
      } else {
        await expect(card.locator('.feedback-good')).toBeVisible();
      }
      await expect(card.locator('.answer-box')).toHaveCount(0);
      await card.getByRole('button', { name: 'Antwort zeigen' }).click();
    }

    await expect(card.locator('.answer-box')).toBeVisible();
    await expect(card.locator('.answer-points li').first()).toBeVisible();
    await expect(card.getByRole('button', { name: 'Gewusst', exact: true })).toBeVisible();
    await expect(card.getByRole('button', { name: 'Nicht gewusst', exact: true })).toBeVisible();
    await expect(card.getByRole('button', { name: 'Fast', exact: true })).toHaveCount(0);
    await page.waitForTimeout(260);

    if (!shots.has(type)) {
      shots.add(type);
      await scrollToTopOf(page, '.round-card');
      await page.screenshot({ path: shot(`05-${type}-antwort.png`) });
      if (type === 'choice' || type === 'mini_case') {
        await scrollToTopOf(page, '.selfcheck');
        await page.screenshot({ path: shot(`06-${type}-selbstcheck.png`) });
      }
    }

    const selfcheck = answerInRound[type];
    await card.getByRole('button', { name: selfcheck, exact: true }).click();

    if (position < 7) {
      await expect(page.getByRole('progressbar')).toHaveAttribute(
        'aria-valuenow',
        String(position + 2),
      );
    }
  }

  expect([...seenTypes].sort()).toEqual(
    ['choice', 'cloze', 'find_error', 'mini_case', 'order', 'what_missing'].sort(),
  );

  // Rundenanalyse: ein Balken je Thema, ein Satz als nächster Schritt.
  await expect(page.getByTestId('round-analysis')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1, name: 'Runde fertig' })).toBeVisible();
  const nextStep = page.getByTestId('next-step');
  await expect(nextStep).toContainText('Als Nächstes:');
  await expect(nextStep).toContainText('wiederholen');
  const bars = page.locator('.status-row');
  const barCount = await bars.count();
  expect(barCount).toBeGreaterThanOrEqual(2);
  const statuses: string[] = [];
  for (let index = 0; index < barCount; index += 1) {
    statuses.push((await bars.nth(index).getAttribute('data-status')) as string);
  }
  expect(statuses.every((status) => ['green', 'yellow', 'red'].includes(status))).toBe(true);
  expect(statuses).toContain('red');
  expect(statuses).toContain('green');
  const redBar = page.locator(`[data-testid="analysis-${redTopic}"]`);
  await expect(redBar).toHaveAttribute('data-status', 'red');
  await expect(redBar.locator('.status-word')).toHaveText('Rot');
  await expect(page.locator('.status-word').first()).toHaveText(/Grün|Gelb|Rot/);
  await expect(page.getByRole('button', { name: 'Fast', exact: true })).toHaveCount(0);
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('07-runde-fertig.png') });

  // Persistenz: eine abgeschlossene Runde mit acht Bewertungen und Themenstatus.
  const stored = await storedState(page);
  expect(stored.rounds).toHaveLength(1);
  expect(stored.rounds[0].completedAt).toBeTruthy();
  expect(stored.rounds[0].taskIds).toHaveLength(8);
  expect(Object.keys(stored.rounds[0].outcomes)).toHaveLength(8);
  expect(stored.rounds[0].analysis?.length).toBe(barCount);
  expect(stored.topicStates[redTopic]?.status).toBe('red');
  expect(stored.activeRoundId).toBeUndefined();

  await page.getByRole('button', { name: 'Fertig', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Heute: 1 Ding' })).toBeVisible();
  await expect(page.getByText('Heute erledigt')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Noch eins starten', exact: true })).toBeVisible();
  await page.waitForTimeout(260);
  await page.screenshot({ path: shot('08-heute-fertig.png') });

  // Reload: Abschluss bleibt erhalten.
  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: 'Heute: 1 Ding' })).toBeVisible();
  await expect(page.getByText('Heute erledigt')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Noch eins starten', exact: true })).toBeVisible();

  // Lernplan bis 07.01.2027: 11 Tage, je 15–20 Minuten, rote Themen zuerst, Abnahme am Ende.
  await page.getByRole('button', { name: 'Plan', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Plan' })).toBeVisible();
  const planRows = page.locator('.plan-day');
  await expect(planRows).toHaveCount(11);
  const todayRow = page.getByTestId('plan-day-2026-12-28');
  await expect(todayRow).toContainText('Heute');
  await expect(todayRow).toContainText('15–20 Min');
  expect(await todayRow.getAttribute('data-focus')).toContain(redTopic);
  await expect(page.getByTestId('plan-day-2027-01-07')).toContainText('Abnahme');
  await expect(page.getByTestId('plan-day-2027-01-07')).toContainText('15–20 Min');
  for (let index = 0; index < 11; index += 1) {
    await expect(planRows.nth(index)).toContainText('15–20 Min');
  }
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('09-plan.png') });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(200);
  await page.screenshot({ path: shot('10-plan-ende.png') });
  await assertMobileBasics(page);

  // Analyse-Tab: alle 13 Themen als Balken, nächster Schritt, MEP-Rechner.
  await page.getByRole('button', { name: 'Analyse', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Analyse' })).toBeVisible();
  await expect(page.locator('.status-row')).toHaveCount(13);
  await expect(page.getByTestId(`topic-${redTopic}`)).toHaveAttribute('data-status', 'red');
  await expect(page.getByTestId('analysis-next')).toContainText('Als Nächstes:');
  await page.waitForFunction(() => window.scrollY === 0);
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('11-analyse.png') });

  await page.locator('summary').filter({ hasText: 'MEP-Rechner' }).click();
  const mepInput = page.getByLabel('Schriftliche Punkte');
  const mepResult = page.getByTestId('mep-result');
  await expect(mepInput).toHaveValue('43');
  await expect(mepResult).toHaveText('64');
  await mepInput.fill('50');
  await expect(mepResult).toHaveText('50');
  await mepInput.fill('75');
  await expect(mepResult).toHaveText('0');
  await expect(page.getByText('Die 50 Punkte sind bereits erreicht.', { exact: false })).toBeVisible();
  await mepInput.fill('101');
  await expect(page.getByRole('alert')).toContainText('Bitte eine ganze Zahl von 0 bis 100 eingeben.');
  await expect(mepResult).toHaveText('–');
  await mepInput.fill('43');
  await expect(mepResult).toHaveText('64');
  await expect(page.getByRole('alert')).toHaveCount(0);
  await scrollToTopOf(page, '.fold');
  await page.waitForTimeout(200);
  await page.screenshot({ path: shot('12-mep-rechner.png') });
  await assertMobileBasics(page);
  await page.locator('summary').filter({ hasText: 'MEP-Rechner' }).click();

  // Zurücksetzen mit Bestätigungsdialog.
  await page.getByRole('button', { name: 'Alles zurücksetzen', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Wirklich neu beginnen?' })).toBeVisible();
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('13-reset-dialog.png') });

  await page.getByRole('button', { name: 'Abbrechen', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  expect((await storedState(page)).rounds).toHaveLength(1);

  await page.getByRole('button', { name: 'Alles zurücksetzen', exact: true }).click();
  await page.getByRole('button', { name: 'Fortschritt löschen', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Heute: 1 Ding' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Starten', exact: true })).toBeVisible();
  const afterReset = await storedState(page);
  expect(afterReset.rounds).toEqual([]);
  expect(afterReset.topicStates).toEqual({});
  expect(afterReset.mepWritten).toBe(43);

  expect(consoleErrors, 'Konsolenfehler im gesamten Durchlauf').toEqual([]);
});

test('Runde unterbrechen, fortsetzen und nach Reload weiterlaufen', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Starten', exact: true }).click();

  const firstCard = page.getByTestId('round-card');
  const firstId = await firstCard.getAttribute('data-task-id');
  await firstCard.locator('.option').first().click();
  await firstCard.getByRole('button', { name: 'Antwort zeigen' }).click();
  await firstCard.getByRole('button', { name: 'Gewusst', exact: true }).click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2');

  const secondId = await page.getByTestId('round-card').getAttribute('data-task-id');
  expect(secondId).not.toBe(firstId);

  await page.getByRole('button', { name: 'Runde schließen' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Heute: 1 Ding' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Weiter', exact: true })).toBeVisible();
  expect((await storedState(page)).activeRoundId).toBeTruthy();

  await page.reload();
  await expect(page.getByRole('button', { name: 'Weiter', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Weiter', exact: true }).click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2');
  await expect(page.getByTestId('round-card')).toHaveAttribute('data-task-id', secondId as string);
});

test('PWA: Manifest, Icons, Service Worker und Offline-Start', async ({ page, context }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Heute: 1 Ding' })).toBeVisible();

  const manifestHref = await page.locator('link[rel="manifest"]').getAttribute('href');
  expect(manifestHref).toBe('/manifest.webmanifest');

  const manifest = await page.evaluate(async (href) => {
    const response = await fetch(href, { cache: 'no-store' });
    return response.json();
  }, manifestHref as string);

  expect(manifest.name).toBe('MEP Lernwerk');
  expect(manifest.short_name).toBe('MEP');
  expect(manifest.lang).toBe('de');
  expect(manifest.display).toBe('standalone');
  expect(manifest.id).toBe('/');
  expect(manifest.start_url).toBe('/');
  expect(manifest.scope).toBe('/');
  expect(manifest.theme_color).toBe('#0b0d10');
  expect(manifest.icons.length).toBeGreaterThanOrEqual(3);

  const sizes = new Set(manifest.icons.map((icon: { sizes: string }) => icon.sizes));
  expect(sizes.has('192x192')).toBe(true);
  expect(sizes.has('512x512')).toBe(true);
  expect(manifest.icons.some((icon: { purpose?: string }) => icon.purpose === 'maskable')).toBe(true);

  for (const icon of manifest.icons as { src: string }[]) {
    const iconUrl = new URL(icon.src, page.url()).toString();
    const response = await page.request.get(iconUrl);
    expect(response.status(), icon.src).toBe(200);
    expect(response.headers()['content-type'], icon.src).toContain('image/png');
    expect((await response.body()).length, icon.src).toBeGreaterThan(1000);
  }

  const appleTouchHref = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href');
  expect(appleTouchHref).toBe('/icons/apple-touch-icon.png');
  const appleTouchResponse = await page.request.get(
    new URL(appleTouchHref as string, page.url()).toString(),
  );
  expect(appleTouchResponse.status()).toBe(200);

  const swState = await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    return {
      activeState: registration.active?.state ?? null,
      scope: registration.scope,
      scriptURL: registration.active?.scriptURL ?? null,
    };
  });
  expect(swState.activeState).toBe('activated');
  expect(swState.scope).toBe('http://127.0.0.1:4173/');
  expect(swState.scriptURL).toBe('http://127.0.0.1:4173/sw.js');

  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));

  // Offline neu laden: Die App muss aus dem Cache starten.
  await context.setOffline(true);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { level: 1, name: 'Heute: 1 Ding' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Starten', exact: true })).toBeVisible();
  await context.setOffline(false);

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { level: 1, name: 'Heute: 1 Ding' })).toBeVisible();

  expect(pageErrors).toEqual([]);
});

test('beachtet prefers-reduced-motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Heute: 1 Ding' })).toBeVisible();
  await page.getByRole('button', { name: 'Starten', exact: true }).click();
  await expect(page.getByTestId('round-card')).toBeVisible();

  const motion = await page.evaluate(() => {
    const card = document.querySelector('.round-card');
    const button = document.querySelector('.topbar-close');
    if (!card || !button) throw new Error('Elemente fehlen');
    return {
      cardAnimation: getComputedStyle(card).animationName,
      buttonTransition: parseFloat(getComputedStyle(button).transitionDuration),
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });

  expect(motion.cardAnimation).toBe('none');
  expect(motion.buttonTransition).toBeLessThan(0.05);
  expect(motion.scrollBehavior).toBe('auto');
});
