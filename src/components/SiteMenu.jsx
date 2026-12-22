import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PHONE, TEL, pages, whatsapp, zones } from '../data/clinic';
import ActionButton from './ActionButton';
import './SiteMenu.css';

// Full-screen menu for phones and tablets. The pages lead, then calling and WhatsApp; the areas
// that hurt are a small shortcut, never the headline. A native modal dialog, so focus
// stays inside, Escape closes it and the page behind cannot scroll.
export default function SiteMenu({ open, onClose }) {
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const el = ref.current;
    if (!open) { el.close(); return undefined; }
    el.showModal();
    document.documentElement.style.overflow = 'hidden';
    const wide = window.matchMedia('(min-width: 64rem)');   // the links are in the header from here up
    wide.addEventListener('change', onClose);
    return () => { document.documentElement.style.overflow = ''; wide.removeEventListener('change', onClose); };
  }, [open, onClose]);

  return (
    <dialog ref={ref} className="menu" aria-label="Menú" onClose={onClose}>
      <div className="menu-top">
        <img src="/LogoWhite.png" alt="Península OC" width="1600" height="339" />
        <button type="button" className="menu-toggle" onClick={onClose}>
          Cerrar
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      <nav className="menu-pages" aria-label="Páginas">
        {pages.map(({ label, to }) => (
          <Link key={to} to={to} onClick={onClose} aria-current={pathname.startsWith(to) ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      <nav className="menu-zones" aria-labelledby="menu-zones">
        <p id="menu-zones">¿Dónde te duele?</p>
        {zones.map((zone) => <Link key={zone} to="/especialidades" state={{ zone }} onClick={onClose}>{zone}</Link>)}
      </nav>
      <div className="menu-actions">
        <ActionButton icon="call" label="Llamar ahora" detail={PHONE} href={TEL} />
        <ActionButton look="light" icon="chat" label="WhatsApp" detail="Te lleva al chat" href={whatsapp()} />
      </div>
    </dialog>
  );
}
