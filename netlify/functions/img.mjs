import { openStore } from '../lib/store.mjs';

/** GET /api/img?key=… — admin yuklagan rasm (nomi tasodifiy, o'zgarmaydi → uzoq kesh) */
export default async (request) => {
  const key = new URL(request.url).searchParams.get('key') || '';
  if (!/^[\w-]+\.(webp|jpg|png)$/.test(key)) return new Response('Not found', { status: 404 });
  const store = await openStore('images');
  const found = await store.getBinary(key);
  if (!found) return new Response('Not found', { status: 404 });
  return new Response(found.data, {
    headers: {
      'Content-Type': found.contentType || 'image/webp',
      'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
    },
  });
};
