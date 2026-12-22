// Shared header band for interior pages — light, so navy stays exclusive to the footer.
// surface: 'mist' (default) or 'white' when the next section is already mist.
export default function PageHeader({ kicker, title, lead, surface = 'mist' }) {
    return (
        <section className={`pt-[calc(var(--sp-header)+var(--sp-section)*.75)] pb-[calc(var(--sp-section)*.8)] ${surface === 'white' ? 'bg-white border-b border-line' : 'bg-mist'}`}>
            <div className="wrap text-center">
                {kicker && <p className="kicker text-teal-dark mb-6">{kicker}</p>}
                <h1 className="t-statement max-w-[20ch] mx-auto">{title}</h1>
                {lead && <p className="t-lead mt-6 text-muted max-w-[46ch] mx-auto">{lead}</p>}
            </div>
        </section>
    )
}
