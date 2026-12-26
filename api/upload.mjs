// Vercel funksiyasi: /api/upload (mantiq — netlify/functions/upload.mjs, ikkala xosting uchun bitta)
import handler from '../netlify/functions/upload.mjs';

export const POST = handler;
