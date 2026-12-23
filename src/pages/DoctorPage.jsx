import { useParams, Link, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { PLACEHOLDER_TEAM, getDoctorBySlug } from '../data/doctors';
import { PLACEHOLDER_STORIES } from '../data/stories';
import { useReveal, revealStyle } from '../hooks/useReveal';
import { PHONE, TEL, whatsapp } from '../data/clinic';
import ActionButton from '../components/ActionButton';

/* ── small icon helpers ── */
/* ── page ── */
export default function DoctorPage() {
  const { slug } = useParams();
  const doctor = getDoctorBySlug(slug);

  const [visible, setVisible] = useState(false);
  const [bioRef, bioStyle]   = useReveal();
  const [formRef, formStyle] = useReveal();
  const [certRef, certStyle] = useReveal();
  const [specRef, specStyle] = useReveal();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  if (!doctor) return <Navigate to="/equipo" replace />;

  /* fade helper for hero elements */
  const fi = (delay) => revealStyle(visible, delay);

  /* credential summary line */
  const credLine = doctor.credentials.map(c => c.label).join('  ·  ');

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════
          HERO  —  2-column split: content left / photo right
          On mobile: content stacks above a photo band
      ══════════════════════════════════════════════════════════════ */}
      <section className="profile-top" aria-label={`Perfil de ${doctor.name}`}>

        {/* Grid container — md+ is 2 equal columns */}
        <div
          className="profile-grid md:grid"
          style={{
            gridTemplateColumns: '1fr 1fr',
          }}
        >
          {/* ── LEFT: text content ── */}
          <div className="flex flex-col justify-center max-md:text-center max-md:text-balance" style={{
            padding: 'calc(var(--sp-header) + 2rem) var(--sp-col-gap) 2.5rem var(--edge)',
          }}>

            {/* Back breadcrumb */}
            <div style={{ marginBottom: '1.75rem', ...fi(80) }}>
              <Link to="/equipo" className="link-line t-small text-muted">
                Volver al equipo
              </Link>
            </div>

            {/* Name — no eyebrow above, specialty follows below */}
            <h1 className="profile-name" style={{
              lineHeight: 1.1,
              margin: 0,
              ...fi(180),
            }}>
              {doctor.name}
            </h1>

            {/* Specialty — descriptor below the name, not an eyebrow above */}
            <p className="kicker text-teal-dark" style={{ margin: '1.25rem 0 0', ...fi(300) }}>
              {doctor.specialty}
            </p>

            {/* Credential summary — single readable line */}
            <p className="text-muted max-md:mx-auto" style={{ marginTop: '.75rem', maxWidth: '46ch', ...fi(380) }}>
              {credLine}
            </p>

            {/* CTAs */}
            <div className="grid gap-3 sm:w-fit max-md:mx-auto max-sm:w-full" style={{ marginTop: '2.25rem', ...fi(540) }}>
              <ActionButton icon="call" label="Agendar consulta" detail={`Llama al ${PHONE}`} href={TEL} />
              <ActionButton look="light" icon="chat" label="Escribir por WhatsApp" detail="Te lleva al chat" href={whatsapp()} />
            </div>

            {/* Schedule */}
            <p className="t-small text-muted tabular-nums" style={{ margin: '1.25rem 0 0', ...fi(640) }}>
              {doctor.schedule.split(' · ').map((part) => <span key={part} className="inline-block max-md:mx-2.5 md:mr-5">{part}</span>)}
            </p>
          </div>

          {/* ── RIGHT: photo — desktop only ── */}
          <div
            className="hidden md:block"
            style={{ position: 'relative' }}
          >
            <img
              src={doctor.image}
              alt={doctor.name}
              style={{
                position: 'absolute', inset: 'var(--sp-header) 0 0',
                width: '100%', height: 'calc(100% - var(--sp-header))',
                objectFit: 'contain', objectPosition: '30% 100%',
              }}
            />
            {PLACEHOLDER_TEAM && <span className="sample profile-sample">Perfil de muestra</span>}
          </div>
        </div>

        {/* Mobile-only photo band — appears below the text content */}
        <div
          className="block md:hidden"
          style={{ height: '21rem', position: 'relative' }}
        >
          <img
            src={doctor.image}
            alt={doctor.name}
            style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: '50% 100%' }}
          />
          {PLACEHOLDER_TEAM && <span className="sample profile-sample">Perfil de muestra</span>}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PHILOSOPHY / BIO
      ══════════════════════════════════════════════════════════════ */}
      <section className="sec">
        <div ref={bioRef} style={bioStyle} className="wrap grid md:grid-cols-2 gap-x-[calc(var(--sp-col-gap)*2)] gap-y-8 items-center">
          <blockquote className="t-quote text-ink text-balance mid">“{doctor.philosophy}”</blockquote>
          <div className="space-y-5">
            <p>{doctor.bio[0]}</p>
            <p><b className="text-ink">Idiomas:</b> {doctor.languages.join(' e ').replace('Inglés', 'inglés')}</p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FORMATION + CERTIFICATIONS  (2-col on desktop)
      ══════════════════════════════════════════════════════════════ */}
      <section className="sec bg-mist">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-x-[calc(var(--sp-col-gap)*2)]">

            {/* Education timeline */}
            <div ref={formRef} style={formStyle}>
              <h2 className="t-section mid" style={{ margin: '0 0 var(--sp-head-gap)' }}>
                Formación académica
              </h2>
              <div style={{ marginLeft: 4 }}>
                {doctor.education.map((item, i) => (
                  <div key={i} style={{
                    borderLeft: '1px solid #D3D8DE',
                    paddingLeft: '1.5rem',
                    paddingBottom: i < doctor.education.length - 1 ? '2rem' : 0,
                    position: 'relative',
                  }}>
                    {/* Timeline dot */}
                    <div style={{
                      position: 'absolute', left: -4, top: '.6em',
                      width: 7, height: 7,
                      borderRadius: '50%', background: 'var(--color-primary)',
                    }} />
                    <div className="t-small tabular-nums text-teal-dark" style={{ marginBottom: 4 }}>
                      {item.year}
                    </div>
                    <div className="text-ink" style={{ fontWeight: 600, lineHeight: 1.4, marginBottom: 2 }}>
                      {item.degree}
                    </div>
                    <div className="t-small text-muted">
                      {item.institution}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div ref={certRef} style={certStyle}>
              <h2 className="t-section mid" style={{ margin: '0 0 var(--sp-head-gap)' }}>
                Certificaciones
              </h2>
              <ul style={{ borderTop: '1px solid #D3D8DE' }}>
                {doctor.certifications.map((cert, i) => (
                  <li key={i} className="text-ink" style={{ padding: 'var(--sp-line-pad) 0', borderBottom: '1px solid #D3D8DE', lineHeight: 1.5 }}>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SPECIALIZATIONS
      ══════════════════════════════════════════════════════════════ */}
      <section className="sec">
        <div ref={specRef} style={specStyle} className="wrap">
          <div className="text-center head-gap">
            <h2 className="t-section">Especialidades clínicas</h2>
          </div>
          <ul className="grid sm:grid-cols-2 gap-x-[calc(var(--sp-col-gap)*2)]">
            {doctor.specializations.map((spec) => (
              <li key={spec} className="line-pad border-b border-line text-ink">{spec}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PATIENT TESTIMONIALS
      ══════════════════════════════════════════════════════════════ */}
      <section className="sec bg-mist">
        <div className="wrap">
          <div className="text-center head-gap">
            <h2 className="t-section">Experiencias de pacientes</h2>
            {PLACEHOLDER_STORIES && <p className="pending">Testimonios de muestra</p>}
          </div>

          <div className="rows-2 grid grid-cols-1 md:grid-cols-2 gap-x-[calc(var(--sp-col-gap)*2)] gap-y-12">
            {doctor.testimonials.map((t, i) => (
              <figure key={i} className="text-center" style={{ margin: 0 }}>
                <blockquote className="t-quote" style={{
                  fontSize: 'var(--fs-h2)',
                  color: '#0A1628',
                  lineHeight: 1.2, margin: '0 0 1.25rem',
                }}>
                  “{t.line}”
                </blockquote>
                <figcaption>
                  <p className="text-teal-dark" style={{ margin: '0 0 2px' }}>{t.outcome.split(' — ')[0]}</p>
                  <p className="t-small text-muted" style={{ margin: 0 }}>{t.name}, {t.age} años</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
