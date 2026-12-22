import { useEffect, useRef, useState } from 'react';
import Link from './TransitionLink';
import BookButton from './BookButton';
import ZoneImage from './ZoneImage';
import { joints } from '../data/joints';
import { clinic } from '../data/clinic';
import { getDoctorBySlug } from '../data/doctors';
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from '../lib/gsap';
import { STOPS, PER_STOP, FOCUS_X, settle, loadFrames, nearest } from '../lib/journey';

const LAST = STOPS.length - 1;
let opened = false; // la entrada se ve una vez por carga

function Zone({ joint, active }) {
  const doctor = joint.doctorId && getDoctorBySlug(joint.doctorId);
  return (
    <div className="stop" data-active={active} inert={!active}>
      <h2 className="t-display">{joint.name}</h2>
      <p className="t-lead mt-4">{joint.feels}</p>
      <ul className="stop-list">
        {joint.conditions.map((c) => <li key={c.name}>{c.name}</li>)}
      </ul>
      <div className="stop-actions">
        <BookButton className="btn-white" message={`Hola, quiero agendar una cita. Zona: ${joint.name.toLowerCase()}.`} />
        {doctor
          ? <Link to={`/equipo/${doctor.id}`} className="link">Ver {doctor.title === 'Dra.' ? 'a la' : 'al'} {doctor.shortName}</Link>
          : <Link to={`/especialidades#${joint.id}`} className="link">Cuándo consultar</Link>}
      </div>
    </div>
  );
}

/**
 * Portada y selector en una sola pieza: la cámara recorre un cuerpo de cristal con el scroll
 * y se detiene en cada zona. Los botones llevan directo a la zona.
 */
export default function Journey() {
  const root = useRef(null);
  const canvas = useRef(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const trigger = useRef(null);
  const paint = useRef(null);

  // Las imágenes nítidas de cada parada se piden cuando la portada ya se ve
  useEffect(() => { const t = setTimeout(() => setReady(true), 600); return () => clearTimeout(t); }, []);

  useGSAP((_, contextSafe) => {
    const el = root.current;
    const cv = canvas.current;
    const ctx = cv.getContext('2d', { alpha: false });
    const motion = window.matchMedia(MOTION_OK).matches;
    let at = 0;
    let shown = null;
    let current = 0;
    let loader = null;

    const draw = (force) => {
      const img = loader && nearest(loader.frames, at * PER_STOP);
      if (!img || (img === shown && !force)) return;
      shown = img;
      const s = Math.max(cv.width / img.width, cv.height / img.height);
      const w = img.width * s;
      const h = img.height * s;
      ctx.drawImage(img, (cv.width - w) * FOCUS_X, (cv.height - h) / 2, w, h);
    };

    const render = (p) => {
      at = motion ? settle(p) : Math.round(p);
      draw();
      // Al detenerse, la imagen nítida cubre al cuadro en movimiento
      el.querySelectorAll('.stage img').forEach((img) => {
        const d = Math.abs(at - img.dataset.stop);
        img.style.opacity = Math.max(0, 1 - d * 28);
      });
      const i = Math.round(p);
      if (i !== current) { current = i; setActive(i); }
    };

    const size = () => {
      const r = cv.getBoundingClientRect();
      const k = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(r.width * k);
      cv.height = Math.round(r.height * k);
      draw(true);
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    if (motion) loader = loadFrames(contextSafe(() => draw()), window.innerWidth < 768 || navigator.connection?.saveData ? 2 : 1);

    const state = { p: 0 };
    const tween = gsap.to(state, {
      p: LAST, ease: 'none', onUpdate: () => render(state.p),
      scrollTrigger: {
        trigger: el, start: 'top top', scrub: motion ? 0.7 : true, invalidateOnRefresh: true,
        // La última pantalla se reserva para que la hoja clara suba sobre la portada ya quieta
        end: () => `+=${el.offsetHeight - 2 * el.firstElementChild.offsetHeight}`,
      },
    });
    trigger.current = tween.scrollTrigger;
    paint.current = () => render(state.p);
    render(tween.scrollTrigger.progress * LAST);

    if (motion && !opened) {
      const split = SplitText.create('.journey-title', { type: 'lines', mask: 'lines', linesClass: 'line' });
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .fromTo('.stage', { scale: 1.12 }, { scale: 1, duration: 2.4 }, 0)
        .from(split.lines, { yPercent: 115, duration: 1.3, stagger: 0.09, onComplete: () => split.revert() }, 0.15)
        .from('.journey-in', { y: 28, autoAlpha: 0, duration: 1.1, stagger: 0.07 }, 0.45);
    }
    opened = true;

    return () => { ro.disconnect(); loader?.stop(); };
  }, { scope: root });

  const go = (i) => {
    const t = trigger.current;
    window.scrollTo({ top: t.start + ((t.end - t.start) * i) / LAST, behavior: 'smooth' });
  };

  useEffect(() => { ScrollTrigger.refresh(); }, []);
  useEffect(() => { if (ready) paint.current?.(); }, [ready]); // las imágenes nuevas toman su opacidad

  return (
    <section ref={root} className="journey on-dark" aria-label="Zonas que atendemos" style={{ '--stops': LAST }}>
      <div className="journey-pin">
        <div className="stage" aria-hidden="true">
          <canvas ref={canvas} />
          {STOPS.map((id, i) => (i === 0 || ready) && (
            <ZoneImage key={id} zone={id} eager data-stop={i} fetchPriority={i === 0 ? 'high' : 'low'} style={{ opacity: i === 0 ? 1 : 0 }} />
          ))}
        </div>

        <div className="wrap journey-copy">
          <div className="stop" data-active={active === 0} inert={active !== 0}>
            <h1 className="journey-title t-mega">Dinos dónde te duele.</h1>
            <p className="t-lead journey-in mt-5 lg:mt-7">Clínica de ortopedia y traumatología en Mexicali.</p>
            <div className="stop-actions journey-in">
              <BookButton className="btn-white" />
              <a href={clinic.tel} className="link">Llamar al {clinic.phone}</a>
            </div>
          </div>
          {joints.map((j, i) => <Zone key={j.id} joint={j} active={active === i + 1} />)}
        </div>

        <nav className="zones journey-in" aria-label="Elige la zona que te duele">
          {joints.map((j, i) => (
            <button key={j.id} type="button" aria-current={active === i + 1 ? 'true' : undefined} onClick={() => go(i + 1)}>{j.name}</button>
          ))}
        </nav>
      </div>
    </section>
  );
}
