import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { INDUSTRIES } from '../../lib/site/catalog.ts';
import { SCREENS } from './screens.mjs';
import { page } from './ui.mjs';

const OUT = 'public/images/products';
const SCALE = 3;
const WIDTH = 384;
const HEIGHT = 240;
const COLUMNS = 4;

const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((path) => path && existsSync(path));
if (!browser) throw new Error('Chrome or Edge not found. Set CHROME_PATH.');

const products = INDUSTRIES.flatMap((industry) =>
  industry.products.map((product) => {
    const key = `${industry.slug}/${product.slug}`;
    if (!SCREENS[key]) throw new Error(`No screen defined for ${key}`);
    return { key, body: SCREENS[key] };
  }),
);

const work = mkdtempSync(join(tmpdir(), 'screens-'));
const html = join(work, 'sheet.html');
const shot = join(work, 'sheet.png');
writeFileSync(html, page(products.map((product) => product.body)));

const rows = Math.ceil(products.length / COLUMNS);
execFileSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  `--user-data-dir=${join(work, 'profile')}`,
  `--force-device-scale-factor=${SCALE}`,
  `--window-size=${WIDTH * COLUMNS},${HEIGHT * rows}`,
  '--virtual-time-budget=15000',
  `--screenshot=${shot}`,
  pathToFileURL(html).href,
]);

for (const [index, { key }] of products.entries()) {
  const file = join(OUT, `${key}.webp`);
  mkdirSync(join(file, '..'), { recursive: true });
  await sharp(shot)
    .extract({
      left: (index % COLUMNS) * WIDTH * SCALE,
      top: Math.floor(index / COLUMNS) * HEIGHT * SCALE,
      width: WIDTH * SCALE,
      height: HEIGHT * SCALE,
    })
    .resize(768, 480)
    .webp({ quality: 86 })
    .toFile(file);
}

rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
console.log(`Wrote ${products.length} product screens to ${OUT}`);
