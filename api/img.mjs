// Vercel funksiyasi: /api/img (mantiq — netlify/functions/img.mjs, ikkala xosting uchun bitta)
import handler from '../netlify/functions/img.mjs';

export const GET = handler;
