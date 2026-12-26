/**
 * Admin kirishi. Login va parol — ADMIN_LOGIN / ADMIN_PASSWORD: Vercel'da Settings → Environment Variables,
 * kompyuterda .env.admin fayli (git'ga tushmaydi). Kod ochiq: parol bu yerga yozilmaydi; parol berilmasa admin yopiq.
 * Token: muddat + HMAC imzo, 7 kun amal qiladi. Parol o'zgarsa, eski tokenlar bekor bo'ladi.
 */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const LOGIN = () => process.env.ADMIN_LOGIN || 'admin';
const PASSWORD = () => process.env.ADMIN_PASSWORD || '';
const SECRET = () => process.env.ADMIN_SECRET || createHash('sha256').update(`stomvizitka:${LOGIN()}:${PASSWORD()}`).digest('hex');
const WEEK = 7 * 24 * 60 * 60 * 1000;

const sign = (payload) => createHmac('sha256', SECRET()).update(payload).digest('base64url');
const same = (a, b) => {
  const x = createHash('sha256').update(String(a)).digest();
  const y = createHash('sha256').update(String(b)).digest();
  return timingSafeEqual(x, y);
};

export function checkPassword(login, password) {
  if (!PASSWORD()) return false;
  // ikkalasi ham tekshiriladi (birinchisi xato bo'lsa ham) — vaqt bo'yicha farq bo'lmasin
  const okLogin = same(login, LOGIN());
  const okPassword = same(password, PASSWORD());
  return okLogin && okPassword;
}

export function issueToken() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + WEEK })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function verify(request) {
  if (!PASSWORD()) return false;
  const header = request.headers.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const [payload, signature] = token.split('.');
  if (!payload || !signature || !same(signature, sign(payload))) return false;
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Date.now();
  } catch {
    return false;
  }
}

export const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
