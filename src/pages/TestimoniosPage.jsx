import Testimonials from '../components/Testimonials'
import PageHeader from '../components/PageHeader'

export default function TestimoniosPage() {
    return (
        <>
            <PageHeader
                surface="white"
                title="Historias de regreso"
                lead="Cada paciente tiene una historia de superación. Estas son algunas de las que nos inspiran cada día."
            />

            <Testimonials />

            {/* Trust stats */}
            <section className="sec bg-white">
                <div className="wrap">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[var(--sp-col-gap)] gap-y-10">
                        {[
                            { value: '98%', label: 'Satisfacción del paciente' },
                            { value: '3,500+', label: 'Cirugías realizadas' },
                            { value: '15+', label: 'Años de experiencia' },
                            { value: '100%', label: 'Especialistas certificados' },
                        ].map((s) => (
                            <div key={s.label} className="border-t border-ink/15 pt-6">
                                <div className="t-num !text-[calc(var(--fs-num)*.72)] text-ink">{s.value}</div>
                                <div className="t-small text-muted mt-3">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
