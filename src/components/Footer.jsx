import { Link } from 'react-router-dom';

// One link per page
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
                .ft-main { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px var(--sp-col-gap); }
                .ft-pages { display: flex; column-gap: clamp(20px, 2.6vw, 48px); }
                .ft-pages a { display: flex; align-items: center; justify-content: center; min-height: 48px; font-size: var(--fs-body); font-weight: 600; color: #fff; }
                .ft-pages a:hover { text-decoration: underline; text-underline-offset: 6px; }
                @media (max-width: 1023px) {
                    .ft-main, .ft-end { flex-direction: column; text-align: center; }
                    .ft-brand p { margin-inline: auto !important; text-wrap: balance; }
                    .ft-brand img { margin-inline: auto; }
                }
                @media (max-width: 639px) {
                    .ft-pages { display: grid; grid-template-columns: repeat(2, max-content); column-gap: clamp(12px, 9vw, 40px); }
                }
            `}</style>

            {/* Main footer */}
            <div style={{ paddingBlock: 'calc(var(--sp-section) * .7)' }}
                className="wrap ft-main">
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
