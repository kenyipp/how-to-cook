// draws the app icons: run `node scripts/makeIcons.mjs` in mobile/ after changing the drawing
import { createRequire } from 'node:module';

// sharp comes with the website's Next.js, so the app needs no copy of its own
const sharp = createRequire(new URL('../../package.json', import.meta.url))('sharp');

const CREAM = '#faf7f2';
const ACCENT = '#a63d1a';

// a clay pot with its lid and steam, drawn around the middle of a 1024 square
const pot = (fill, gap) => `
  <g fill="none" stroke="${fill}" stroke-width="38" stroke-linecap="round">
    <path d="M392 330c-40-42 34-78 0-128"/>
    <path d="M512 312c-46-52 38-96 0-156"/>
    <path d="M632 330c-40-42 34-78 0-128"/>
  </g>
  <g fill="${fill}">
    <rect x="462" y="362" width="100" height="62" rx="28"/>
    <path d="M250 510c22-84 128-112 262-112s240 28 262 112z"/>
    <rect x="212" y="532" width="600" height="58" rx="29"/>
    <path d="M250 614h524c0 160-92 232-262 232S250 774 250 614z"/>
    <rect x="150" y="628" width="130" height="58" rx="29"/>
    <rect x="744" y="628" width="130" height="58" rx="29"/>
  </g>
  <path d="M318 678h388" stroke="${gap}" stroke-width="26" stroke-linecap="round" fill="none"/>`;

const svg = ({ background, fill, gap, scale = 1 }) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  ${background ? `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4542a"/><stop offset="1" stop-color="${background}"/></linearGradient></defs><rect width="1024" height="1024" fill="url(#g)"/>` : ''}
  <g transform="translate(512 512) scale(${scale}) translate(-512 -501)">${pot(fill, gap)}</g>
</svg>`);

const out = (name) => new URL(`../assets/${name}`, import.meta.url).pathname;

// iOS rejects an icon with transparency
await sharp(svg({ background: ACCENT, fill: CREAM, gap: ACCENT })).flatten({ background: ACCENT }).removeAlpha().png().toFile(out('icon.png'));
// Android crops the adaptive icon, so the pot stays inside the middle two thirds
await sharp(svg({ fill: CREAM, gap: ACCENT, scale: 0.78 })).png().toFile(out('android-icon-foreground.png'));
await sharp(svg({ fill: '#ffffff', gap: 'transparent', scale: 0.78 })).png().toFile(out('android-icon-monochrome.png'));

// the mark inside the app: the pot alone, its line cut through, cropped close. The app colours it.
const logo = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="138 127 748 748">
  <mask id="cut" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">${pot('#ffffff', '#000000')}</mask>
  <rect width="1024" height="1024" fill="#ffffff" mask="url(#cut)"/>
</svg>`);
await sharp(logo).png().toFile(out('logo.png'));

// a font's gear character looks different on each phone, so the app draws its own and colours it
const teeth = Array.from({ length: 8 }, (_, i) => `<rect x="79" y="14" width="34" height="44" rx="9" transform="rotate(${i * 45} 96 96)"/>`).join('');
const gear = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192">
  <mask id="hole"><rect width="192" height="192" fill="#ffffff"/><circle cx="96" cy="96" r="28" fill="#000000"/></mask>
  <g fill="#ffffff" mask="url(#hole)">${teeth}<circle cx="96" cy="96" r="62"/></g>
</svg>`);
await sharp(gear).png().toFile(out('gear.png'));
