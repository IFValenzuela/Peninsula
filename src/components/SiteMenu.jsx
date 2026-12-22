import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PHONE, TEL, pages, whatsapp } from '../data/clinic';
import ActionButton from './ActionButton';
import './SiteMenu.css';

// Full-screen phone menu in the hero's own terms: navy, white serif, the same button and link,
// centred on one axis. The logo and the button stay exactly where the header has them. A native
// modal dialog, so focus stays inside and Escape closes it.
export default function SiteMenu({ open, onClose }) {
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const el = ref.current;
    if (!open) { el.close(); return undefined; }
    el.showModal();
    document.documentElement.style.overflow = 'hidden';
    const wide = window.matchMedia('(min-width: 48rem)');   // the links are in the header from here up
    wide.addEventListener('change', onClose);
    return () => { document.documentElement.style.overflow = ''; wide.removeEventListener('change', onClose); };
  }, [open, onClose]);

  return (
    <dialog ref={ref} className="menu" aria-label="Menú" onClose={onClose}>
      <div className="menu-top">
        <Link to="/" onClick={onClose} aria-label="Península OC, inicio"><img src="/Logo.png" alt="" width="1600" height="339" /></Link>
        <button type="button" className="menu-toggle" onClick={onClose}>
          Cerrar
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>
        </button>
      </div>
      <nav className="menu-pages" aria-label="Páginas">
        {pages.map(({ label, to }, i) => (
          <Link key={to} to={to} onClick={onClose} style={{ '--i': i }} aria-current={pathname.startsWith(to) ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      <div className="menu-contact">
        <ActionButton look="light" icon="call" label="Agendar consulta" detail={`Llama al ${PHONE}`} href={TEL} />
        <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="link-under">Escribir por WhatsApp</a>
      </div>
    </dialog>
  );
}
