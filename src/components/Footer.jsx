import { useLanguage } from '../i18n/useLanguage';
import { useContent } from '../data/context';

export default function Footer() {
  const { t, lang } = useLanguage();
  const { contacts, brand } = useContent().content;
  return (
    <footer className="bg-peach pb-[env(safe-area-inset-bottom,0px)]">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-7 text-[16px]">
        <p>© {new Date().getFullYear()} {brand.name[lang]}. {t.footer.rights}</p>
        {contacts.instagramUrl && <a href={contacts.instagramUrl} target="_blank" rel="noopener noreferrer" className="link py-2.5"><bdi dir="ltr">@{contacts.instagram}</bdi></a>}
      </div>
    </footer>
  );
}
