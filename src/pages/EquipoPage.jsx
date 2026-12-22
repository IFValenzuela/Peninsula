import DoctorProfiles from '../components/DoctorProfiles'
import PageHeader from '../components/PageHeader'

const values = [
    { title: 'Excelencia', desc: 'Nos mantenemos a la vanguardia con formación y certificación continua.' },
    { title: 'Empatía', desc: 'Cada paciente recibe atención cálida, humana y personalizada.' },
    { title: 'Integridad', desc: 'Transparencia total en diagnósticos, tratamientos y costos.' },
]

export default function EquipoPage() {
    return (
        <>
            <PageHeader
                kicker="Nuestro equipo"
                title="Especialistas de clase mundial"
                lead="Nuestros especialistas combinan formación internacional con un compromiso personal por tu bienestar y recuperación."
            />

            <DoctorProfiles heading={false} />

            {/* Values section */}
            <section className="sec bg-mist">
                <div className="wrap">
                    <h2 className="t-section head-gap text-center">Nuestros valores</h2>
                    <div className="grid md:grid-cols-3 gap-x-[var(--sp-col-gap)] gap-y-10">
                        {values.map((v) => (
                            <div key={v.title} className="text-center">
                                <h3 className="t-card">{v.title}</h3>
                                <p className="t-small text-muted mt-2 max-w-[34ch] mx-auto">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
