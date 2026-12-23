import TriageWidget from '../components/TriageWidget'
import PageHeader from '../components/PageHeader'

const technology = [
    'Artroscopía de alta definición',
    'Cirugía asistida por navegación',
    'Resonancia magnética 3T',
    'Terapia con células madre y PRP',
]

export default function EspecialidadesPage() {
    return (
        <>
            <PageHeader
                title="Atención especializada para cada zona"
                lead="Elige dónde te duele y te decimos con quién ir."
            />

            <TriageWidget heading={false} />

            {/* Additional info */}
            <section className="sec bg-mist">
                <div className="wrap grid md:grid-cols-2 gap-x-[calc(var(--sp-col-gap)*2)] gap-y-10 items-center">
                    <div className="mid">
                        <h2 className="t-section">Tecnología de vanguardia</h2>
                        <p className="t-lead text-muted mt-5">
                            Diagnósticos precisos y tratamientos mínimamente invasivos.
                        </p>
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
