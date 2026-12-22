import { useParams } from 'react-router-dom'
import BookButton from '../components/BookButton'
import Portrait from '../components/Portrait'
import Quote from '../components/Quote'
import Visit from '../components/Visit'
import Link from '../components/TransitionLink'
import { getDoctorBySlug } from '../data/doctors'
import { SHOW_TESTIMONIALS } from '../data/clinic'
import { usePageMeta } from '../hooks/usePageMeta'

export default function DoctorPage() {
  const { slug } = useParams()
  const d = getDoctorBySlug(slug)

  usePageMeta(
    d ? `${d.name}, ${d.specialty.toLowerCase()} | Península OC` : 'Médico no encontrado | Península OC',
    d && `${d.name} atiende en Península OC, Mexicali. Consulta su formación y agenda por WhatsApp.`,
  )

  if (!d) {
    return (
      <div className="page-top on-dark"><div className="wrap page-top-copy">
        <h1 className="t-display">No encontramos a ese médico</h1>
        <Link to="/equipo" className="btn btn-white mt-10">Ver al equipo</Link>
      </div></div>
    )
  }

  const message = `Hola, quiero agendar una cita con ${d.title === 'Dra.' ? 'la' : 'el'} ${d.name}.`
  const withDoctor = `${d.title === 'Dra.' ? 'la' : 'el'} ${d.shortName}`

  return (
    <>
      <article>
        <header className="doctor-top on-dark">
          <div className="wrap grid gap-x-16 gap-y-9 pt-[calc(var(--header-h)+1.5rem)] pb-14 lg:grid-cols-12 lg:items-end lg:pb-[clamp(3rem,5vw,5rem)]">
            <Portrait doctor={d} eager sizes="(min-width: 64rem) 40vw, 92vw" className="rounded-[var(--radius)] lg:col-span-5" />
            <div className="lg:col-span-7">
              <Link to="/equipo" className="link">Todo el equipo</Link>
              <h1 className="t-display mt-6" data-lines>{d.name}</h1>
              <p className="t-lead mt-4 text-ash" data-rise>{d.specialty}</p>
              <p className="t-lead mt-8 max-w-[30em]" data-rise>{d.summary}</p>
              {d.cedula && <p className="mt-4">Cédula profesional {d.cedula}</p>}
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3" data-rise>
                <BookButton className="btn-white" message={message} />
                <span className="text-ash">Atiende en {d.languages.join(', ').replace(/, ([^,]*)$/, ' y $1').toLowerCase()}</span>
              </div>
            </div>
          </div>
        </header>

        <section className="wrap section grid gap-x-12 gap-y-8 lg:grid-cols-12" aria-labelledby="atiende">
          <h2 id="atiende" className="t-h2 lg:col-span-4" data-lines>Qué atiende</h2>
          <ul className="t-lead grid max-w-none! gap-x-12 gap-y-4 sm:grid-cols-2 lg:col-span-8">
            {d.specializations.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </section>

        <section className="wrap grid gap-x-12 gap-y-8 pb-[var(--section)] lg:grid-cols-12" aria-labelledby="formacion">
          <h2 id="formacion" className="t-h2 lg:col-span-4" data-lines>Formación</h2>
          <div className="lg:col-span-8">
            <ol className="grid gap-y-8">
              {d.education.map((e) => (
                <li key={e.degree} className="grid gap-x-12 gap-y-1 sm:grid-cols-[6rem_1fr]">
                  <span className="t-h3">{e.year}</span>
                  <div><h3 className="t-h4">{e.degree}</h3><p className="muted">{e.institution}</p></div>
                </li>
              ))}
            </ol>
            <h3 className="t-h4 mt-14">Certificaciones</h3>
            <ul className="mt-3 grid gap-2">{d.certifications.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        {SHOW_TESTIMONIALS && (
          <section className="wrap" aria-labelledby="pacientes">
            <h2 id="pacientes" className="t-h2">Lo que cuentan sus pacientes</h2>
            <div className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-2">
              {d.testimonials.map((t) => <Quote key={t.name} item={t} className="t-h3 font-normal!" />)}
            </div>
          </section>
        )}
      </article>
      <Visit title={`Agenda con ${withDoctor}`} lead="Escríbenos por WhatsApp o llámanos. Recepción te confirma día y hora." message={message} />
    </>
  )
}
