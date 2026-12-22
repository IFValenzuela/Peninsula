import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { clinic, waLink } from '../data/clinic';
import { WhatsAppIcon } from './Icons';
import { ScrollTrigger, useGSAP } from '../lib/gsap';

// Teléfono: agendar a la mano mientras lees; se retira donde ya hay un botón igual a la vista
export default function ActionBar() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);

  useGSAP(() => {
    const from = document.querySelector('.journey, .page-top, .doctor-top');
    const to = document.querySelector('.visit');
    if (!from || !to) return;
    ScrollTrigger.create({
      trigger: from, start: 'bottom 40%', endTrigger: to, end: 'top 70%',
      onToggle: (t) => setShow(t.isActive),
    });
  }, { dependencies: [pathname], revertOnUpdate: true });

  const [at, setAt] = useState(pathname);
  if (at !== pathname) { setAt(pathname); setShow(false); }

  return (
    <div className="action-bar" data-show={show} inert={!show}>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-blue"><WhatsAppIcon /><span>Agendar<span className="max-[24rem]:sr-only"> por WhatsApp</span></span></a>
      <a href={clinic.tel} aria-label={`Llamar al ${clinic.phone}`} className="btn btn-glass">Llamar</a>
    </div>
  );
}
