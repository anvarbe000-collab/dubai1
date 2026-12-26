import { useMemo, useState } from 'react';
import { ExternalLink, Loader2, LogOut } from 'lucide-react';
import App from '../App';
import Editor from './Editor';
import { EditContext } from './editContext';
import { getToken, login, setToken } from '../lib/api';

/** Kirish oynasi: login va parol (serverda tekshiriladi) */
function Login({ onDone, expired }) {
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(expired ? 'Kirish muddati tugadi — qaytadan kiring.' : '');

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(user.trim(), password);
      onDone();
    } catch (problem) {
      setError(problem.status === 401 ? 'Login yoki parol noto‘g‘ri.' : problem.status === 404 ? 'Kirish xizmati topilmadi (/api/login).' : `Xato: ${problem.message}`);
    } finally {
      setBusy(false);
    }
  };

  const input = 'mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] outline-none focus:border-amethyst focus:ring-2 focus:ring-lilac';

  return (
    <main className="grid min-h-svh place-items-center bg-pearl px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-[28px] bg-porcelain p-7 shadow-lift">
        <p className="font-display text-[40px] leading-none text-soot">Aiza Q.</p>
        <p className="font-display mt-1 text-[13px] font-semibold tracking-[0.4em] text-amethyst uppercase">Admin</p>
        <label className="mt-7 block text-[13px] font-bold">
          Login
          <input className={input} value={user} onChange={(event) => setUser(event.target.value)} autoComplete="username" autoCapitalize="none" required />
        </label>
        <label className="mt-4 block text-[13px] font-bold">
          Parol
          <input className={input} type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
        </label>
        {error && <p className="mt-4 text-[13.5px] font-semibold text-red-700">{error}</p>}
        <button type="submit" disabled={busy} className="btn btn-soot mt-6 w-full">
          {busy && <Loader2 size={17} className="animate-spin" aria-hidden="true" />}
          Kirish
        </button>
        <a href="/" className="mt-4 block text-center text-[13.5px] font-semibold text-muted hover:text-ink">
          ← Saytga qaytish
        </a>
      </form>
    </main>
  );
}

/**
 * /admin — xuddi shu sayt, faqat har bo'lim tepasida «Tahrirlash» tugmasi
 * (src/components/Editable.jsx) va pastda kichik admin paneli.
 */
export default function AdminApp() {
  const [signedIn, setSignedIn] = useState(() => Boolean(getToken()));
  const [expired, setExpired] = useState(false);
  const [section, setSection] = useState(null);
  const edit = useMemo(() => ({ open: setSection }), []);

  const logout = (isExpired = false) => {
    setToken(null);
    setSection(null);
    setExpired(isExpired);
    setSignedIn(false);
  };

  if (!signedIn) return <Login expired={expired} onDone={() => setSignedIn(true)} />;

  return (
    <EditContext.Provider value={edit}>
      <App />
      {/* admin paneli — chapda, shapka ostida (o'ngda bo'limning «Tahrirlash» tugmasi) */}
      <div className="fixed top-[calc(4.8rem+env(safe-area-inset-top,0px))] left-3 z-[60] flex items-center gap-0.5 rounded-full bg-soot p-1 text-[13px] font-bold text-white shadow-lift">
        <span className="px-2.5 text-lilac">Admin</span>
        <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Saytni ochish" title="Saytni ochish" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15">
          <ExternalLink size={16} aria-hidden="true" />
        </a>
        <button type="button" onClick={() => logout()} aria-label="Chiqish" title="Chiqish" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/25">
          <LogOut size={16} aria-hidden="true" />
        </button>
      </div>
      {section && <Editor key={section} sectionId={section} onClose={() => setSection(null)} onExpired={() => logout(true)} />}
    </EditContext.Provider>
  );
}
