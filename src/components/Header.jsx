import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { EMAIL, PHONE, TEL, pages } from '../data/clinic';
import SiteMenu from './SiteMenu';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Only the home page opens on a dark photo; every other page starts on a light surface
  const solid = scrolled || pathname !== '/';

  return (
    <header className="hdr" data-solid={solid || undefined}>
      <Link to="/" aria-label="Península OC, inicio" className="hdr-logo">
        {/* Both versions stay loaded and crossfade, so the logo never blinks between pages */}
        <img src="/Logo.png" alt="" width="1600" height="339" /><img src="/LogoWhite.png" alt="" width="1600" height="339" />
      </Link>

      <nav className="hdr-nav" aria-label="Páginas principales">
        {pages.map(({ label, to }) => (
          <Link key={to} to={to} aria-current={pathname.startsWith(to) ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>

      <div className="hdr-contact">
        <a href={`mailto:${EMAIL}`} aria-label="Enviar correo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 7 10-7" /></svg>
        </a>
        <a href={TEL} aria-label={`Llamar al ${PHONE}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A15.8 15.8 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z" /></svg>
          {PHONE}
        </a>
      </div>

      <button type="button" className="menu-toggle hdr-toggle" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        Menú
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </button>
      <SiteMenu open={open} onClose={close} />
    </header>
  );
}
