import { useRef, useState } from 'react'
import { Facade, Hours } from '../components/Visit'
import { WhatsAppIcon } from '../components/Icons'
import { joints } from '../data/joints'
import { clinic, waLink } from '../data/clinic'
import { usePageMeta } from '../hooks/usePageMeta'

const PRIVATE = 'Prefiero decirlo en la cita'
const zones = [...joints.map((j) => j.name), 'Otra', PRIVATE]
const days = ['Cualquier día', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
const times = ['Cualquier hora', 'Mañana', 'Tarde']
const MAX = 300

function Choices({ name, legend, options, value, onChange, error }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="t-h4 mb-3">{legend}</legend>
      <div className="choices">
        {options.map((o) => (
          <label key={o}>
            <input type="radio" name={name} value={o} className="sr-only" checked={value === o} onChange={() => onChange(o)} aria-invalid={!!error} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {error && <p id={`${name}-error`} className="mt-2 text-error">{error}</p>}
    </fieldset>
  )
}

// Sin servidor: el formulario arma el mensaje y abre WhatsApp. Este sitio no guarda nada.
const compose = ({ nombre, zona, dia, turno, nota }) => [
  `Hola, soy ${nombre.trim()}. Quiero agendar una cita en Península OC.`,
  zona !== PRIVATE && `Zona: ${zona.toLowerCase()}`,
  dia !== days[0] && `Día: ${dia.toLowerCase()}`,
  turno !== times[0] && `Horario: ${turno.toLowerCase()}`,
  nota.trim(),
].filter(Boolean).join('\n')

export default function ContactoPage() {
  usePageMeta(
    'Agenda tu cita | Península OC, Mexicali',
    'Escríbenos por WhatsApp, llama al 686 551 0099 o visítanos en Av. Reforma 1089, esquina con Calle C, Mexicali.',
  )
  const form = useRef(null)
  const [data, setData] = useState({ nombre: '', zona: '', dia: days[0], turno: times[0], nota: '' })
  const [errors, setErrors] = useState({})
  const [opened, setOpened] = useState(null)

  const set = (key) => (value) => {
    setData((d) => ({ ...d, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = {
      nombre: data.nombre.trim() ? undefined : 'Escribe tu nombre.',
      zona: data.zona ? undefined : `Elige una zona o “${PRIVATE}”.`,
    }
    setErrors(found)
    const first = Object.keys(found).find((k) => found[k])
    if (first) { setOpened(null); form.current.elements[first][0]?.focus?.() ?? form.current.elements[first].focus?.(); return }
    const url = waLink(compose(data))
    setOpened(url)
    window.open(url, '_blank', 'noopener')
  }

  return (
    <div className="grid lg:grid-cols-[1fr_44%]">
      <div className="px-[var(--gutter)] pt-[calc(var(--header-h)+3rem)] pb-16 lg:pt-[calc(var(--header-h)+5rem)] lg:pr-20 lg:pb-28">
        <h1 className="t-display">Agenda tu cita</h1>
        <p className="t-lead mt-6">Llena estos datos y se abre WhatsApp con tu mensaje listo. Tú lo revisas y lo envías.</p>

        <form ref={form} noValidate onSubmit={submit} className="mt-12 grid max-w-[44rem] gap-10">
          <div>
            <label htmlFor="nombre" className="t-h4 mb-3 block">Nombre</label>
            <input
              id="nombre" name="nombre" autoComplete="name" className="field" value={data.nombre}
              onChange={(e) => set('nombre')(e.target.value)}
              aria-invalid={!!errors.nombre} aria-describedby={errors.nombre ? 'nombre-error' : undefined}
            />
            {errors.nombre && <p id="nombre-error" className="mt-2 text-error">{errors.nombre}</p>}
          </div>
          <Choices name="zona" legend="¿Qué te molesta?" options={zones} value={data.zona} onChange={set('zona')} error={errors.zona} />
          <Choices name="dia" legend="¿Qué día te queda mejor?" options={days} value={data.dia} onChange={set('dia')} />
          <Choices name="turno" legend="¿A qué hora?" options={times} value={data.turno} onChange={set('turno')} />
          <div>
            <label htmlFor="nota" className="t-h4 mb-1 block">¿Algo más? (opcional)</label>
            <p id="nota-ayuda" className="mb-3 muted">Por ejemplo, si es tu primera cita. No pongas diagnósticos ni estudios aquí.</p>
            <textarea id="nota" name="nota" rows={3} maxLength={MAX} aria-describedby="nota-ayuda" className="field" value={data.nota} onChange={(e) => set('nota')(e.target.value)} />
          </div>
          <div>
            <button type="submit" className="btn btn-blue w-full sm:w-auto"><WhatsAppIcon />Agendar por WhatsApp</button>
            <div role="status" className="empty:hidden mt-5">
              {opened && (
                <p>
                  Abrimos WhatsApp en otra ventana. Tu cita queda lista cuando recepción te responda.{' '}
                  <a href={opened} target="_blank" rel="noopener noreferrer" className="font-medium underline">¿No se abrió? Abrir WhatsApp otra vez</a>
                </p>
              )}
            </div>
            <p className="t-small mt-5 muted">Este sitio no guarda tus datos. No atendemos urgencias por este medio: si es una emergencia, llama al 911.</p>
          </div>
        </form>
      </div>

      <aside className="contact-side on-dark">
        <Facade sizes="(min-width: 64rem) 90vw, 170vw" />
        <div className="visit-card">
          <a href={clinic.tel} className="t-h2 block" aria-label={`Llamar al ${clinic.phone}`}>{clinic.phone}</a>
          <Hours className="mt-6" />
          <address className="mt-5 not-italic">{clinic.address.join(' ')}</address>
          <a href={clinic.map} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-block">Cómo llegar</a>
          <a href={`mailto:${clinic.email}`} className="link mt-5 block w-fit break-all">{clinic.email}</a>
        </div>
      </aside>
    </div>
  )
}
