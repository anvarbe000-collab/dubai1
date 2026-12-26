// Vercel funksiyasi: /api/login (mantiq — netlify/functions/login.mjs, ikkala xosting uchun bitta)
import handler from '../netlify/functions/login.mjs';

export const POST = handler;
