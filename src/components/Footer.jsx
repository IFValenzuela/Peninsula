import { Link } from 'react-router-dom';

// Every entry points at a page that exists
const footerLinks = {
    'Especialidades': [
        { label: 'Rodilla', to: '/especialidades' },
        { label: 'Hombro', to: '/especialidades' },
        { label: 'Cadera', to: '/especialidades' },
        { label: 'Columna', to: '/especialidades' },
        { label: 'Pie y tobillo', to: '/especialidades' },
    ],
    'Servicios': [
        { label: 'Medicina deportiva', to: '/especialidades' },
        { label: 'Cirugía artroscópica', to: '/especialidades' },
        { label: 'Rehabilitación', to: '/especialidades' },
        { label: 'Segunda opinión', to: '/contacto' },
    ],
    'Clínica': [
        { label: 'Nuestro equipo', to: '/equipo' },
        { label: 'Testimonios', to: '/testimonios' },
        { label: 'Contacto', to: '/contacto' },
    ],
};

// Phones get one link per page instead: the lists above repeat the same four pages
const pages = [
    { label: 'Especialidades', to: '/especialidades' },
    { label: 'Nuestro equipo', to: '/equipo' },
    { label: 'Testimonios', to: '/testimonios' },
    { label: 'Contacto', to: '/contacto' },
];

// Phone, address and hours are in the contact band right above, so the footer does not repeat them
export default function Footer() {
    return (
        <footer style={{ background: 'var(--color-navy)', color: 'rgba(255,255,255,.72)' }}>
            <style>{`
                .ft-link {
                    font-size: var(--fs-small);
                    color: rgba(255,255,255,.72);
                    text-decoration: none;
                    transition: color .2s;
                }
                .ft-link:hover { color: #fff; }
                .ft-main-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 40px var(--sp-col-gap);
                }
                .ft-main-grid > .ft-brand { grid-column: 1 / -1; }
                .ft-pages { display: none; }
                @media (max-width: 639px) {
                    .ft-main-grid { gap: 20px; }
                    .ft-list { display: none; }
                    .ft-pages { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(2, max-content); justify-content: center; column-gap: clamp(12px, 9vw, 40px); }
                    .ft-pages a { display: flex; align-items: center; justify-content: center; min-height: 48px; font-size: var(--fs-body); font-weight: 600; color: #fff; }
                    .ft-end { flex-direction: column; text-align: center; }
                }
                @media (max-width: 1023px) {
                    .ft-main-grid { text-align: center; }
                    .ft-brand p { margin-inline: auto !important; text-wrap: balance; }
                    .ft-brand img { margin-inline: auto; }
                }
                @media (min-width: 640px) {
                    .ft-main-grid {
                        grid-template-columns: repeat(3, 1fr);
                    }
                    .ft-main-grid > .ft-brand {
                        grid-column: 1 / -1;
                    }
                }
                @media (min-width: 1024px) {
                    .ft-main-grid {
                        grid-template-columns: 2fr 1fr 1fr 1fr;
                    }
                    .ft-main-grid > .ft-brand {
                        grid-column: auto;
                    }
                }
            `}</style>

            {/* Main footer */}
            <div style={{ paddingBlock: 'calc(var(--sp-section) * .7)' }}
                className="wrap ft-main-grid">
                {/* Brand */}
                <div className="ft-brand">
                    {/* Logo.png is the light-lettering version (LogoWhite.png is the dark one, used on white) */}
                    <Link to="/" aria-label="Península OC, inicio" style={{ display: 'inline-block' }}>
                        <img src="/Logo.png" alt="Península OC" width="1600" height="339" style={{ height: 'calc(var(--sp-logo) * 1.1)', width: 'auto', display: 'block' }} />
                    </Link>
                    <p style={{ fontSize: 'var(--fs-small)', margin: '20px 0 0', maxWidth: '34ch', lineHeight: 1.6 }}>
                        Traumatología, ortopedia y terapia física en Mexicali, Baja California.
                    </p>
                </div>

                <nav aria-label="Páginas" className="ft-pages">
                    {pages.map(({ label, to }) => <Link key={to} to={to} className="ft-link">{label}</Link>)}
                </nav>

                {/* Link columns */}
                {Object.entries(footerLinks).map(([title, links]) => (
                    <nav key={title} aria-label={title} className="ft-list">
                        <h4 style={{ fontSize: 'var(--fs-small)', fontWeight: 600, color: '#fff', margin: '0 0 18px' }}>{title}</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {links.map(link => (
                                <li key={link.label}>
                                    <Link to={link.to} className="ft-link">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>

            {/* Bottom bar */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,.12)' }}>
                <div style={{
                    paddingBlock: 28,
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
                    fontSize: 'var(--fs-kicker)', color: 'rgba(255,255,255,.65)',
                }} className="wrap ft-end">
                    <p style={{ margin: 0 }}>© 2026 Península OC. Todos los derechos reservados.</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 24px', whiteSpace: 'nowrap' }}>
                        {['Aviso de privacidad', 'Términos y condiciones'].map(l => (
                            <a key={l} href="#" className="ft-link" style={{ fontSize: 'inherit', color: 'inherit' }}>{l}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
