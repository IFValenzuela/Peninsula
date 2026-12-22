import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import './bands.css';

const testimonials = [
  {
    result: 'Volvió a caminar por la sierra en 5 meses',
    name: 'Laura Peña', age: 52, diagnosis: 'Reemplazo total de cadera',
    quote: 'Caminar era una tortura. Después del reemplazo de cadera, volví a recorrer los senderos de la sierra. El equipo de Península OC me acompañó en cada paso de mi recuperación.',
  },
  {
    result: 'Nada 3 km al día, sin dolor',
    name: 'María Elena Cortés', age: 45, diagnosis: 'Reparación de manguito rotador',
    quote: 'El dolor en mi hombro me impedía hasta levantar el brazo. La Dra. Herrera diseñó un plan integral que combinó cirugía mínimamente invasiva con rehabilitación deportiva. Hoy nado 3 km diarios sin dolor.',
  },
  {
    result: 'De vuelta en la cancha a los 8 meses',
    name: 'Alejandro Ruiz', age: 34, diagnosis: 'Reconstrucción de LCA',
    quote: 'Después de romperme el ligamento cruzado en un partido, pensé que no volvería a jugar. El Dr. Mendoza no solo reconstruyó mi rodilla, sino mi confianza. A los 8 meses ya estaba de vuelta en la cancha.',
  },
  {
    result: 'Volvió a competir en 4 meses',
    name: 'Fernando Castillo', age: 28, diagnosis: 'Hernia discal L4-L5',
    quote: 'Como atleta de CrossFit, mi espalda era mi punto débil. El Dr. Guzmán realizó una cirugía mínimamente invasiva que me cambió la vida. En 4 meses volví a competir y logré mi mejor marca personal.',
  },
];

const count = testimonials.length;
const TURN = 12000; // ms per story: long enough to read the longest one without hurrying
const phone = () => window.matchMedia('(max-width: 47.99rem)').matches;
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Story({ t, lead, ...rest }) {
  return (
    <li className={lead ? 'story-lead' : undefined} {...rest}>
      <h3 className={lead ? 't-lead' : 't-card'}>{t.result}</h3>
      <blockquote className={lead ? 't-quote' : undefined}>“{t.quote}”</blockquote>
      <p className="story-who"><b>{t.name}, {t.age} años</b>{t.diagnosis}</p>
    </li>
  );
}

// Wide screens show all four. Phones show one at a time: it turns by itself until
// someone taps a dot, waits while a finger rests on it, and can be swiped.
// heading={false} on /testimonios, where the page title already says it
export default function Testimonials({ heading = true }) {
  const [headerRef, headerStyle] = useReveal();
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !still());
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);

  // A copy of the first story closes the row, so the turn from last to first keeps moving forward
  const slide = (i, behavior = still() ? 'instant' : 'smooth') => {
    const ul = track.current;
    ul.scrollTo({ left: ul.children[i].offsetLeft - ul.children[0].offsetLeft, behavior });
  };
  useEffect(() => {
    const ul = track.current;
    let settle;
    const onScroll = () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        if (!phone()) return;
        const at = Math.round(ul.scrollLeft / (ul.children[1].offsetLeft - ul.children[0].offsetLeft));
        if (at >= count) ul.scrollTo({ left: 0, behavior: 'instant' });
        setIndex(at % count);
      }, 100);
    };
    ul.addEventListener('scroll', onScroll, { passive: true });
    const obs = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    obs.observe(ul);
    return () => { clearTimeout(settle); ul.removeEventListener('scroll', onScroll); obs.disconnect(); };
  }, []);

  // Waits while the story is off screen or under a finger; every change starts the count again
  useEffect(() => {
    if (!playing || !seen || held) return undefined;
    const t = setTimeout(() => { if (phone()) slide(index + 1); }, TURN);
    return () => clearTimeout(t);
  }, [playing, seen, held, index]);

  return (
    <section className="stories sec bg-white" id="testimonios">
      <div className="wrap">
        <h2 ref={headerRef} style={headerStyle} className={heading ? 't-section text-center' : 'sr-only'}>Experiencias de nuestros pacientes</h2>
        <ul ref={track} onTouchStart={() => setHeld(true)} onTouchEnd={() => setHeld(false)} onTouchCancel={() => setHeld(false)}>
          {testimonials.map((t, i) => <Story key={t.name} t={t} lead={i === 0} />)}
          <Story t={testimonials[0]} lead data-copy aria-hidden="true" />
        </ul>
        <div className="story-dots">
          {testimonials.map((t, i) => (
            <button key={t.name} type="button" aria-label={`Historia ${i + 1} de ${count}`} aria-current={i === index || undefined} onClick={() => { setPlaying(false); slide(i); }} />
          ))}
        </div>
      </div>
    </section>
  );
}
