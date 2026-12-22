import PageTop from '../components/PageTop'
import ZoneImage from '../components/ZoneImage'
import BookButton from '../components/BookButton'
import Visit from '../components/Visit'
import Link from '../components/TransitionLink'
import { useRef, useState } from 'react'
import { joints } from '../data/joints'
import { getDoctorBySlug } from '../data/doctors'
import { ScrollTrigger, useGSAP } from '../lib/gsap'
import { usePageMeta } from '../hooks/usePageMeta'

// POR CONFIRMAR con la clínica: publicar solo el equipo y los tratamientos que realmente se ofrecen
const equipment = [
  'Artroscopía de alta definición',
  'Cirugía asistida por navegación',
  'Resonancia magnética 3T',
  'Terapia con células madre y PRP',
]

function Zone({ joint }) {
  const doctor = joint.doctorId && getDoctorBySlug(joint.doctorId)
  return (
    <section id={joint.id} className="zone" aria-labelledby={`${joint.id}-t`}>
      <div className="zone-img lg:hidden"><ZoneImage zone={joint.id} sizes="100vw" /></div>
      <h2 id={`${joint.id}-t`} className="t-display">{joint.name}</h2>
      <p className="t-lead muted mt-4">{joint.feels}</p>
      <ul className="mt-9 grid gap-5">
        {joint.conditions.map((c) => (
          <li key={c.name}>
            <span className="t-h3">{c.name}</span>
            {c.gloss && <span className="muted mt-1 block">{c.gloss}</span>}
          </li>
        ))}
      </ul>
      <h3 className="t-h4 mt-10">Consulta pronto si</h3>
      <ul className="mt-3 grid gap-2">{joint.signals.map((s) => <li key={s}>{s}</li>)}</ul>
      <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <BookButton message={`Hola, quiero agendar una cita. Zona: ${joint.name.toLowerCase()}.`} />
        {doctor && <Link to={`/equipo/${doctor.id}`} className="link">Ver {doctor.title === 'Dra.' ? 'a la' : 'al'} {doctor.shortName}</Link>}
      </div>
    </section>
  )
}

export default function EspecialidadesPage() {
  usePageMeta(
    'Rodilla, hombro, cadera, columna y tobillo | Península OC',
    'Qué problemas atendemos en cada zona y cuándo conviene consultar pronto. Clínica de ortopedia en Mexicali.',
  )
  const root = useRef(null)
  const [active, setActive] = useState(joints[0].id)

  // En escritorio la imagen se queda y cambia con la zona que vas leyendo
  useGSAP(() => {
    joints.forEach((j) => ScrollTrigger.create({
      trigger: `#${j.id}`, start: 'top 55%', end: 'bottom 55%', onToggle: (t) => t.isActive && setActive(j.id),
    }))
  }, { scope: root })

  return (
    <>
      <PageTop title="Qué atendemos" lead="Busca la zona que te molesta y mira qué problemas vemos en consulta." zone="cadera">
        <nav aria-label="Zonas" className="flex flex-wrap gap-2">
          {joints.map((j) => <a key={j.id} href={`#${j.id}`} className="btn btn-glass btn-sm">{j.name}</a>)}
        </nav>
      </PageTop>
      <div ref={root} className="zone-grid">
        <div className="zone-stage" aria-hidden="true">
          {joints.map((j) => <ZoneImage key={j.id} zone={j.id} sizes="70vw" data-active={active === j.id} />)}
        </div>
        <div className="px-[var(--gutter)] lg:pr-10">
          {joints.map((j) => <Zone key={j.id} joint={j} />)}
          <p className="t-small muted max-w-[42em]">
            Esto te orienta, no es un diagnóstico. Ve a urgencias o llama al 911 si hay deformidad después de un golpe, o si con el
            dolor de espalda pierdes fuerza en las piernas o control para orinar.
          </p>
        </div>
      </div>
      <section className="wrap pt-[var(--section)]" aria-labelledby="equipo-medico">
        <h2 id="equipo-medico" className="t-h2" data-lines>Estudios y equipo</h2>
        <ul className="t-h3 mt-10 grid gap-x-12 gap-y-6 font-normal! sm:grid-cols-2">{equipment.map((e) => <li key={e} data-rise>{e}</li>)}</ul>
      </section>
      <Visit />
    </>
  )
}
