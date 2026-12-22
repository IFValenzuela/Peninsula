import PageHeader from '../components/PageHeader'
import ActionButton from '../components/ActionButton'
import { hours, whatsapp } from '../data/clinic'

const contactRows = [
    { label: 'Teléfono', value: '686 551 0099', href: 'tel:6865510099' },
    { label: 'Correo', value: 'recepcion.peninsulaoc@gmail.com', href: 'mailto:recepcion.peninsulaoc@gmail.com' },
    { label: 'Dirección', value: 'Av. Reforma #1089 Esq. Calle C, Mexicali, B.C.', href: 'https://maps.google.com/?q=Av+Reforma+1089+Mexicali+Mexico' },
]

function Field({ id, label, children }) {
    return (
        <div>
            <label className="block t-small text-ink-soft mb-2" htmlFor={id}>{label}</label>
            {children}
        </div>
    )
}

export default function ContactoPage() {
    return (
        <>
            <PageHeader
                kicker="Contacto"
                title="Agenda tu cita"
                lead="Elige cómo prefieres contactarnos."
            />

            <section className="sec">
                <div className="wrap">
                    <div className="grid lg:grid-cols-2 gap-14 lg:gap-[calc(var(--sp-col-gap)*2)]">
                        {/* Contact Form */}
                        <div className="min-w-0">
                            <h2 className="t-section mb-8 mid">Envíanos un mensaje</h2>
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <Field id="nombre" label="Nombre completo">
                                        <input id="nombre" type="text" placeholder="Tu nombre" className="field" />
                                    </Field>
                                    <Field id="telefono" label="Teléfono">
                                        <input id="telefono" type="tel" placeholder="686 000 0000" className="field" />
                                    </Field>
                                </div>
                                <Field id="email" label="Correo electrónico">
                                    <input id="email" type="email" placeholder="tu@email.com" className="field" />
                                </Field>
                                <Field id="especialidad" label="Especialidad de interés">
                                    <select id="especialidad" className="field">
                                        <option>Selecciona una especialidad</option>
                                        <option>Rodilla</option>
                                        <option>Hombro</option>
                                        <option>Cadera</option>
                                        <option>Columna</option>
                                        <option>Pie y tobillo</option>
                                        <option>Medicina deportiva</option>
                                    </select>
                                </Field>
                                <Field id="mensaje" label="Mensaje">
                                    <textarea id="mensaje" rows={5} placeholder="Describe brevemente tu situación..." className="field" />
                                </Field>
                                <ActionButton type="submit" icon="send" label="Enviar solicitud" className="w-full" />
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-10 min-w-0">
                            {/* WhatsApp */}
                            <div className="mid">
                                <h2 className="t-section">¿Atención inmediata?</h2>
                                <p className="text-muted mt-2">Te ayudamos a agendar tu consulta.</p>
                                <ActionButton icon="date" label="Agendar consulta" detail="Por WhatsApp" href={whatsapp()} className="mt-6 max-sm:w-full" />
                            </div>

                            {/* Contact rows */}
                            <div>
                                <h3 className="kicker text-muted mb-4 mid">Información de contacto</h3>
                                <ul className="border-t border-line">
                                    {contactRows.map((row) => (
                                        <li key={row.label} className="line-pad border-b border-line flex flex-col sm:flex-row sm:justify-between gap-1">
                                            <span className="text-muted">{row.label}</span>
                                            <a href={row.href} className="link-under text-ink tabular-nums [overflow-wrap:anywhere] sm:text-right">{row.value}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Hours */}
                            <div>
                                <h3 className="kicker text-muted mb-4 mid">Horario de atención</h3>
                                <ul className="border-t border-line">
                                    {hours.map(([day, time]) => (
                                        <li key={day} className="line-pad border-b border-line flex justify-between gap-4">
                                            <span className="text-muted">{day}</span>
                                            <span className="text-ink tabular-nums">{time}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-6 mid"><b className="text-ink">En tu primera visita</b> trae tus radiografías o resonancias, si ya tienes, y la lista de tus medicamentos.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
