#!/usr/bin/env node
/**
 * One-off generator for the favicon / app icons and the social share image.
 *
 *   node scripts/make-brand-assets.mjs
 *
 * Outputs (committed, so builds don't need to run this):
 *   app/icon.svg, app/apple-icon.png, public/icon-192.png, public/icon-512.png,
 *   public/icon-maskable-512.png, app/opengraph-image.jpg (+ .alt.txt)
 *
 * The share image renders text with the brand fonts, so install them locally
 * before re-running, as static TTFs with these family names: "Anek Condensed"
 * (Anek Latin at width 75, weight 760), "Anek Text" (width 100, weight 500),
 * "Anek Gurmukhi FOP" (weight 700) and "Geist Mono FOP" (weight 500). They can
 * be cut from the variable files in assets/fonts with fontTools' instancer.
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = (p) => path.join(ROOT, p);

const GOLD = `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#F0DC96"/><stop offset=".55" stop-color="#C9A84C"/><stop offset="1" stop-color="#9C7A2A"/>
</linearGradient>`;

// Bold condensed "F" with a saffron dot, on the site's ink background.
const monogram = ({ radius = 14, scale = 1 } = {}) => {
  const t = (64 - 64 * scale) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>${GOLD}</defs>
  <rect width="64" height="64" rx="${radius}" fill="#0D0B09"/>
  <g transform="translate(${t} ${t}) scale(${scale})">
    <rect x="4" y="4" width="56" height="56" rx="${Math.max(0, radius - 3)}" fill="none" stroke="url(#g)" stroke-width="1.6" opacity=".55"/>
    <path d="M20 13h25v8.5H29.5v6.8h13v8.4h-13V51H20z" fill="url(#g)"/>
    <circle cx="46.5" cy="46.5" r="4.5" fill="#E8832A"/>
  </g>
</svg>`;
};

async function icons() {
  const svg = monogram();
  await writeFile(out('app/icon.svg'), `${svg}\n`);
  const square = Buffer.from(monogram({ radius: 0 }));
  const maskable = Buffer.from(monogram({ radius: 0, scale: 0.72 }));
  await sharp(square, { density: 600 }).resize(180, 180).png().toFile(out('app/apple-icon.png'));
  await sharp(Buffer.from(svg), { density: 600 }).resize(192, 192).png().toFile(out('public/icon-192.png'));
  await sharp(Buffer.from(svg), { density: 800 }).resize(512, 512).png().toFile(out('public/icon-512.png'));
  await sharp(maskable, { density: 800 }).resize(512, 512).png().toFile(out('public/icon-maskable-512.png'));
}

async function shareImage() {
  const W = 1200;
  const H = 630;
  // Flat ink, like the hero: the name in condensed capitals, the plate in its
  // brass ring, a mustard welcome sticker. No photo backdrop, no gradients.
  const dish = await sharp(out('assets/photos/butter-chicken-bowl.webp')).resize({ height: 430 }).toBuffer();
  const base = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="#15110D"/>
    <circle cx="905" cy="300" r="246" fill="none" stroke="#B8974F" stroke-width="1.5" stroke-dasharray="1.5 9" stroke-linecap="round" opacity=".8"/>
  </svg>`);
  const text = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <text x="64" y="84" font-family="Geist Mono FOP" font-size="19" letter-spacing="1" fill="#EFE7D6" fill-opacity=".72">PUNJABI KITCHEN — OLD RAJINDER NAGAR, NEW DELHI</text>
    <text x="60" y="282" font-family="Anek Condensed" font-weight="700" font-size="184" letter-spacing="-2" fill="#EFE7D6">FLAVOURS</text>
    <text x="64" y="370" font-family="Anek Condensed" font-weight="700" font-size="74" fill="#E9B425">OF</text>
    <text x="156" y="450" font-family="Anek Condensed" font-weight="700" font-size="184" letter-spacing="-2" fill="#EFE7D6">PUNJAB</text>
    <text x="64" y="562" font-family="Geist Mono FOP" font-size="19" letter-spacing="1" fill="#E9B425">DINE-IN · TAKEAWAY · DELIVERY · CATERING</text>
    <g transform="translate(1072 508) rotate(-12)">
      <circle r="76" fill="#E9B425"/>
      <text y="-4" text-anchor="middle" font-family="Anek Gurmukhi FOP" font-weight="700" font-size="25" fill="#15110D">ਜੀ ਆਇਆਂ ਨੂੰ</text>
      <text y="26" text-anchor="middle" font-family="Geist Mono FOP" font-size="12" letter-spacing="1" fill="#15110D">WELCOME</text>
    </g>
  </svg>`);
  await sharp(base)
    .composite([{ input: dish, left: 905 - 215, top: 300 - 215 }, { input: text }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(out('app/opengraph-image.jpg'));
  await writeFile(
    out('app/opengraph-image.alt.txt'),
    'Flavours Of Punjab — the name in large capitals beside a bowl of butter chicken on a dark background',
  );
}

await icons();
await shareImage();
console.log('Brand assets written.');
