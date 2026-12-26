import { useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import Fields from './Fields';
import { sections } from './schema';
import { setAt } from './path';
import { saveContent } from '../lib/api';
import { useContent } from '../data/context';

/**
 * Tahrirlash paneli (o'ngdan chiqadi, telefonda — butun ekran). Butun sayt matnining
 * nusxasi (draft) ustida ishlaydi; «Saqlash» — omborga yozadi va saytda darhol
 * yangilanadi. «Bekor qilish» — hech narsa o'zgarmaydi.
 */
export default function Editor({ sectionId, onClose, onExpired }) {
  const { raw, setRaw } = useContent();
  const section = sections[sectionId];
  const [draft, setDraft] = useState(raw);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const dirty = draft !== raw;

  // update(path, value) yoki update(path1, value1, path2, value2, …)
  const update = (...pairs) =>
    setDraft((current) => {
      let next = current;
      for (let index = 0; index < pairs.length; index += 2) next = setAt(next, pairs[index], pairs[index + 1]);
      return next;
    });

  const close = () => {
    if (dirty && !window.confirm('O‘zgarishlar saqlanmagan. Yopilsinmi?')) return;
    onClose();
  };

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  });

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      await saveContent(draft);
      setRaw(draft);
      onClose();
    } catch (problem) {
      if (problem.status === 401) onExpired();
      else if (problem.status === 404) setError('Saqlash xizmati topilmadi (README → «Admin»).');
      else setError(`Saqlab bo‘lmadi: ${problem.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-soot/50" onClick={close}>
      <aside
        role="dialog"
        dir="ltr"
        lang="uz"
        aria-modal="true"
        aria-label={`${section.title} — tahrirlash`}
        className="flex h-full w-full flex-col bg-porcelain shadow-lift sm:w-[min(100%,600px)]"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-center gap-3 border-b border-line px-5 py-4" style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold tracking-[0.2em] text-amethyst uppercase">Tahrirlash</p>
            <h2 className="font-display text-[28px] leading-none font-semibold uppercase">{section.title}</h2>
          </div>
          <button type="button" onClick={close} aria-label="Yopish" className="grid h-11 w-11 place-items-center rounded-full bg-white text-soot ring-1 ring-line">
            <X size={20} />
          </button>
        </header>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <Fields fields={section.fields} draft={draft} update={update} />
        </div>

        <footer className="border-t border-line bg-white px-5 py-4" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}>
          {error && <p className="mb-3 text-[13.5px] leading-snug font-semibold text-red-700">{error}</p>}
          <div className="flex gap-2.5">
            <button type="button" onClick={save} disabled={!dirty || saving} className="btn btn-soot flex-1 disabled:opacity-50">
              {saving && <Loader2 size={17} className="animate-spin" aria-hidden="true" />}
              {saving ? 'Saqlanmoqda…' : 'Saqlash'}
            </button>
            <button type="button" onClick={close} className="btn btn-line">
              Bekor qilish
            </button>
          </div>
        </footer>
      </aside>
    </div>
  );
}
