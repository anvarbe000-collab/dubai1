/**
 * Favicon, iPhone ikonkasi va link preview (public/og-<kod>.jpg).   npm run brand:assets
 * Preview dizayni — scripts/og.html (1200×630); undan olingan surat src/assets/og.png.
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const path = (rel) => decodeURIComponent(new URL(rel, import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const pub = (file) => path(`../public/${file}`);
// TODO: joylashda tasdiqlang — sayt manzili
const SITE = 'https://aizaq.vercel.app';

// lavanda devor va yonoqdagi qizillik
const icon = (round) => `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 36 36"><rect width="36" height="36" rx="${round}" fill="#d1d1e5"/><path d="M9.500 27 18 8l8.500 19M12.600 20.500h10.800" fill="none" stroke="#1b1518" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
writeFileSync(pub('favicon.svg'), `${icon(8)}\n`);
await sharp(Buffer.from(icon(0)), { density: 400 }).resize(180, 180).png().toFile(pub('apple-touch-icon.png'));

const og = await sharp(path('../src/assets/og.png')).resize(1200, 630).jpeg({ quality: 88, mozjpeg: true }).toBuffer();
const file = `og-${createHash('sha1').update(og).digest('hex').slice(0, 8)}.jpg`;
readdirSync(pub('')).filter((name) => /^og-.*\.jpg$/.test(name)).forEach((name) => unlinkSync(pub(name)));
writeFileSync(pub(file), og);
const html = path('../index.html');
writeFileSync(html, readFileSync(html, 'utf8').replace(/https:\/\/[^"]*\/og-[^"]*\.jpg/g, `${SITE}/${file}`));
console.log(file);
