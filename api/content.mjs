// Vercel funksiyasi: /api/content (mantiq — netlify/functions/content.mjs, ikkala xosting uchun bitta)
import handler from '../netlify/functions/content.mjs';

export const GET = handler;
export const PUT = handler;
