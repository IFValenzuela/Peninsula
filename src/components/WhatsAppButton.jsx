import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function WhatsAppButton() {
    const phone = '526865510099';
    const message = encodeURIComponent('Hola, me gustaría agendar una cita en Península OC.');

    // Steps aside once the contact band, which has its own WhatsApp button, is on screen
    const { pathname } = useLocation();
    const [away, setAway] = useState(false);
    useEffect(() => {
        const band = document.querySelector('#contacto');
        if (!band) return undefined;
        const obs = new IntersectionObserver(([e]) => setAway(e.isIntersecting || e.boundingClientRect.top < 0), { threshold: 0.15 });
        obs.observe(band);
        return () => { obs.disconnect(); setAway(false); };
    }, [pathname]);

    // The contact page already offers WhatsApp in its first screen
    if (pathname === '/contacto') return null;

    return (
        <a
            href={`https://wa.me/${phone}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escríbenos por WhatsApp"
            inert={away}
            className={`${away ? 'opacity-0' : ''} hidden lg:flex fixed bottom-6 right-6 z-50 h-[var(--sp-btn-h)] items-center gap-3 px-5 rounded-[4px] border border-line bg-white text-ink shadow-[0_6px_24px_rgba(10,22,40,0.12)] hover:border-primary hover:text-primary transition duration-200 cursor-pointer`}
        >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.212l-.257-.17-2.87.852.782-2.777-.182-.271A8 8 0 1112 20z"/>
            </svg>
            <span className="t-small font-semibold">¿Dudas? Escríbenos</span>
        </a>
    );
}
