import Header from './components/Header';
import Hero from './components/Hero';
import Closer from './components/Closer';
import Work from './components/Work';
import Faces from './components/Faces';
import About from './components/About';
import Book from './components/Book';
import Footer from './components/Footer';
import Editable from './components/Editable';

/**
 * Aiza Qureshi — makiyaj ustasi, Dubay va London. Inglizcha va arabcha (RTL).
 * /admin — xuddi shu sahifa, har bo'lim ustida «Tahrirlash» (Editable).
 */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Editable id="hero" label="Birinchi ekran"><Hero /></Editable>
        <Editable id="closer" label="Yaqinlashadigan surat"><Closer /></Editable>
        <Editable id="work" label="Ishlar"><Work /></Editable>
        <Editable id="faces" label="Videolar"><Faces /></Editable>
        <Editable id="about" label="U haqida"><About /></Editable>
        <Editable id="book" label="Bron"><Book /></Editable>
      </main>
      <Footer />
    </>
  );
}
