import { randomUUID } from 'node:crypto';
import { json, verify } from '../lib/auth.mjs';
import { openStore } from '../lib/store.mjs';

const TYPES = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' };
const LIMIT = 4 * 1024 * 1024; // brauzer rasmni oldindan kichraytiradi

/** POST /api/upload  (tana — rasm, Authorization: Bearer <token>) → { url } */
export default async (request) => {
  if (request.method !== 'POST') return json({ error: 'POST kerak' }, 405);
  if (!verify(request)) return json({ error: 'Qaytadan kiring' }, 401);
  const type = (request.headers.get('content-type') || '').split(';')[0];
  if (!TYPES[type]) return json({ error: 'Faqat JPG, PNG yoki WEBP' }, 415);
  const data = await request.arrayBuffer();
  if (!data.byteLength || data.byteLength > LIMIT) return json({ error: 'Rasm juda katta' }, 413);
  const key = `${randomUUID()}.${TYPES[type]}`;
  const store = await openStore('images');
  await store.setBinary(key, data, type);
  return json({ url: `/api/img?key=${key}` });
};
