import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { whatsapp } from '../data/clinic';
import { doctors } from '../data/doctors';
import ActionButton from './ActionButton';
import './bands.css';

// `doctor` is set only where src/data/doctors.js backs the match; reception guides the rest.
// The signs need a doctor's review before launch.
const bodyParts = [
  {
    name: 'Rodilla', place: 'la rodilla', doctor: 'carlos-mendoza-rivera', conditions: 'Ligamentos, menisco y cartílago',
    signs: ['Duele al subir o bajar escaleras', 'Se hincha o se traba', 'Sientes que se te va'],
  },
  {
    name: 'Hombro', place: 'el hombro', doctor: 'ana-sofia-herrera', conditions: 'Manguito rotador, luxaciones y tendinitis',
    signs: ['Te cuesta levantar el brazo', 'Duele al dormir de ese lado', 'Se ha salido de su lugar'],
  },
  {
    name: 'Cadera', place: 'la cadera', conditions: 'Reemplazo articular y fracturas',
    signs: ['Duele en la ingle al caminar', 'Te cuesta ponerte los zapatos', 'Tuviste una caída'],
  },
  {
    name: 'Columna', place: 'la espalda', doctor: 'roberto-guzman-perez', conditions: 'Hernias discales, estenosis y dolor crónico',
    signs: ['El dolor baja por la pierna', 'Hormigueo o adormecimiento', 'No aguantas mucho tiempo de pie'],
  },
  {
    name: 'Pie y tobillo', place: 'el pie o el tobillo', conditions: 'Esguinces, fascitis plantar y fracturas',
    signs: ['Duele el talón al levantarte', 'El tobillo se dobla con facilidad', 'Sigue hinchado tras un golpe'],
  },
];

function Area({ part, open, onPick }) {
  const id = useId();
  const doc = doctors.find((d) => d.id === part.doctor);

  return (
    <li className="area" data-open={open || undefined}>
      <h3>
        <button type="button" className="area-head t-row" aria-expanded={open} aria-controls={id} onClick={onPick}>
          {part.name}<span className="area-hint">{part.conditions}</span>
        </button>
      </h3>
      <div className="area-body" id={id} hidden={!open}>
        <p className="area-what">{part.conditions}</p>
        <div className="area-cols">
          <div>
            <p className="area-label">Ven a revisión si</p>
            <ul>{part.signs.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <p className="area-label">{doc ? 'Te atiende' : 'Con quién ir'}</p>
            {doc
              ? <p><Link to={`/equipo/${doc.id}`} className="link-under text-ink">{doc.name}</Link><br />{doc.specialty}</p>
              : <p>Cuéntanos qué sientes y te decimos qué especialista te conviene.</p>}
          </div>
        </div>
        <ActionButton
          icon="date" label="Agendar consulta" detail="Por WhatsApp"
          href={whatsapp(`Hola, tengo una molestia en ${part.place} y me gustaría agendar una consulta.`)}
        />
      </div>
    </li>
  );
}

// A closed list: nothing opens until the visitor picks, and only one is open at a time.
// heading={false} on /especialidades, where the page title already says it
export default function TriageWidget({ heading = true }) {
  const [ref, style] = useReveal();
  const [open, setOpen] = useState(-1);
  const held = useRef(null);
  const list = useRef(null);

  // Arriving from the menu with an area already chosen: open it and bring it into view
  const { state, key } = useLocation();
  const asked = bodyParts.findIndex((p) => p.name === state?.zone);
  const [visit, setVisit] = useState(null);
  if (visit !== key) {
    setVisit(key);
    if (asked >= 0) setOpen(asked);
  }
  useEffect(() => {
    if (asked < 0) return undefined;
    const t = setTimeout(() => list.current.children[asked].scrollIntoView({ behavior: 'instant' }), 0);
    return () => clearTimeout(t);
  }, [asked, key]);

  const pick = (i) => (e) => {
    held.current = { el: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top };
    setOpen((was) => (was === i ? -1 : i));
  };

  // Closing the area above must not move the name that was just tapped
  useLayoutEffect(() => {
    if (!held.current) return;
    const { el, top } = held.current;
    held.current = null;
    window.scrollBy({ top: el.getBoundingClientRect().top - top, behavior: 'instant' });
  }, [open]);

  return (
    <section className={`areas sec ${heading ? 'bg-mist' : 'bg-white'}`} id="triage">
      <div ref={ref} style={style} className="wrap">
        <div className={heading ? 'section-top' : 'sr-only'}>
          <h2 className="t-section">Área de atención</h2>
          <p className="t-lead text-ink-soft">Elige dónde te duele y te decimos con quién ir.</p>
        </div>
        <ul className="area-list" ref={list}>
          {bodyParts.map((part, i) => <Area key={part.name} part={part} open={open === i} onPick={pick(i)} />)}
        </ul>
      </div>
    </section>
  );
}
