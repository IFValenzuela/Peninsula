import { useId, useState } from 'react';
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

function Area({ part, open, onToggle }) {
  const id = useId();
  const doc = doctors.find((d) => d.id === part.doctor);

  return (
    <li className="area" data-open={open || undefined}>
      <h3>
        <button type="button" className="wrap area-head" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span className="t-row">{part.name}</span>
          <span className="area-what">{part.conditions}</span>
          <span className="area-sign" aria-hidden="true" />
        </button>
      </h3>
      <div className="area-body" id={id} inert={!open}>
        <div>
          <div className="wrap area-in">
            <div>
              <p className="area-label">Ven a revisión si</p>
              <ul>{part.signs.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <p className="area-label">{doc ? 'Te atiende' : 'Con quién ir'}</p>
              {doc
                ? <p><Link to={`/equipo/${doc.id}`} className="link-under text-ink">{doc.name}</Link><br />{doc.specialty}</p>
                : <p>Cuéntanos qué sientes y te decimos qué especialista te conviene.</p>}
              <a href={whatsapp(`Hola, tengo una molestia en ${part.place} y me gustaría agendar una consulta.`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
                Agendar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

// surface: 'blue' on the home page; 'white' on /especialidades, under the mist PageHeader
export default function TriageWidget({ surface = 'blue' }) {
  const [headerRef, headerStyle] = useReveal();
  const [open, setOpen] = useState(() => new Set([0]));
  const toggle = (i) => setOpen((was) => {
    const now = new Set(was);
    if (!now.delete(i)) now.add(i);
    return now;
  });

  return (
    <section className={`areas ${surface === 'white' ? 'on-white' : 'on-blue'}`} id="triage">
      <div ref={headerRef} style={headerStyle} className="wrap areas-top">
        <h2 className="t-section">Área de atención</h2>
        <p className="t-lead">Elige dónde te duele y te decimos con quién ir.</p>
      </div>
      <ul>
        {bodyParts.map((part, i) => <Area key={part.name} part={part} open={open.has(i)} onToggle={() => toggle(i)} />)}
      </ul>
    </section>
  );
}
