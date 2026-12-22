import { useRef, useState } from 'react';
import ActionButton from '../components/ActionButton';
import VisitBand from '../components/VisitBand';
import { whatsapp } from '../data/clinic';

const reasons = ['Rodilla', 'Hombro', 'Cadera', 'Columna', 'Pie y tobillo', 'Medicina deportiva', 'No estoy seguro'];

const bring = [
  { what: 'Tus estudios', detail: 'Radiografías o resonancias, si ya tienes.' },
  { what: 'Tus medicamentos', detail: 'La lista de los que tomas.' },
];

// There is no server behind the form: it writes the message and the patient sends it from WhatsApp
function message({ name, zone, text }) {
  return [
    name.trim() ? `Hola, soy ${name.trim()}.` : 'Hola.',
    'Me gustaría agendar una cita en Península OC.',
    zone && `Zona: ${zone}.`,
    text.trim(),
  ].filter(Boolean).join(' ');
}

export default function ContactoPage() {
  const [form, setForm] = useState({ name: '', zone: '', text: '' });
  const send = useRef(null);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <>
      <VisitBand page />

      <section className="sec bg-white">
        <div className="wrap split">
          <div className="mid">
            <h2 className="t-section">Cuéntanos qué te duele</h2>
            <p className="t-lead text-ink-soft mt-4">Escribimos el mensaje por ti. Solo lo envías por WhatsApp.</p>
          </div>
          <form className="grid gap-6" onSubmit={(e) => { e.preventDefault(); send.current.querySelector('a').click(); }}>
            <label>Tu nombre<input type="text" autoComplete="name" className="field" value={form.name} onChange={set('name')} /></label>
            <label>¿Dónde te duele?
              <select className="field" value={form.zone} onChange={set('zone')}>
                <option value="">Elige una zona</option>
                {reasons.map((z) => <option key={z}>{z}</option>)}
              </select>
            </label>
            <label>¿Qué sientes?<textarea rows={3} className="field" value={form.text} onChange={set('text')} /></label>
            <div ref={send} className="grid"><ActionButton icon="chat" label="Enviar por WhatsApp" detail="Se abre con tu mensaje escrito" href={whatsapp(message(form))} /></div>
          </form>
        </div>
      </section>

      <section className="sec bg-mist">
        <div className="wrap text-center">
          <h2 className="t-section head-gap">En tu primera visita trae</h2>
          <div className="grid md:grid-cols-2 gap-x-[var(--sp-col-gap)] gap-y-10 max-w-[56rem] mx-auto">
            {bring.map((b) => (
              <div key={b.what}>
                <h3 className="t-card">{b.what}</h3>
                <p className="text-ink-soft mt-2">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
