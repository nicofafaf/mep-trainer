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
    const top = element.getBoundingClientRect().top + window.scrollY - 70;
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

test('tägliche Runde, Bewertung, Persistenz, Fächer und MEP-Rechner', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${error.message}`));

  await page.goto('/');
  await page.evaluate(() => document.fonts.ready.then(() => true));

  await expect(page.getByRole('heading', { level: 1, name: 'Tagesrunde' })).toBeVisible();
  await expect(page.getByText('Begriff des Tages', { exact: true })).toBeVisible();
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('01-heute-begriff.png') });

  // Schritt 1: Begriff des Tages
  await page.getByRole('button', { name: 'Weiter zum Abruf' }).click();
  await expect(page.getByText('Abruf 1 von 3')).toBeVisible();

  // Schritt 2: drei Abrufkarten mit Freitext, Musterantwort und Selbstcheck
  const ratings = [/^Gewusst/, /^Fast/, /^Nicht gewusst/];
  for (let index = 0; index < ratings.length; index += 1) {
    await expect(page.getByText(`Abruf ${index + 1} von 3`)).toBeVisible();
    const answer = page.getByLabel('Deine Antwort');
    const submit = page.getByRole('button', { name: 'Antwort abgeben' });

    await expect(submit).toBeDisabled();
    await answer.fill(
      index === 0
        ? 'Erst die Definition, dann ein eigenes Beispiel aus einem Projekt.'
        : index === 1
          ? 'Ich nenne die wichtigsten Stichpunkte und denke laut.'
          : 'Hier fällt mir nur ein Teil ein.',
    );
    if (index === 0) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: shot('02-abruf-frage.png') });
    }
    await submit.click();

    await expect(page.getByRole('heading', { name: 'Musterantwort' })).toBeVisible();
    if (index === 0) {
      await page.waitForTimeout(320);
      await scrollToTopOf(page, '.step-panel');
      await page.screenshot({ path: shot('03-abruf-muster.png') });
      await scrollToTopOf(page, '.selfcheck');
      await page.screenshot({ path: shot('03b-abruf-selbstcheck.png') });
      await assertMobileBasics(page);
    }
    await page.getByRole('button', { name: ratings[index] }).click();
  }

  // Schritt 3: Anwendungsfall mit Musterlösung und freiwilliger Selbstbewertung
  await expect(page.getByText('Anwendungsfall', { exact: true })).toBeVisible();
  await page
    .getByLabel('Deine Antwort')
    .fill('Ich trenne funktional und nicht funktional und begründe jede Priorität.');
  await scrollToTopOf(page, '.step-panel');
  await page.screenshot({ path: shot('04-anwendung.png') });
  await page.getByRole('button', { name: 'Antwort abgeben' }).click();
  await expect(page.getByRole('heading', { name: 'Musterlösung' })).toBeVisible();
  await expect(page.getByText('Anwendungsfall', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Stimmig', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Stimmig', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.waitForTimeout(320);
  await scrollToTopOf(page, '.reveal');
  await page.screenshot({ path: shot('04b-anwendung-muster.png') });
  await scrollToTopOf(page, '.selfcheck');
  await page.screenshot({ path: shot('04c-anwendung-bewertung.png') });
  await assertMobileBasics(page);

  await page.getByRole('button', { name: 'Weiter zum Merksatz' }).click();

  // Schritt 4: eigenen Merksatz formulieren, Muster öffnen, Tag abschließen
  await expect(page.getByLabel('Dein Merksatz')).toBeVisible();
  await page.getByLabel('Dein Merksatz').fill('Was und wozu ins Lastenheft, wie und womit ins Pflichtenheft.');
  await page.getByRole('button', { name: 'Muster-Merksatz zeigen' }).click();
  await expect(page.getByRole('heading', { name: 'Muster-Merksatz' })).toBeVisible();
  await page.waitForTimeout(320);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.screenshot({ path: shot('05-merksatz.png') });
  await assertMobileBasics(page);

  await page.getByRole('button', { name: 'Tag abschließen' }).click();
  await expect(page.getByRole('heading', { name: 'Tagesrunde abgeschlossen' })).toBeVisible();
  await page.waitForTimeout(320);
  await page.waitForFunction(() => window.scrollY === 0);
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('06-abschluss.png') });
  await scrollToTopOf(page, '.recap');
  await page.screenshot({ path: shot('06b-abschluss-recap.png') });

  // Fortschritt liegt in localStorage: 3 Karten, Fächer 2/1/1, MEP 43, Bewertung fit
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('mep-lernwerk:v1') ?? 'null'));
  expect(stored).not.toBeNull();
  const completedLog = Object.values(stored.logs).find(
    (log): log is Record<string, unknown> => Boolean((log as { completedAt?: string }).completedAt),
  ) as
    | {
        recallCardIds: string[];
        recallRatings: Record<string, string>;
        applicationRating?: string;
        applicationDraft: string;
        mnemonicDraft: string;
        termSeen: boolean;
        applicationDone: boolean;
      }
    | undefined;
  expect(completedLog).toBeDefined();
  expect(completedLog?.recallCardIds).toHaveLength(3);
  expect(Object.keys(completedLog?.recallRatings ?? {})).toHaveLength(3);
  expect(completedLog?.applicationRating).toBe('fit');
  expect(completedLog?.mnemonicDraft).toContain('Lastenheft');
  expect(completedLog?.applicationDone).toBe(true);
  expect(stored.mepWritten).toBe(43);
  expect(Object.keys(stored.cardProgress)).toHaveLength(3);
  expect(completedLog?.recallCardIds.map((id) => stored.cardProgress[id].box)).toEqual([2, 1, 1]);
  expect(consoleErrors, 'Konsolenfehler im Durchlauf').toEqual([]);

  // Reload: Abschluss und Fortschritt bleiben erhalten
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Tagesrunde abgeschlossen' })).toBeVisible();

  await page.getByRole('button', { name: 'Fortschritt', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Fortschritt' })).toBeVisible();
  await expect(page.getByTestId('streak-value')).toHaveText('1');
  await expect(page.getByTestId('days-value')).toHaveText('1');
  await expect(page.getByTestId('due-value')).toHaveText('0');
  await expect(page.locator('.area-row')).toHaveCount(10);
  await expect(page.locator('.weak-row')).toHaveCount(3);
  await page.waitForFunction(() => window.scrollY === 0);
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('08-fortschritt.png') });

  // MEP-Rechner: Startwert 43 → 64, Formel und Eingabeprüfung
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
  await scrollToTopOf(page, '.mep-panel');
  await page.screenshot({ path: shot('08b-mep-rechner.png') });

  // Unterer Fortschrittsbereich mit schwächsten Bereichen
  await scrollToTopOf(page, '#weak-title');
  await page.screenshot({ path: shot('09-fortschritt-unten.png') });
  await scrollToTopOf(page, '.install-panel');
  await page.screenshot({ path: shot('09b-iphone-reset.png') });
  await assertMobileBasics(page);

  // Karten und Fächer nach dem Reload
  await page.getByRole('button', { name: 'Karten', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Karten' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Die fünf Fächer/ })).toBeVisible();
  const boxRows = page.locator('.box-row');
  await expect(boxRows).toHaveCount(5);
  await expect(boxRows.nth(0)).toContainText('60 Karten');
  await expect(boxRows.nth(1)).toContainText('2 Karten');
  await expect(boxRows.nth(2)).toContainText('1 Karte');
  await expect(boxRows.nth(3)).toContainText('0 Karten');
  await expect(boxRows.nth(4)).toContainText('0 Karten');
  await page.waitForFunction(() => window.scrollY === 0);
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('07-karten.png') });

  // Zurücksetzen mit Bestätigungsdialog
  await page.getByRole('button', { name: 'Fortschritt', exact: true }).click();
  await page.getByRole('button', { name: 'Alles zurücksetzen', exact: true }).scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Alles zurücksetzen', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Wirklich neu beginnen?' })).toBeVisible();
  await assertMobileBasics(page);
  await page.screenshot({ path: shot('10-reset-dialog.png') });

  await page.getByRole('button', { name: 'Abbrechen', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.getByTestId('streak-value')).toHaveText('1');

  await page.getByRole('button', { name: 'Alles zurücksetzen', exact: true }).click();
  await page.getByRole('button', { name: 'Fortschritt löschen', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Tagesrunde' })).toBeVisible();
  await expect(page.getByText('Begriff des Tages', { exact: true })).toBeVisible();
  const afterReset = await page.evaluate(() => JSON.parse(localStorage.getItem('mep-lernwerk:v1') ?? 'null'));
  expect(Object.keys(afterReset.cardProgress)).toHaveLength(0);
  expect(afterReset.mepWritten).toBe(43);
  expect(Object.values(afterReset.logs).some((log) => Boolean((log as { completedAt?: string }).completedAt))).toBe(false);

  expect(consoleErrors, 'Konsolenfehler im gesamten Durchlauf').toEqual([]);
});

test('PWA: Manifest, Icons, Service Worker und Offline-Start', async ({ page, context }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Tagesrunde' })).toBeVisible();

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
  await expect(page.getByRole('heading', { level: 1, name: 'Tagesrunde' })).toBeVisible();
  await expect(page.getByText('Begriff des Tages', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Weiter zum Abruf' })).toBeVisible();
  await context.setOffline(false);

  // Kurswechsel zurück online
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { level: 1, name: 'Tagesrunde' })).toBeVisible();

  expect(pageErrors).toEqual([]);
});

test('beachtet prefers-reduced-motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Tagesrunde' })).toBeVisible();

  const motion = await page.evaluate(() => {
    const panel = document.querySelector('.step-panel');
    const button = document.querySelector('.btn');
    if (!panel || !button) throw new Error('Elemente fehlen');
    return {
      panelAnimation: getComputedStyle(panel).animationName,
      buttonTransition: parseFloat(getComputedStyle(button).transitionDuration),
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });

  expect(motion.panelAnimation).toBe('none');
  expect(motion.buttonTransition).toBeLessThan(0.05);
  expect(motion.scrollBehavior).toBe('auto');
});
