import { checkPassword, issueToken, json } from '../lib/auth.mjs';

/** POST /api/login  { login, password } → { token } */
export default async (request) => {
  if (request.method !== 'POST') return json({ error: 'POST kerak' }, 405);
  const body = await request.json().catch(() => ({}));
  if (!checkPassword(body.login ?? '', body.password ?? '')) {
    // taxmin qilib ko'rishni sekinlashtirish
    await new Promise((resolve) => setTimeout(resolve, 800));
    return json({ error: 'Login yoki parol noto‘g‘ri' }, 401);
  }
  return json({ token: issueToken() });
};
