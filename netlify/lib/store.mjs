/**
 * Saqlash joyi: Vercel'da — Vercel Blob (yopiq ombor har mijozga alohida); Netlify'da — Netlify Blobs (sozlash shart emas), kompyuterda
 * (npm run dev / npm run preview, LOCAL_STORE o'rnatilgan) — oddiy papka.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

function folderStore(dir) {
  const file = (key) => join(dir, encodeURIComponent(key));
  return {
    async getJSON(key) {
      try {
        return JSON.parse(await readFile(file(key), 'utf8'));
      } catch {
        return null;
      }
    },
    async setJSON(key, value) {
      await mkdir(dir, { recursive: true });
      await writeFile(file(key), JSON.stringify(value));
    },
    async getBinary(key) {
      try {
        const meta = JSON.parse(await readFile(`${file(key)}.meta`, 'utf8'));
        return { data: await readFile(file(key)), contentType: meta.contentType };
      } catch {
        return null;
      }
    },
    async setBinary(key, data, contentType) {
      await mkdir(dir, { recursive: true });
      await writeFile(file(key), Buffer.from(data));
      await writeFile(`${file(key)}.meta`, JSON.stringify({ contentType }));
    },
  };
}

async function blobStore(name) {
  const { getStore } = await import('@netlify/blobs');
  const store = getStore({ name, consistency: 'strong' });
  return {
    getJSON: (key) => store.get(key, { type: 'json' }),
    setJSON: (key, value) => store.setJSON(key, value),
    async getBinary(key) {
      const found = await store.getWithMetadata(key, { type: 'arrayBuffer' });
      return found ? { data: found.data, contentType: found.metadata?.contentType } : null;
    },
    setBinary: (key, data, contentType) => store.set(key, data, { metadata: { contentType } }),
  };
}

async function vercelStore(name) {
  const { get, put } = await import('@vercel/blob');
  const read = async (key, useCache) => {
    const found = await get(`${name}/${key}`, { access: 'private', useCache });
    return found?.statusCode === 200 ? found : null;
  };
  const write = (key, data, contentType) =>
    put(`${name}/${key}`, data, { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType });
  return {
    // matn — keshsiz (saqlangach darhol yangisi o'qilsin)
    async getJSON(key) {
      const found = await read(`${key}.json`, false);
      return found ? new Response(found.stream).json() : null;
    },
    setJSON: (key, value) => write(`${key}.json`, JSON.stringify(value), 'application/json'),
    async getBinary(key) {
      const found = await read(key, true);
      return found ? { data: await new Response(found.stream).arrayBuffer(), contentType: found.blob.contentType } : null;
    },
    setBinary: (key, data, contentType) => write(key, Buffer.from(data), contentType),
  };
}

export function openStore(name) {
  const local = process.env.LOCAL_STORE;
  if (!local && process.env.VERCEL) return vercelStore(name);
  return local ? Promise.resolve(folderStore(join(local, name))) : blobStore(name);
}
