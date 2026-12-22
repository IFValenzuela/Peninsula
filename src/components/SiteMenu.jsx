import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ADDRESS, MAPS, PHONE, TEL, hoursToday, pages, whatsapp } from '../data/clinic';
import ActionButton from './ActionButton';
import './SiteMenu.css';

// Line icons from Lucide (ISC licence)
const icons = {
  '/': <><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>,
  '/equipo': <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  '/especialidades': <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />,
  '/testimonios': <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 12a2 2 0 0 0 2-2V8H8" /><path d="M14 12a2 2 0 0 0 2-2V8h-2" /></>,
  '/contacto': <><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>,
};
const Icon = ({ children }) => <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>;

// Full-screen phone menu: booking first with today's hours, then every page as a familiar row
// (icon, name, arrow, current page marked), then the address. The logo and the button stay
// exactly where the header has them. A native modal dialog, so focus stays inside and Escape closes it.
export default function SiteMenu({ open, onClose }) {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const isHere = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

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
        <Link to="/" onClick={onClose} aria-label="Península OC, inicio"><img src="/LogoWhite.png" alt="" width="1600" height="339" /></Link>
        <button type="button" className="menu-toggle" onClick={onClose}>
          Cerrar
          <Icon><path d="M18 6L6 18M6 6l12 12" /></Icon>
        </button>
      </div>
      <div className="menu-book">
        <p className="menu-title">Agenda tu cita</p>
        <p className="menu-today"><Icon><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></Icon>Hoy: {hoursToday().toLowerCase().replace(/[ap]m/g, (m) => m.toUpperCase())}</p>
        <div className="menu-actions">
          <ActionButton icon="call" label="Llamar" detail={PHONE} href={TEL} />
          <ActionButton look="light" icon="chat" label="WhatsApp" detail="Te lleva al chat" href={whatsapp()} />
        </div>
      </div>
      <nav className="menu-pages" aria-label="Páginas">
        {[{ label: 'Inicio', to: '/' }, ...pages].map(({ label, to }) => (
          <Link key={to} to={to} onClick={onClose} aria-current={isHere(to) ? 'page' : undefined}>
            <Icon>{icons[to]}</Icon>{label}<Icon><path d="M9 18l6-6-6-6" /></Icon>
          </Link>
        ))}
      </nav>
      <p className="menu-place">{ADDRESS} <a href={MAPS} target="_blank" rel="noopener noreferrer">Cómo llegar</a></p>
    </dialog>
  );
}
