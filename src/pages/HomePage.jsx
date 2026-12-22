import Journey from '../components/Journey'
import Team from '../components/Team'
import Quote from '../components/Quote'
import Visit from '../components/Visit'
import ZoneImage from '../components/ZoneImage'
import Link from '../components/TransitionLink'
import { doctors } from '../data/doctors'
import { SHOW_TESTIMONIALS } from '../data/clinic'
import { usePageMeta } from '../hooks/usePageMeta'

const featured = doctors.flatMap((d) => d.testimonials).find((t) => t.name === 'Carmen Valdez')

export default function HomePage() {
  usePageMeta(
    'Península OC: ortopedia y traumatología en Mexicali',
    'Clínica de ortopedia en Av. Reforma 1089, Mexicali. Rodilla, hombro, cadera, columna, pie y tobillo. Agenda por WhatsApp o al 686 551 0099.',
  )
  return (
    <>
      <Journey />
      <div className="sheet">
        <section aria-labelledby="equipo">
          <div className="wrap pb-10 lg:pb-16">
            <h2 id="equipo" className="t-display max-w-[9em]" data-lines>Quién te va a atender</h2>
            <p className="t-lead muted mt-5" data-rise>Conoce su formación antes de tu cita.</p>
          </div>
          <Team />
        </section>
        {SHOW_TESTIMONIALS && featured && (
          <section className="panel on-dark mt-[var(--section)]" aria-label="Experiencia de una paciente">
            <ZoneImage zone="columna" className="object-[70%_50%]" data-drift="" />
            <div className="quote-scrim px-[var(--gutter)] pt-[46vw] pb-10 lg:py-[clamp(7rem,13vw,13rem)]">
              <div className="lg:max-w-[46%]" data-rise>
                <Quote item={featured} className="t-quote text-[clamp(1.625rem,1.1rem+1.9vw,2.875rem)]!" />
                <Link to="/testimonios" className="link mt-8 inline-block">Leer más experiencias</Link>
              </div>
            </div>
          </section>
        )}
        <Visit lead="Trae tus estudios previos, si los tienes: radiografías, resonancias o recetas." />
      </div>
    </>
  )
}
