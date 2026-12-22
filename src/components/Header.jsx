import { NavLink } from 'react-router-dom';
import Link from './TransitionLink';
import BookButton from './BookButton';
import { useMenu } from '../hooks/useMenu';
import { clinic, SHOW_TESTIMONIALS } from '../data/clinic';

const items = [
  { label: 'Especialidades', to: '/especialidades' },
  { label: 'Equipo', to: '/equipo' },
  ...(SHOW_TESTIMONIALS ? [{ label: 'Testimonios', to: '/testimonios' }] : []),
  { label: 'Contacto', to: '/contacto' },
];

export default function Header() {
  const { open, setOpen, button } = useMenu();

  return (
    <header className="site-header on-dark">
      <div className="bar">
        <Link to="/" aria-label="Península OC, inicio" className="shrink-0" onClick={() => setOpen(false)}>
          <img src="/img/logo-light.webp" alt="" width="720" height="149" className="h-8 w-auto lg:h-10" />
        </Link>

        <nav aria-label="Principal" className="ml-auto hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} className="nav-link">{item.label}</NavLink>
          ))}
        </nav>

        <a href={clinic.tel} className="nav-link hidden! xl:inline-flex!">{clinic.phone}</a>
        <BookButton className="btn-white btn-sm hidden! lg:inline-flex!" label="Agendar" />

        <button
          ref={button} type="button" className="menu-btn"
          aria-expanded={open} aria-controls="menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden={open}>Menú</span>
          <span aria-hidden={!open}>Cerrar</span>
        </button>
      </div>

      <div id="menu" className="menu-panel" data-open={open} inert={!open}>
        <nav aria-label="Menú">
          {items.map((item, i) => <Link key={item.to} to={item.to} style={{ '--i': i }}>{item.label}</Link>)}
        </nav>
        <div className="grid gap-4">
          <a href={clinic.tel} className="t-h3">{clinic.phone}</a>
          <BookButton className="btn-white" />
        </div>
      </div>
    </header>
  );
}
