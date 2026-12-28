import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const local = resolve(root, '.chromium-libs');
const libraryDir = resolve(local, 'usr/lib/x86_64-linux-gnu');
const fontDir = resolve(local, 'usr/share/fonts');
const cacheDir = resolve(local, 'font-cache');
const fontConfig = resolve(local, 'fonts.conf');

/**
 * Normalerweise startet Playwright seinen eigenen Chromium mit den Systembibliotheken.
 * In schlanken Linux-Umgebungen fehlen diese. Liegen sie unter .chromium-libs/,
 * werden Bibliothekspfad und eine kleine Fontconfig-Datei für den Testlauf gesetzt.
 * Das Verzeichnis ist nicht Teil des Projekts und wird nicht eingecheckt.
 */
export async function getChromiumLaunchOptions(executablePath) {
  if (!existsSync(libraryDir) || !existsSync(fontDir)) return {};

  mkdirSync(cacheDir, { recursive: true });
  writeFileSync(
    fontConfig,
    `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <dir>${fontDir}</dir>
  <cachedir>${cacheDir}</cachedir>
  <alias><family>sans-serif</family><prefer><family>Liberation Sans</family></prefer></alias>
  <alias><family>serif</family><prefer><family>Liberation Serif</family></prefer></alias>
  <alias><family>monospace</family><prefer><family>Liberation Mono</family></prefer></alias>
</fontconfig>
`,
  );

  process.env.LD_LIBRARY_PATH = [libraryDir, process.env.LD_LIBRARY_PATH]
    .filter(Boolean)
    .join(':');
  process.env.FONTCONFIG_FILE = fontConfig;

  return { executablePath, args: ['--no-sandbox'] };
}
