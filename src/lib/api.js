/** Server bilan aloqa: /api/* (Vercel — api/*.mjs; Netlify — _redirects orqali netlify/functions) */
const BASE = '/api';
const TOKEN_KEY = 'aizaq:admin-token';

export function getToken() {
  try {
    const raw = localStorage.getItem(TOKEN_KEY);
    if (!raw) return null;
    const [payload] = raw.split('.');
    const { exp } = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    return exp > Date.now() ? raw : null;
  } catch {
    return null;
  }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // saqlab bo'lmasa — keyingi safar qayta kiriladi
  }
}

async function request(path, options = {}) {
  const response = await fetch(`${BASE}/${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || `HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return data;
}

/** Saqlangan matn (yo'q bo'lsa — null). Admin'da — token bilan, keshsiz eng yangisi. */
export async function fetchContent(signal, fresh = false) {
  const data = fresh
    ? await request(`content?fresh=${Date.now()}`, { signal, cache: 'no-store', headers: { Authorization: `Bearer ${getToken()}` } })
    : await request('content', { signal, cache: 'no-store' });
  return data.content ?? null;
}

export async function login(user, password) {
  const data = await request('login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ login: user, password }),
  });
  setToken(data.token);
  return data.token;
}

export async function saveContent(content) {
  return request('content', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
    body: JSON.stringify({ content }),
  });
}

/** Rasmni brauzerda kichraytirib (eng uzun tomoni ≤ max) yuklaydi, URL qaytaradi */
export async function uploadImage(file, max = 1600) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.85));
  // eski Safari webp yozolmaydi — unda JPEG
  const body = blob && blob.type === 'image/webp' ? blob : await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.86));
  const data = await request('upload', {
    method: 'POST',
    headers: { 'Content-Type': body.type, Authorization: `Bearer ${getToken()}` },
    body,
  });
  return data.url;
}
