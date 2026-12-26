/**
 * src/assets/*.jpg, *.mp4 → public/ (webp, h264, ovozsiz). Nomida mazmun kodi — kesh eskirmaydi.
 * Nomlar src/data/content.js dagi `images` / `videos` ga va index.html ga o'zi yoziladi.   npm run images
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const path = (rel) => decodeURIComponent(new URL(rel, import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const asset = (id, ext = 'jpg') => path(`../src/assets/snapgram.io_${id}.${ext}`);
const pub = path('../public/');
const tmp = mkdtempSync(join(tmpdir(), 'aiza-'));
readdirSync(pub).filter((file) => /\.(webp|mp4)$/.test(file)).forEach((file) => unlinkSync(join(pub, file)));

const names = {};
const put = (key, ext, data) => {
  const file = `${key}-${createHash('sha1').update(data).digest('hex').slice(0, 8)}.${ext}`;
  writeFileSync(join(pub, file), data);
  names[key] = `/${file}`;
  console.log(file, `${Math.round(data.length / 1024)} kB`);
};
const photo = async (key, id, width, quality = 80, crop) => {
  let image = sharp(asset(id));
  if (crop) image = image.extract(crop); // suratning oq hoshiyasi olib tashlanadi
  put(key, 'webp', await image.resize({ width, withoutEnlargement: true }).webp({ quality }).toBuffer());
};
await Promise.all([
  photo('hero', 'lqrhhxqgqlfr', 1300, 82),
  photo('closer', '4sl0ti380t9j', 3273, 82), // yaqinlashganda ham tiniq
  photo('closer-s', '4sl0ti380t9j', 1500, 82),
  photo('refy', 'jykn5qbfp100', 1200, 80, { left: 433, top: 176, width: 2500, height: 3743 }),
  photo('refy-lips', '6r85uyjv95tw', 1100, 80, { left: 175, top: 216, width: 2922, height: 3663 }),
  photo('kayali', '3znf399jkewj', 1067, 84),
]);

const video = (key, id, start, width, crf) => {
  const out = join(tmp, `${key}.mp4`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(start), '-i', asset(id, 'mp4'), '-an', '-vf', `scale=${width}:-2,fps=30`, '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', String(crf), '-preset', 'slow', '-movflags', '+faststart', out]);
  put(key, 'mp4', readFileSync(out));
  const still = join(tmp, `${key}.png`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', out, '-frames:v', '1', still]);
  return sharp(still).webp({ quality: 78 }).toBuffer().then((data) => put(`${key}-poster`, 'webp', data));
};
await video('faces', 'onvwueneprdc', 3, 640, 26); // boshida setka to'lguncha bo'lgan qismi kesiladi
await video('look', 'te49hxjxil81', 0, 360, 24);

const replace = (file, edit) => writeFileSync(path(file), edit(readFileSync(path(file), 'utf8')));
replace('../src/data/content.js', (text) => Object.entries(names).reduce((all, [key, url]) => all.replace(new RegExp(`'/${key}-[0-9a-f]{8}\\.(webp|mp4)'`, 'g'), `'${url}'`), text));
replace('../index.html', (text) => text.replace(/\/hero-[0-9a-f]{8}\.webp/g, names.hero));
