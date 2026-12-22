import PageTop from '../components/PageTop'
import Team from '../components/Team'
import Visit from '../components/Visit'
import { usePageMeta } from '../hooks/usePageMeta'

export default function EquipoPage() {
  usePageMeta(
    'Médicos ortopedistas en Mexicali | Península OC',
    'Conoce a los médicos de Península OC, su formación y lo que atienden. Agenda tu cita por WhatsApp.',
  )
  return (
    <>
      <PageTop title="Nuestro equipo" lead="La formación de cada médico y en qué te puede ayudar." zone="hombro" />
      <div className="pt-[var(--inset)]"><Team heading="h2" /></div>
      <Visit />
    </>
  )
}
