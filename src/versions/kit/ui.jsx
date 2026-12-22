import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import HeroWall from '../../components/HeroWall';
import WhatsAppButton from '../../components/WhatsAppButton';
import { nav, proposals } from '../content';
import { asset, isStill } from './hooks';
import './kit.css';

/** The site's own header and hero, untouched, with one proposal below */
export function Shell({ id, children }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroWall />
        <div className={id}>{children}</div>
      </main>
      <WhatsAppButton />
      <nav className="picker" aria-label="Propuestas">
        <Link to="/versiones" aria-label="Ver las cinco propuestas">Propuesta</Link>
        {proposals.map(([to, name], i) => <Link key={to} to={`/${to}`} aria-label={`${i + 1}: ${name}`} aria-current={to === id ? 'page' : undefined}>{i + 1}</Link>)}
      </nav>
    </div>
  );
}

export const Ext = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noopener noreferrer" {...p}>{children}</a>;

/** In-page link that scrolls without touching the URL */
export function Jump({ to, children, ...p }) {
  const go = (e) => {
    const el = document.getElementById(to);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: isStill() ? 'auto' : 'smooth' });
  };
  return <a href={`#${to}`} onClick={go} {...p}>{children}</a>;
}

/** Stand-in portrait; the caption stays until the clinic's own photo replaces it */
export function Portrait({ doc, sizes = '40vw', className = '' }) {
  return (
    <figure className={`portrait ${className}`}>
      <img loading="lazy" decoding="async" alt={`Foto de muestra para ${doc.name}`} src={asset(`v/${doc.photo}-800.webp`)} srcSet={`${asset(`v/${doc.photo}-800.webp`)} 800w, ${asset(`v/${doc.photo}-1600.webp`)} 1600w`} sizes={sizes} />
      <figcaption>Foto de muestra</figcaption>
    </figure>
  );
}

/** Last lines of every proposal: links, legal and any credit its material needs */
export function Colophon({ children }) {
  return (
    <footer className="colophon">
      <Link to="/" aria-label="Península OC, inicio"><img src={asset('Logo.png')} alt="" width="1600" height="339" /></Link>
      <nav aria-label="Pie de página">{nav.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</nav>
      <p>© 2026 Península OC. {children}</p>
    </footer>
  );
}
