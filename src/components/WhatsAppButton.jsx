import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { whatsapp } from '../data/clinic';
import ActionButton from './ActionButton';

export default function WhatsAppButton() {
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

    // White on /testimonios, whose ground is the same tint as the soft button
    return (
        <ActionButton
            look={pathname === '/testimonios' ? 'light' : 'soft'} icon="chat" label="¿Dudas? Escríbenos" aria-label="¿Dudas? Escríbenos por WhatsApp" href={whatsapp()}
            inert={away}
            className={`${away ? 'opacity-0' : ''} btn-short max-lg:hidden fixed bottom-6 right-6 z-50`}
        />
    );
}
