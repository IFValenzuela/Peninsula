import { REVEAL, useInViewOnce, useReveal } from '../hooks/useReveal';
import './bands.css';

const EASE = REVEAL.ease;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The statement beside one photograph that runs to the edge of the screen and rests on the blue section below.
export default function CredibilityBar() {
  // Plays once, like every other reveal on the site
  const [headRef, visible] = useInViewOnce(0.3);
  const [leadRef, leadStyle] = useReveal();

  // Each line rises out of its own mask as the section slides over the hero
  const line = (delayMs) => prefersReducedMotion() ? { display: 'block' } : {
    display: 'block',
    transform: visible ? 'translateY(0)' : 'translateY(106%)',
    transition: `transform 1100ms ${EASE} ${delayMs}ms`,
  };

  return (
    <section className="intro">
      <div className="intro-text">
        <h2 ref={headRef} className="t-statement t-intro">
          <span className="block overflow-hidden pb-[0.12em]">
            <span style={line(0)}>Ortopedia y medicina deportiva con estándares internacionales, en Mexicali.</span>
          </span>
        </h2>
        <p ref={leadRef} style={leadStyle} className="t-lead text-ink-soft mt-6 max-w-[36ch]">
          Te escuchamos, te revisamos con calma y te explicamos qué tienes, en español o en inglés.
        </p>
      </div>
      <figure className="intro-photo">
        <img
          src="/home/revision-1600.webp"
          srcSet="/home/revision-900.webp 900w, /home/revision-1600.webp 1600w, /home/revision-2400.webp 2400w"
          sizes="(min-width: 62rem) 56vw, 100vw" width="2400" height="1576" loading="lazy"
          alt="Un especialista revisa la rodilla de un paciente recostado"
        />
        <figcaption className="sample">Foto de muestra</figcaption>
      </figure>
    </section>
  );
}
