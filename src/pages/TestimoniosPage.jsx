import PageTop from '../components/PageTop'
import Quote from '../components/Quote'
import Visit from '../components/Visit'
import Link from '../components/TransitionLink'
import { doctorsAZ } from '../data/doctors'
import { usePageMeta } from '../hooks/usePageMeta'

export default function TestimoniosPage() {
  usePageMeta('Experiencias de pacientes | Península OC', 'Pacientes de Península OC cuentan su experiencia.')
  return (
    <>
      <PageTop title="Lo que cuentan los pacientes" lead="Cada caso es distinto y tu recuperación puede ser diferente." zone="rodilla" />
      <div className="wrap grid gap-y-24 pt-[var(--section)] lg:gap-y-36">
        {doctorsAZ.map((d) => (
          <section key={d.id} className="grid gap-x-12 gap-y-8 lg:grid-cols-12" aria-labelledby={d.id}>
            <div className="flex items-center gap-4 lg:col-span-4 lg:self-start lg:sticky lg:top-32">
              <img src={`/img/dr-${d.photo}-570.webp`} alt="" width="570" height="713" loading="lazy" className="size-20 rounded-full object-cover object-[50%_70%]" />
              <div>
                <h2 id={d.id} className="t-h4">Con {d.title === 'Dra.' ? 'la' : 'el'} {d.shortName}</h2>
                <Link to={`/equipo/${d.id}`} className="link">Ver perfil</Link>
              </div>
            </div>
            <div className="grid gap-y-16 lg:col-span-8">
              {d.testimonials.map((t) => <div key={t.name} data-rise><Quote item={t} className="t-quote text-[clamp(1.625rem,1.1rem+1.9vw,2.75rem)]!" /></div>)}
            </div>
          </section>
        ))}
      </div>
      <Visit />
    </>
  )
}
