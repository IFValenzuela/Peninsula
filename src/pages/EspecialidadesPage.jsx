import TriageWidget from '../components/TriageWidget'
import PageHeader from '../components/PageHeader'

const technology = [
    'Artroscopía de alta definición',
    'Cirugía asistida por navegación',
    'Resonancia magnética 3T',
    'Terapia con células madre y PRP',
]

// Both figures appear elsewhere on the site and trace to doctors.js
const figures = [
    { value: '3,500+', label: 'Cirugías realizadas por nuestro equipo' },
    { value: '15+', label: 'Años de experiencia' },
]

export default function EspecialidadesPage() {
    return (
        <>
            <PageHeader
                kicker="Nuestras especialidades"
                title="Atención especializada para cada zona"
                lead="Contamos con subespecialistas en cada área de la ortopedia para brindarte el diagnóstico y tratamiento más preciso."
            />

            <TriageWidget heading={false} />

            {/* Additional info */}
            <section className="sec bg-mist">
                <div className="wrap grid lg:grid-cols-2 gap-x-[calc(var(--sp-col-gap)*2)] gap-y-10 items-center">
                    <div className="mid">
                        <h2 className="t-section">Tecnología de vanguardia</h2>
                        <p className="t-lead text-muted mt-5">
                            Utilizamos equipos de última generación para diagnósticos precisos y tratamientos mínimamente invasivos. Nuestro compromiso es ofrecerte la mejor atención con la tecnología más avanzada.
                        </p>
                        <dl className="grid grid-cols-2 gap-x-8 mt-9">
                            {figures.map((f) => (
                                <div key={f.label}>
                                    <dt className="sr-only">{f.label}</dt>
                                    <dd className="t-num !text-[calc(var(--fs-num)*.72)] text-ink">{f.value}</dd>
                                    <dd className="t-small text-muted mt-2">{f.label}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <ul className="border-t border-ink/15">
                        {technology.map((item) => (
                            <li key={item} className="t-lead py-[var(--sp-row-pad)] border-b border-ink/15 text-ink">{item}</li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    )
}
