import { useEffect, useMemo, useState } from 'react';
import { ContentContext } from './context';
import { defaultContent, PRICES_VERSION } from './content';
import { fetchContent } from '../lib/api';
import { merge } from '../lib/merge';

/** Saqlanmaydigan, hisoblanadigan qiymatlar: havolalar */
function derive(raw) {
  const nick = (raw.contacts.instagram || '').replace(/^@/, '').trim();
  return {
    ...raw,
    contacts: {
      email: (raw.contacts.email || '').trim(),
      instagram: nick,
      instagramUrl: nick ? `https://instagram.com/${nick}` : '',
      dmUrl: nick ? `https://ig.me/m/${nick}` : '',
    },
  };
}

/**
 * Sayt matni: avval sukut bo'yicha (content.js), keyin admin'da saqlangani.
 * Saqlangan matn kelguncha (ko'pi bilan 2,5 s) sahifa chizilmaydi — eski matn
 * bir lahza ko'rinib, keyin almashib qolmasin. Funksiya yo'q bo'lsa (masalan,
 * dist qo'lda tashlangan) — darhol sukut bo'yicha matn.
 */
/**
 * Boshqa versiyada (yoki oldingi mijoz uchun) saqlangan ma'lumot — e'tiborsiz: ro'yxatlar va
 * matnlar tuzilmasi boshqa, aralashsa saytda begona matn chiqadi (PRICES_VERSION).
 */
function upgrade(saved) {
  if (!saved || saved.pricesVersion !== PRICES_VERSION) return null;
  return saved;
}

export function ContentProvider({ children }) {
  const [raw, setRaw] = useState(defaultContent);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    // /admin: saqlangan matn aniq yuklanmaguncha ochilmaydi — aks holda «Saqlash» uni
    // sukut bo'yicha matn bilan bosib yuborardi. Shuning uchun u yerda muddat ham yo'q.
    const admin = window.location.pathname.startsWith('/admin');
    const timer = admin ? 0 : setTimeout(() => setReady(true), 2500);
    fetchContent(controller.signal, admin)
      .then((saved) => {
        if (upgrade(saved)) setRaw(merge(defaultContent, upgrade(saved)));
        clearTimeout(timer);
        setReady(true);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        clearTimeout(timer);
        if (admin) setFailed(true);
        else setReady(true);
      });
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  // Ochiq turgan sayt ham admin'dagi o'zgarishni ko'rsin: oynaga qaytilganda
  // saqlangan matn qayta olinadi (doimiy so'rov yo'q — ombor limiti tejaladi). /admin'da emas — u yerda
  // saqlanmagan tahrir ustidan yozib yubormaslik uchun.
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.pathname.startsWith('/admin')) return undefined;
    let last = '';
    const refresh = () => {
      if (document.hidden) return;
      fetchContent()
        .then((saved) => {
          if (!upgrade(saved)) return;
          const key = JSON.stringify(saved);
          if (key === last) return;
          last = key;
          setRaw(merge(defaultContent, upgrade(saved)));
        })
        .catch(() => {});
    };
    const onVisible = () => !document.hidden && refresh();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', refresh);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  const value = useMemo(() => ({ raw, setRaw, content: derive(raw) }), [raw]);

  if (failed) {
    return (
      <main className="grid min-h-screen place-items-center bg-pearl px-5 text-center">
        <div>
          <p className="text-[17px] font-semibold text-ink">Saqlangan ma’lumot yuklanmadi. Internetni tekshiring.</p>
          <button type="button" onClick={() => window.location.reload()} className="btn btn-soot mt-5">Qayta urinish</button>
        </div>
      </main>
    );
  }

  return <ContentContext.Provider value={value}>{ready ? children : null}</ContentContext.Provider>;
}
