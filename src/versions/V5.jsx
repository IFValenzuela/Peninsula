import { Link } from 'react-router-dom';
import '@fontsource-variable/overpass/wght.css';
import { ADDRESS, MAPS, PHONE, TEL, areas, bring, doctorById, doctors, stories, visit, wa } from './content';
import { Ext, HeroPhoto, Hours, Phone, Photo, Portrait, Shell, WhatsApp } from './shared';
import './V5.css';

/** The triangle from the clinic's door and logo: the only pointer on the page */
const Tri = () => <svg className="tri" viewBox="0 0 20 24" aria-hidden="true"><path d="M0 0 20 12 0 24Z" fill="currentColor" /></svg>;

/** Schematic of the corner, drawn like a street sign. Not to scale. */
const Corner = () => (
  <svg className="corner" viewBox="0 0 640 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Esquema: la clínica está en la esquina de avenida Reforma y calle C">
    <rect width="640" height="520" fill="#cfe4f4" />
    <g fill="#fff"><rect y="300" width="640" height="96" /><rect x="372" width="84" height="520" /></g>
    <g stroke="#9fc4e0" strokeWidth="4" strokeDasharray="22 18"><path d="M304 348H360M468 348H640M414 0V288M414 408V520" /></g>
    <rect x="196" y="122" width="152" height="152" fill="#025798" />
    <path d="M238 156 306 198 238 240Z" fill="#fff" />
    <g fontFamily="Overpass Variable, sans-serif" fontWeight="800" fontSize="30" textAnchor="middle">
      <rect x="64" y="320" width="220" height="56" rx="6" fill="#03294a" /><text x="174" y="359" fill="#fff">Av. Reforma</text>
      <rect x="342" y="24" width="144" height="56" rx="6" fill="#03294a" /><text x="414" y="63" fill="#fff">Calle C</text>
      <text x="262" y="106" fill="#03294a">Península OC</text>
    </g>
  </svg>
);

export default function V5() {
  const [main, ...rest] = stories;
  return (
    <Shell id="v5" dark>
      <section className="sign">
        <div className="sign-photo"><HeroPhoto sizes="max(100vw, 205vh)" /></div>
        <div className="sign-panel">
          <h1>Recupera lo&nbsp;que más importa.</h1>
          <p>Ortopedia y medicina deportiva en Mexicali, de la primera consulta a tu recuperación.</p>
          <div className="bs">
            <a className="b inv" href={TEL}><Phone />{PHONE}</a>
            <Ext className="b alt" href={wa()}><WhatsApp />WhatsApp</Ext>
          </div>
        </div>
      </section>

      <section className="dir" aria-labelledby="dir-h">
        <h2 id="dir-h">¿A dónde te llevamos?</h2>
        <ul>
          {areas.map((a) => (
            <li key={a.id}>
              <Ext href={wa(`Hola, me duele ${a.la} y me gustaría agendar una consulta.`)} aria-label={`${a.name}: pedir cita por WhatsApp`}>
                <strong>{a.name}</strong>
                <span>{a.treats}</span>
                <span className="dir-doc">{a.doctor ? doctorById(a.doctor).name : 'Te decimos con quién ir'}</span>
                <em>Pedir cita por WhatsApp<Tri /></em>
              </Ext>
            </li>
          ))}
        </ul>
      </section>

      <section className="fields" aria-label="Por qué Península OC">
        <Photo name="knee" alt="Especialista revisando la rodilla de un paciente" sizes="(max-width: 64rem) 100vw, 58vw" />
        <div className="f-sky">
          <h2>Un especialista para cada articulación.</h2>
          <p>Certificados por su consejo, con formación en Hospital for Special Surgery y Mayo Clinic. Te atienden en español e inglés.</p>
          <Link className="a" to="/especialidades">Ver especialidades</Link>
        </div>
      </section>

      <section className="plates" aria-labelledby="plates-h">
        <h2 id="plates-h">Quién te atiende</h2>
        <ul>
          {doctors.map((d) => (
            <li key={d.id}>
              <Portrait doc={d} sizes="(max-width: 64rem) 100vw, 31vw" />
              <Link to={`/equipo/${d.id}`}>
                <h3>{d.name}</h3>
                <p>{d.specialty}</p>
                <p className="plates-time">{d.schedule.split('·').map((s) => <span key={s}>{s.trim()}</span>)}</p>
                <em>Ver perfil<Tri /></em>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="flow" aria-labelledby="flow-h">
        <h2 id="flow-h">Tu primera visita</h2>
        <ol>{visit.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        <p className="flow-bring"><strong>Trae contigo:</strong> {bring.map((b) => b[0].toLowerCase() + b.slice(1)).join('; ')}.</p>
      </section>

      <section className="voice" aria-labelledby="voice-h">
        <h2 id="voice-h" className="sr-only">Pacientes</h2>
        <div className="voice-main">
          <figure>
            <blockquote>“{main.quote}”</blockquote>
            <figcaption><strong>{main.name}, {main.age} años.</strong> {main.what}.</figcaption>
          </figure>
          <Photo name="path" alt="Pareja mayor caminando por un sendero" sizes="(max-width: 64rem) 100vw, 40vw" />
        </div>
        <ul>{rest.map((s) => <li key={s.name}><blockquote>“{s.quote}”</blockquote><p><strong>{s.name}, {s.age} años.</strong> {s.what}.</p></li>)}</ul>
      </section>

      <section className="find" aria-labelledby="find-h">
        <Corner />
        <div>
          <h2 id="find-h">Estamos en la esquina.</h2>
          <p className="find-ad">{ADDRESS}</p>
          <Hours />
          <div className="bs">
            <Ext className="b" href={MAPS}>Abrir en Google Maps</Ext>
            <a className="b alt" href={TEL}><Phone />{PHONE}</a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
