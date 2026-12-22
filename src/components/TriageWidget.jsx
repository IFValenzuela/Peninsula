import { useId, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { whatsapp } from '../data/clinic';
import { doctors } from '../data/doctors';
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
        <button type="button" className="area-head t-row" aria-expanded={open} aria-controls={id} onClick={onPick}>{part.name}</button>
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
        <a href={whatsapp(`Hola, tengo una molestia en ${part.place} y me gustaría agendar una consulta.`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Agendar por WhatsApp
        </a>
      </div>
    </li>
  );
}

// Wide screens: names on the left, the chosen area on the right. Phones: each name opens in place.
// heading={false} on /especialidades, where the page title already says it
export default function TriageWidget({ heading = true }) {
  const [ref, style] = useReveal();
  const [open, setOpen] = useState(0);
  const held = useRef(null);

  const pick = (i) => (e) => {
    held.current = { el: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top };
    const wide = window.matchMedia('(min-width: 62rem)').matches;
    setOpen((was) => (was === i && !wide ? -1 : i));
  };

  // Closing the area above must not move the name that was just tapped
  useLayoutEffect(() => {
    if (!held.current) return;
    const { el, top } = held.current;
    held.current = null;
    window.scrollBy({ top: el.getBoundingClientRect().top - top, behavior: 'instant' });
  }, [open]);

  return (
    <section className={`areas ${heading ? 'sec wash' : 'pb-[var(--sp-section)]'}`} id="triage">
      <div ref={ref} style={style} className="wrap">
        <div className={heading ? 'section-top' : 'sr-only'}>
          <h2 className="t-section">Área de atención</h2>
          <p className="t-lead text-ink-soft">Elige dónde te duele y te decimos con quién ir.</p>
        </div>
        <ul className="area-list">
          {bodyParts.map((part, i) => <Area key={part.name} part={part} open={open === i} onPick={pick(i)} />)}
        </ul>
      </div>
    </section>
  );
}
