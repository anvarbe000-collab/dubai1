import { json, verify } from '../lib/auth.mjs';
import { openStore } from '../lib/store.mjs';

const KEY = 'site-aizaq'; // har mijozga alohida — eski saytning saqlangan matni yangisiga tushmasin
const TAG = 'site-content'; // Vercel CDN keshi yorlig'i
const LIMIT = 1024 * 1024; // 1 MB matn — rasmlar alohida saqlanadi

/**
 * Vercel: mehmonlarga matn CDN'dan beriladi (ombor so'rovlari cheklangan — bepul tarifda oyiga 10 000),
 * saqlanganda kesh darhol tozalanadi. Tozalash ishlamasa — ko'pi bilan 5 daqiqada o'zi yangilanadi.
 */
const cached = (response) => {
  if (!process.env.VERCEL) return response;
  response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  response.headers.set('Vercel-CDN-Cache-Control', 'max-age=300');
  response.headers.set('Vercel-Cache-Tag', TAG);
  return response;
};

async function purge() {
  if (!process.env.VERCEL) return;
  try {
    const { dangerouslyDeleteByTag } = await import('@vercel/functions');
    await dangerouslyDeleteByTag(TAG);
  } catch (error) {
    console.error('CDN keshi tozalanmadi:', error);
  }
}

/**
 * GET  /api/content → { content } (admin hali saqlamagan bo'lsa — null)
 * PUT  /api/content  { content }  (Authorization: Bearer <token>)
 */
export default async (request) => {
  const store = await openStore('content');

  if (request.method === 'GET') {
    const saved = await store.getJSON(KEY);
    const response = json({ content: saved?.content ?? null, updatedAt: saved?.updatedAt ?? null });
    // admin (token bilan) har doim yangisini oladi
    return verify(request) ? response : cached(response);
  }

  if (request.method === 'PUT') {
    if (!verify(request)) return json({ error: 'Qaytadan kiring' }, 401);
    const text = await request.text();
    if (text.length > LIMIT) return json({ error: 'Juda katta' }, 413);
    let body;
    try {
      body = JSON.parse(text);
    } catch {
      return json({ error: 'JSON xato' }, 400);
    }
    const content = body?.content;
    if (!content || typeof content !== 'object' || Array.isArray(content)) return json({ error: 'content kerak' }, 400);
    const updatedAt = new Date().toISOString();
    // oldingi holat ham saqlanadi — xato bo'lsa qaytarish mumkin
    const previous = await store.getJSON(KEY);
    if (previous) await store.setJSON(`${KEY}-oldingi`, previous);
    await store.setJSON(KEY, { content, updatedAt });
    await purge();
    return json({ ok: true, updatedAt });
  }

  return json({ error: 'GET yoki PUT' }, 405);
};
