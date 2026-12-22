import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { REVEAL, revealStyle, useInViewOnce } from '../hooks/useReveal';
import { PHONE, TEL } from '../data/clinic';
import ActionButton from './ActionButton';
import './HeroWall.css';

// Built from source-images/hero-wall-{wide,tall}.png: the clinic photo with the plaster
// wall extended to the left, so the copy sits on empty wall instead of on the door.
const srcSet = (shape, widths, ext) => widths.map(w => `/hero/wall-${shape}-${w}.${ext} ${w}w`).join(', ');
const WIDE = [1200, 1920, 2560, 3840, 5120];
const TALL = [800, 1200, 1800, 2400];
// Must match the media query in HeroWall.css
const TALL_MEDIA = '(max-aspect-ratio: 79/50)';
const WIDE_SIZES = 'max(100vw, 205vh)';
const TALL_SIZES = 'max(100vw, 82vh)';

const LINES = ['Recupera', 'lo que', 'más importa.'];

export default function HeroWall() {
  const [sectionRef, visible] = useInViewOnce(0.05);

  // Curtain: expose the measured height so .curtain can pin it at any viewport size
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => el.style.setProperty('--curtain-h', `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, [sectionRef]);

  // Touch devices: keep the opening height so collapsing address bars don't zoom the photo
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !window.matchMedia('(pointer: coarse)').matches) return;
    let width = window.innerWidth;
    const lock = () => el.style.setProperty('--hero-h', `${window.innerHeight}px`);
    lock();
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      lock();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [sectionRef]);

  return (
    <section id="inicio" ref={sectionRef} className="curtain hw">
      <picture>
        <source media={TALL_MEDIA} type="image/avif" srcSet={srcSet('tall', TALL, 'avif')} sizes={TALL_SIZES} />
        <source media={TALL_MEDIA} type="image/webp" srcSet={srcSet('tall', TALL, 'webp')} sizes={TALL_SIZES} />
        <source type="image/avif" srcSet={srcSet('wide', WIDE, 'avif')} sizes={WIDE_SIZES} />
        <source type="image/webp" srcSet={srcSet('wide', WIDE, 'webp')} sizes={WIDE_SIZES} />
        <img className="hw-photo" src="/hero/wall-wide-1920.webp" fetchPriority="high" alt="Médico de Península OC frente a la entrada de la clínica en Mexicali" />
      </picture>
      <div className="hw-shade" aria-hidden="true" />

      <div className="hw-copy">
        <h1>
          {LINES.map((line, i) => (
            <span key={line} className="hw-line">
              <span
                className={i === LINES.length - 1 ? 'hw-accent' : undefined}
                style={{
                  transform: visible ? 'none' : 'translateY(110%)',
                  transition: `transform 1100ms ${REVEAL.ease} ${300 + i * 110}ms`,
                }}
              >
                {line}{' '}
              </span>
            </span>
          ))}
        </h1>
        <p style={revealStyle(visible, 850)}>
          Ortopedia y medicina deportiva en Mexicali, de la primera consulta a tu recuperación.
        </p>
        <div className="hw-actions" style={revealStyle(visible, 930)}>
          <ActionButton look="light" icon="call" label="Agendar consulta" detail={`Llama al ${PHONE}`} href={TEL} />
          <Link to="/equipo" className="link-under">Conocer al equipo</Link>
        </div>
      </div>
    </section>
  );
}
