import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ADDRESS, EMAIL, MAPS, PHONE, TEL, hours, nav, proposals, wa } from './content';
import { asset } from './kit';
import './shared.css';

const set = (shape, widths, ext) => widths.map((w) => `${asset(`hero/wall-${shape}-${w}.${ext}`)} ${w}w`).join(', ');
const WIDE = [1200, 1920, 2560, 3840];
const TALL = [800, 1200, 1800, 2400];

/** The clinic's own photo. shape: 'wide' | 'tall' | 'auto' (tall crop on narrow windows) */
export function HeroPhoto({ shape = 'auto', sizes = '100vw', className = '' }) {
  const tallMedia = '(max-aspect-ratio: 79/50)';
  const main = shape === 'tall' ? ['tall', TALL] : ['wide', WIDE];
  return (
    <picture>
      {shape === 'auto' && <source media={tallMedia} type="image/avif" srcSet={set('tall', TALL, 'avif')} sizes="max(100vw, 82vh)" />}
      {shape === 'auto' && <source media={tallMedia} type="image/webp" srcSet={set('tall', TALL, 'webp')} sizes="max(100vw, 82vh)" />}
      <source type="image/avif" srcSet={set(...main, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set(...main, 'webp')} sizes={sizes} />
      <img className={className} src={asset(`hero/wall-${main[0]}-1200.webp`)} fetchPriority="high" alt="Médico de Península OC frente a la entrada de la clínica en Mexicali" />
    </picture>
  );
}

export function Photo({ name, alt = '', sizes = '100vw', className = '', eager = false }) {
  return (
    <img
      className={className} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
      src={asset(`v/${name}-800.webp`)} srcSet={`${asset(`v/${name}-800.webp`)} 800w, ${asset(`v/${name}-1600.webp`)} 1600w`} sizes={sizes}
    />
  );
}

/** Doctor portrait. The caption stays until the clinic's own photo replaces the stand-in. */
export function Portrait({ doc, sizes, className = '' }) {
  return (
    <figure className={`portrait ${className}`}>
      <Photo name={doc.photo} alt={`Foto de muestra para ${doc.name}`} sizes={sizes} />
      <figcaption>Foto de muestra</figcaption>
    </figure>
  );
}

export const Phone = () => (
  <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.6 3h2.6c.5 0 .9.3 1 .8l.9 3.6c.1.4 0 .8-.3 1L8.7 10a14 14 0 0 0 5.3 5.3l1.6-2.1c.2-.3.6-.4 1-.3l3.6.9c.5.1.8.5.8 1v2.6c0 1.4-1.1 2.6-2.6 2.6C10.400 20 4 13.600 4 5.600 4 4.100 5.200 3 6.600 3Z" />
  </svg>
);
export const WhatsApp = () => (
  <svg className="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.212l-.257-.17-2.87.852.782-2.777-.182-.271A8 8 0 1112 20z" />
  </svg>
);

export const Ext = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noopener noreferrer" {...p}>{children}</a>;

/** In-page link that scrolls without touching the URL */
export function Jump({ to, children, ...p }) {
  const go = (e) => {
    const el = document.getElementById(to);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return <a href={`#${to}`} onClick={go} {...p}>{children}</a>;
}

/** Same markup in every proposal; each stylesheet decides how it looks. `over`: starts on top of the hero photo */
export function Header({ over = false }) {
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false);
  const mark = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(mark.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  const clear = over && !past && !open;
  return (
    <>
      <i ref={mark} className="hd-mark" aria-hidden="true" />
      <header className={`hd ${over ? 'hd-over' : ''} ${clear ? 'is-clear' : ''}`}>
        <div className="hd-in">
          <Link to="/" className="hd-logo" aria-label="Península OC, inicio">
            <img src={asset(clear ? 'Logo.png' : 'LogoWhite.png')} alt="" width="1600" height="339" />
          </Link>
          <nav className="hd-nav" aria-label="Principal">
            {nav.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
          <a href={TEL} className="hd-tel"><Phone />{PHONE}</a>
          <button type="button" className="hd-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? 'Cerrar' : 'Menú'}
          </button>
        </div>
        <nav id="menu" className="hd-menu" aria-label="Menú" hidden={!open}>
          {nav.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
        </nav>
      </header>
    </>
  );
}

/** Phones: calling or writing is always one tap away */
export const CallBar = () => (
  <div className="callbar">
    <a href={TEL}><Phone />Llamar</a>
    <Ext href={wa()}><WhatsApp />WhatsApp</Ext>
  </div>
);

export const Hours = () => (
  <dl className="hours">
    {hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}
  </dl>
);

export function Footer({ dark = true }) {
  return (
    <footer className="ft">
      <div className="ft-in">
        <img src={asset(dark ? 'Logo.png' : 'LogoWhite.png')} alt="Península OC" width="1600" height="339" loading="lazy" />
        <nav aria-label="Pie de página">{nav.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</nav>
        <p><Ext href={MAPS}>{ADDRESS}</Ext><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <p className="ft-legal">© 2026 Península OC</p>
      </div>
    </footer>
  );
}

/** Review aid only: lets the owner move between proposals. Remove with src/versions once one is chosen. */
export function VersionBar({ current }) {
  return (
    <nav className="vbar" aria-label="Propuestas de diseño">
      <Link to="/versiones">Propuestas</Link>
      {proposals.map(([id, name], i) => (
        <Link key={id} to={`/${id}`} aria-current={id === current ? 'page' : undefined} aria-label={`Propuesta ${i + 1}: ${name}`}>
          <b>{i + 1}</b><span>{name}</span>
        </Link>
      ))}
    </nav>
  );
}

export function Shell({ id, over, dark, children }) {
  return (
    <div className={`v ${id}`}>
      <VersionBar current={id} />
      <Header over={over} />
      <main>{children}</main>
      <Footer dark={dark} />
      <CallBar />
    </div>
  );
}
