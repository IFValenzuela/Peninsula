import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { whatsapp } from '../data/clinic';
import { PLACEHOLDER_TEAM, doctors } from '../data/doctors';
import './bands.css';

// Portraits are cut out (transparent WebP) so the whole team stands on one continuous backdrop.
// heading={false} on /equipo, where the page title already says it
export default function DoctorProfiles({ heading = true }) {
  const [headerRef, headerStyle] = useReveal();

  return (
    <section className={`team ${heading ? '' : 'team-page'}`} id="nosotros">
      <div ref={headerRef} style={headerStyle} className="section-top">
        <h2 className={heading ? 't-section' : 'sr-only'}>Conoce a nuestros especialistas</h2>
        <p className="t-lead text-ink-soft">
          {heading && 'Quien te recibe en consulta es quien te acompaña hasta que te recuperas.'}
          {PLACEHOLDER_TEAM && <span className="pending">Equipo de muestra: nombres y fotos por confirmar.</span>}
        </p>
      </div>
      <ul className="team-band">
        {doctors.map((doc) => (
          <li key={doc.id}>
            <div className="team-photo">
              <img
                src={doc.image} srcSet={`${doc.image.replace('-1200.', '-640.')} 640w, ${doc.image} 1200w`}
                sizes="(min-width: 48rem) 34vw, 44vw" width="1200" height="1286" alt="" loading="lazy"
              />
            </div>
            <div className="team-text">
              <h3 className="t-card">{doc.name}</h3>
              <p>{doc.specialty}</p>
              <div className="team-links">
                <Link to={`/equipo/${doc.id}`} className="link-line text-ink" aria-label={`Ver perfil de ${doc.name}`}>Ver perfil</Link>
                <a href={whatsapp(`Hola, me gustaría agendar una cita con ${doc.name}.`)} target="_blank" rel="noopener noreferrer" className="link-line text-ink" aria-label={`Agendar con ${doc.name}`}>Agendar</a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
