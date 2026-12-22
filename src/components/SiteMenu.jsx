import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PHONE, TEL, pages, whatsapp } from '../data/clinic';
import ActionButton from './ActionButton';
import './SiteMenu.css';

// Full-screen menu for phones and tablets: the clinic's door beside the pages and both ways to
// get in touch, the same arrangement as the contact section. A native modal dialog, so focus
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
      <button type="button" className="menu-toggle menu-close" onClick={onClose}>
        Cerrar
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
      <img className="menu-photo" src="/home/entrada-1200.webp" srcSet="/home/entrada-800.webp 800w, /home/entrada-1200.webp 1200w" sizes="(min-width: 48rem) 50vw, 100vw" alt="" />
      <div className="menu-body">
        <nav aria-label="Páginas">
          {pages.map(({ label, to }) => (
            <Link key={to} to={to} onClick={onClose} aria-current={pathname.startsWith(to) ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="menu-actions">
          <ActionButton icon="call" label="Llamar ahora" detail={PHONE} href={TEL} />
          <ActionButton look="soft" icon="chat" label="WhatsApp" detail="Te lleva al chat" href={whatsapp()} />
        </div>
      </div>
    </dialog>
  );
}
