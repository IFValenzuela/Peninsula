import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
    { label: 'Especialidades', href: '/especialidades' },
    { label: 'Medicina deportiva', href: '/especialidades' },
    { label: 'Nosotros', href: '/equipo' },
    { label: 'Testimonios', href: '/testimonios' },
    { label: 'Contacto', href: '/contacto' },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Only the home page (and its proposals, /v1 to /v5) opens on a dark photo; every other page starts on a light surface
    const onLight = scrolled || !/^\/(v[1-5])?$/.test(pathname);
    const solid = onLight || mobileOpen;
    const linkColor = onLight ? 'rgba(10,22,40,.72)' : 'rgba(255,255,255,.85)';
    const linkHover = onLight ? '#0A1628' : '#fff';

    return (
        <>
        <header
            className="fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-300 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{
                background: solid ? 'rgba(255,255,255,0.97)' : 'transparent',
                backdropFilter: solid ? 'blur(12px)' : 'none',
                borderBottom: solid ? '1px solid #E3E6EA' : '1px solid transparent',
            }}
        >
            <style>{`
                .hdr-bar {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    position: relative;
                }
                .hdr-right {
                    position: absolute;
                    right: 0; top: 0; bottom: 0;
                    display: flex;
                    align-items: center;
                    gap: 16px;
                }
                @media (min-width: 1280px) {
                    .hdr-bar {
                        display: grid;
                        grid-template-columns: 1fr auto 1fr;
                        position: static;
                    }
                    .hdr-right {
                        position: static;
                        justify-content: flex-end;
                    }
                }
            `}</style>

            {/* Full width on every page, so nothing in the bar moves when the page changes */}
            <div style={{ padding: '0 var(--sp-gutter)' }}>
                <div className="hdr-bar" style={{ height: 'var(--sp-header)' }}>

                    {/* Logo */}
                    <Link to="/" aria-label="Península OC, inicio" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0, justifySelf: 'start' }}>
                        {/* Both versions stay loaded and crossfade, so the logo never blinks between pages */}
                        <span style={{ display: 'grid' }}>
                            {[['/Logo.png', !solid], ['/LogoWhite.png', solid]].map(([src, shown]) => (
                                <img
                                    key={src}
                                    src={src}
                                    alt=""
                                    style={{
                                        gridArea: '1 / 1',
                                        height: 'var(--sp-logo)',
                                        width: 'auto',
                                        maxWidth: '58vw',
                                        objectFit: 'contain',
                                        opacity: shown ? 1 : 0,
                                        transition: 'opacity .3s',
                                    }}
                                />
                            ))}
                        </span>
                    </Link>

                    {/* Nav */}
                    <nav className="hidden xl:flex items-center" style={{ gap: 4 }}>
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                to={item.href}
                                style={{
                                    fontSize: 'var(--fs-nav)',
                                    color: linkColor,
                                    padding: '8px clamp(8px, .9vw, 18px)',
                                    textDecoration: 'none',
                                    transition: 'color .2s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.color = linkHover}
                                onMouseLeave={e => e.currentTarget.style.color = linkColor}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right — email + phone + hamburger */}
                    <div className="hdr-right">
                        <a href="mailto:recepcion.peninsulaoc@gmail.com" className="hidden xl:flex" style={{
                            color: linkColor,
                            textDecoration: 'none', transition: 'color .2s', alignItems: 'center',
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = linkHover}
                        onMouseLeave={e => e.currentTarget.style.color = linkColor}
                        aria-label="Enviar correo"
                        >
                            <svg width="1.2em" height="1.2em" style={{ fontSize: 'var(--fs-nav)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="4" width="20" height="16" rx="2"/>
                                <path d="M2 7l10 7 10-7"/>
                            </svg>
                        </a>

                        <a href="tel:6865510099" className="hidden xl:flex" aria-label="Llamar al 686 551 0099" style={{
                            fontSize: 'var(--fs-nav)', fontVariantNumeric: 'tabular-nums',
                            color: linkColor,
                            textDecoration: 'none', transition: 'color .2s', alignItems: 'center', gap: 8,
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = linkHover}
                        onMouseLeave={e => e.currentTarget.style.color = linkColor}
                        >
                            <svg width="1.05em" height="1.05em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.22 1.18 2 2 0 012.22 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.56-.56a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
                            </svg>
                            <span className="inline">686 551 0099</span>
                        </a>

                        <button
                            className="xl:hidden"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Abrir menú"
                            style={{ color: solid ? '#0A1628' : '#fff', background: 'none', border: 'none', cursor: 'pointer', padding: '8px 4px' }}
                        >
                            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                {mobileOpen
                                    ? <><path d="M6 18L18 6"/><path d="M6 6l12 12"/></>
                                    : <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>
                                }
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderTop: '1px solid #E3E6EA' }}>
                    <div style={{ padding: '8px 24px 24px', display: 'flex', flexDirection: 'column' }}>
                        {navItems.map((item) => (
                            <Link key={item.label} to={item.href || '/'}
                                style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 'var(--fs-h3)', color: '#0A1628', padding: '14px 0', textDecoration: 'none', borderBottom: '1px solid #E3E6EA' }}
                                onClick={() => setMobileOpen(false)}
                            >{item.label}</Link>
                        ))}
                        <a
                            href="https://wa.me/526865510099?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20cita%20en%20Pen%C3%ADnsula%20OC."
                            target="_blank" rel="noopener noreferrer"
                            onClick={() => setMobileOpen(false)}
                            className="btn btn-primary"
                            style={{ marginTop: 24, width: '100%' }}
                        >
                            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.212l-.257-.17-2.87.852.782-2.777-.182-.271A8 8 0 1112 20z"/>
                            </svg>
                            Agendar cita por WhatsApp
                        </a>
                    </div>
                </div>
            )}
        </header>
        </>
    );
}
