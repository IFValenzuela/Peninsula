// Shared opening for interior pages: a soft tint that dissolves into the page
export default function PageHeader({ kicker, title, lead }) {
    return (
        <section className="page-top">
            <div className="wrap text-center">
                {kicker && <p className="kicker text-teal-dark mb-4">{kicker}</p>}
                <h1 className="t-statement max-w-[24ch] mx-auto">{title}</h1>
                {lead && <p className="t-lead mt-5 text-muted max-w-[52ch] mx-auto">{lead}</p>}
            </div>
        </section>
    )
}
