import { useRef, useState } from 'react';
import ActionButton from '../components/ActionButton';
import { ADDRESS, EMAIL, MAPS, PHONE, TEL, hours, whatsapp } from '../data/clinic';
import './options.css';

// Five ways to join the two halves of /contacto, for the owner to choose from. Not part of the site: only the
// private comparison page loads this file. Once one is chosen it moves to pages/ and this folder goes.
const reasons = ['Rodilla', 'Hombro', 'Cadera', 'Columna', 'Pie y tobillo', 'Medicina deportiva', 'No estoy seguro'];
const message = ({ name, zone, text }) => [
  name.trim() ? `Hola, soy ${name.trim()}.` : 'Hola.', 'Me gustaría agendar una cita en Península OC.', zone && `Zona: ${zone}.`, text.trim(),
].filter(Boolean).join(' ');

function Form({ wide = false }) {
  const [form, setForm] = useState({ name: '', zone: '', text: '' });
  const send = useRef(null);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  return (
    <form className={`co-form ${wide ? 'co-form-wide' : ''}`} onSubmit={(e) => { e.preventDefault(); send.current.querySelector('a').click(); }}>
      <label>Tu nombre<input type="text" autoComplete="name" className="field" value={form.name} onChange={set('name')} /></label>
      <label>¿Dónde te duele?
        <select className="field" value={form.zone} onChange={set('zone')}><option value="">Elige una zona</option>{reasons.map((z) => <option key={z}>{z}</option>)}</select>
      </label>
      <label className="co-text">¿Qué sientes?<textarea rows={3} className="field" value={form.text} onChange={set('text')} /></label>
      <div ref={send} className="co-send"><ActionButton icon="chat" label="Enviar por WhatsApp" detail="Se abre con tu mensaje escrito" href={whatsapp(message(form))} /></div>
    </form>
  );
}
const Hours = () => <dl className="co-hours">{hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl>;
const Address = () => <p>{ADDRESS}<br /><a href={MAPS} target="_blank" rel="noopener noreferrer" className="link-under">Cómo llegar</a></p>;
const Mail = () => <p><a href={`mailto:${EMAIL}`} className="link-under">{EMAIL}</a></p>;
const Call = () => <ActionButton icon="call" label="Llamar ahora" detail={PHONE} href={TEL} />;
const OrCall = () => <p className="co-or">¿Prefieres llamar? <a href={TEL} className="link-under">{PHONE}</a></p>;
const Bring = () => <><p><b>Tus estudios</b><br />Radiografías o resonancias, si ya tienes.</p><p><b>Tus medicamentos</b><br />La lista de los que tomas.</p></>;
const BringLine = () => <section className="co-bring"><p>En tu primera visita trae tus radiografías o resonancias, si ya tienes, y la lista de tus medicamentos.</p></section>;
const Door = () => <img className="co-door" src="/home/entrada-1200.webp" srcSet="/home/entrada-800.webp 800w, /home/entrada-1200.webp 1200w" sizes="(min-width: 48rem) 50vw, 100vw" width="1200" height="1131" alt="Entrada de la clínica, con el número 1089 sobre la puerta de cristal" />;
const Wide = () => (
  <picture>
    <source media="(max-width: 47.99rem)" srcSet="/home/entrada-800.webp 800w, /home/entrada-1200.webp 1200w" sizes="100vw" />
    <img className="co-wide" src="/hero/wall-wide-1920.webp" srcSet="/hero/wall-wide-1200.webp 1200w, /hero/wall-wide-1920.webp 1920w, /hero/wall-wide-2560.webp 2560w" sizes="100vw" alt="Entrada de Península OC" />
  </picture>
);
const LEAD = 'Escribimos el mensaje por ti. Solo lo envías por WhatsApp.';

// 1. The form takes the place beside the door; everything else is one row under both
function BesideTheDoor() {
  return (
    <div className="co co1">
      <section className="co-half">
        <div className="co-photo"><Door /></div>
        <div className="co-side"><h1 className="t-section">Agenda tu cita</h1><p className="co-lead">{LEAD}</p><Form /><OrCall /></div>
      </section>
      <section className="co-three">
        <div><h2 className="t-card">Horario</h2><Hours /></div>
        <div><h2 className="t-card">Dónde estamos</h2><Address /><Mail /></div>
        <div><h2 className="t-card">En tu primera visita trae</h2><Bring /></div>
      </section>
    </div>
  );
}

// 2. Two equal halves of one frame: call, or write
function CallOrWrite() {
  return (
    <div className="co co2">
      <header><h1 className="t-statement">Agenda tu cita</h1><p className="co-lead">Llámanos o escríbenos, como prefieras.</p></header>
      <section className="co-pair">
        <div><h2 className="t-card">Llámanos</h2><Call /><Hours /><Address /><Mail /></div>
        <div><h2 className="t-card">Escríbenos</h2><Form /></div>
      </section>
      <BringLine />
      <Wide />
    </div>
  );
}

// 3. One frame, one thing at a time
const WAYS = ['Llamar', 'Escribir', 'Visitar'];
function OneAtATime() {
  const [on, setOn] = useState(0);
  const tabs = useRef([]);
  const keys = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (on + step + 3) % 3;
    setOn(next); tabs.current[next].focus();
  };
  const panels = [
    <><Call /><Hours /></>,
    <Form key="f" />,
    <><Address /><h2 className="t-card">En tu primera visita trae</h2><Bring /><Mail /></>,
  ];
  return (
    <div className="co co3">
      <section className="co-half">
        <div className="co-photo"><Door /></div>
        <div className="co-side">
          <h1 className="t-section">¿Cómo quieres agendar?</h1>
          <div role="tablist" aria-label="Formas de agendar" onKeyDown={keys}>
            {WAYS.map((w, i) => <button key={w} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`via-${i}`} aria-controls={`panel-${i}`} aria-selected={on === i} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}>{w}</button>)}
          </div>
          <div className="co3-stage">{panels.map((p, i) => <div key={WAYS[i]} role="tabpanel" id={`panel-${i}`} aria-labelledby={`via-${i}`} inert={on !== i}>{p}</div>)}</div>
        </div>
      </section>
    </div>
  );
}

// 4. The visit in the order it happens
function InOrder() {
  return (
    <div className="co co4">
      <header><h1 className="t-statement">Tu cita, paso a paso</h1></header>
      <ol>
        <li><h2 className="t-section"><span>1</span>Cuéntanos qué te duele</h2><div><Form /><OrCall /></div></li>
        <li><h2 className="t-section"><span>2</span>Ven a la clínica</h2><div className="co4-visit"><Door /><div><Address /><Hours /></div></div></li>
        <li><h2 className="t-section"><span>3</span>Trae contigo</h2><div className="co4-bring"><Bring /></div></li>
      </ol>
    </div>
  );
}

// 5. The door across the screen, then everything down one centre line
function DownTheMiddle() {
  return (
    <div className="co co5">
      <Wide />
      <section>
        <h1 className="t-statement">Agenda tu cita</h1><p className="co-lead">{LEAD}</p>
        <Form wide /><OrCall />
      </section>
      <section className="co5-facts"><Hours /><div><Address /><Mail /></div></section>
      <BringLine />
    </div>
  );
}

const ALL = [BesideTheDoor, CallOrWrite, OneAtATime, InOrder, DownTheMiddle];
export default function Options() {
  const [n, setN] = useState(0);
  const Page = ALL[n];
  return (
    <>
      <Page />
      <nav className="op-pick" aria-label="Options to compare">
        <span>Option</span>{ALL.map((_, i) => <button key={i} type="button" aria-label={`Option ${i + 1}`} aria-pressed={n === i} onClick={() => { setN(i); window.scrollTo({ top: 0, behavior: 'instant' }); }}>{i + 1}</button>)}
      </nav>
    </>
  );
}
