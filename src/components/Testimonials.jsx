import { useReveal } from '../hooks/useReveal';
import './bands.css';

// All four stay on the page, still, so nobody has to chase them. The result comes first.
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

function Story({ t, lead }) {
  const [ref, style] = useReveal();
  return (
    <li ref={ref} style={style} className={lead ? 'story-lead' : undefined}>
      <h3 className={lead ? 't-lead' : 't-card'}>{t.result}</h3>
      <blockquote className={lead ? 't-quote' : undefined}>“{t.quote}”</blockquote>
      <p className="story-who"><b>{t.name}, {t.age} años</b>{t.diagnosis}</p>
    </li>
  );
}

// heading={false} on /testimonios, where the page title already says it
export default function Testimonials({ heading = true }) {
  const [headerRef, headerStyle] = useReveal();
  return (
    <section className={`stories ${heading ? 'sec' : 'pb-[var(--sp-section)]'}`} id="testimonios">
      <div className="wrap">
        <h2 ref={headerRef} style={headerStyle} className={heading ? 't-section text-center' : 'sr-only'}>Experiencias de nuestros pacientes</h2>
        <ul>{testimonials.map((t, i) => <Story key={t.name} t={t} lead={i === 0} />)}</ul>
      </div>
    </section>
  );
}
