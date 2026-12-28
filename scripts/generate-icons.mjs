import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { getChromiumLaunchOptions } from './chromium.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const iconsDir = resolve(here, '../public/icons');

const monogram = `
  <path d="M132 356V160h37l87 118 87-118h37v196h-39V232l-85 110-85-110v124z" fill="#c9a227"/>
  <rect x="200" y="388" width="112" height="6" rx="3" fill="#f2efe9" fill-opacity="0.9"/>
`;

const regularFrame = `
  <rect x="44" y="44" width="424" height="424" rx="78" fill="none" stroke="#c9a227" stroke-width="7"/>
  <rect x="62" y="62" width="388" height="388" rx="62" fill="none" stroke="#f2efe9" stroke-opacity="0.14" stroke-width="2"/>
`;

function artwork(maskable) {
  if (maskable) {
    return `<g transform="translate(256 256) scale(0.82) translate(-256 -256)">${monogram}</g>`;
  }
  return `${regularFrame}${monogram}`;
}

function iconHtml(size, maskable) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    html,body{margin:0;padding:0;background:#0b0d10;width:${size}px;height:${size}px;overflow:hidden}
    svg{display:block;width:${size}px;height:${size}px}
  </style></head><body>
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512" role="img" aria-label="MEP Lernwerk">
      <rect width="512" height="512" fill="#0b0d10"/>
      ${artwork(maskable)}
    </svg>
  </body></html>`;
}

const outputs = [
  { file: 'icon-192.png', size: 192, maskable: false },
  { file: 'icon-512.png', size: 512, maskable: false },
  { file: 'icon-maskable-512.png', size: 512, maskable: true },
  { file: 'apple-touch-icon.png', size: 180, maskable: false },
];

await mkdir(iconsDir, { recursive: true });
const browser = await chromium.launch(
  await getChromiumLaunchOptions(chromium.executablePath()),
);
const page = await browser.newPage({ deviceScaleFactor: 1 });

for (const output of outputs) {
  await page.setViewportSize({ width: output.size, height: output.size });
  await page.setContent(iconHtml(output.size, output.maskable), { waitUntil: 'load' });
  await page.screenshot({
    path: resolve(iconsDir, output.file),
    clip: { x: 0, y: 0, width: output.size, height: output.size },
  });
  console.log(`Icon geschrieben: ${output.file} (${output.size} × ${output.size})`);
}

await browser.close();
