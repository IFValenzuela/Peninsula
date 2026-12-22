import { Link } from 'react-router-dom';
import { ADDRESS, MAPS, PHONE, TEL, areas, bring, doctorById, doctors, stories, visit, wa } from './content';
import { Ext, HeroPhoto, Hours, Phone, Photo, Portrait, Shell, WhatsApp } from './shared';
import { useTabs } from './kit';
import './V1.css';

/** The front desk: say what hurts, see who treats it, write to them */
function Desk() {
  const [i, tab] = useTabs(areas.length);
  const a = areas[i];
  const doc = a.doctor && doctorById(a.doctor);
  return (
    <section id="duele" className="desk" aria-labelledby="desk-h">
      <div className="desk-top">
        <h2 id="desk-h">¿Qué te duele?</h2>
        <p>Elige una zona y te decimos quién te atiende.</p>
      </div>
      <div className="desk-tabs" role="tablist" aria-labelledby="desk-h">
        {areas.map((x, k) => <button key={x.id} {...tab(k, 'desk')}>{x.name}</button>)}
      </div>
      <div className="desk-panel" role="tabpanel" id="desk-panel" aria-labelledby={`desk-tab-${i}`} key={a.id}>
        <Photo name={a.photo} alt={a.alt} sizes="(max-width: 48rem) 100vw, 40vw" eager />
        <div className="desk-info">
          <h3>{a.name}</h3>
          <p>{a.treats}.</p>
          <h4>Ven a que te revisemos si:</h4>
          <ul>{a.signs.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
        <div className="desk-who">
          {doc ? (
            <>
              <Portrait doc={doc} sizes="9rem" className="sm" />
              <p><strong>{doc.name}</strong><br />{doc.specialty}</p>
              <Link className="a" to={`/equipo/${doc.id}`}>Ver su perfil</Link>
            </>
          ) : (
            <p className="desk-route"><strong>Te orientamos nosotros.</strong><br />Cuéntanos tu caso y te decimos con qué especialista del equipo te conviene ir.</p>
          )}
          <Ext className="b" href={wa(`Hola, me duele ${a.la} y me gustaría agendar una consulta.`)}><WhatsApp />Pedir cita</Ext>
        </div>
      </div>
    </section>
  );
}

export default function V1() {
  const [lead, ...others] = stories;
  return (
    <Shell id="v1" over dark>
      <section className="hero">
        <HeroPhoto sizes="max(100vw, 205vh)" />
        <div className="hero-copy w">
          <h1>Recupera lo&nbsp;que <span>más&nbsp;importa.</span></h1>
          <p>Ortopedia y medicina deportiva en Mexicali, de la primera consulta a tu recuperación.</p>
          <div className="bs">
            <a className="b inv" href={TEL}><Phone />{PHONE}</a>
          </div>
        </div>
      </section>

      <div className="w"><Desk /></div>

      <section className="care">
        <div className="care-pics">
          <Photo name="consult" alt="Doctora conversando con una paciente en consulta" sizes="(max-width: 60rem) 100vw, 58vw" />
          <Photo name="brace" className="care-over" alt="Manos de un médico ajustando una férula" sizes="(max-width: 60rem) 60vw, 26vw" />
        </div>
        <div className="care-copy">
          <h2>Estándares internacionales, aquí en Mexicali.</h2>
          <p>Especialistas certificados por su consejo, con formación en Hospital for Special Surgery y Mayo Clinic. Cirugía mínimamente invasiva y atención completa en español e inglés.</p>
          <Link className="a" to="/especialidades">Conoce las especialidades</Link>
        </div>
      </section>

      <section className="team" aria-labelledby="team-h">
        <div className="w">
          <h2 id="team-h">Ellos te van a atender</h2>
          <ul>
            {doctors.map((d) => (
              <li key={d.id}>
                <Portrait doc={d} sizes="(max-width: 48rem) 100vw, 30vw" />
                <div className="plate">
                  <h3>{d.name}</h3>
                  <p>{d.specialty}</p>
                  <p className="plate-more">{d.credentials[0].label.replace(' — ', ', ')}</p>
                  <Link className="a" to={`/equipo/${d.id}`} aria-label={`Ver perfil de ${d.name}`}>Ver perfil</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="first w" aria-labelledby="first-h">
        <div>
          <h2 id="first-h">Tu primera visita, sin sorpresas</h2>
          <ol>
            {visit.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
        <aside className="bring">
          <h3>Qué traer contigo</h3>
          <ul>{bring.map((b) => <li key={b}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>{b}</li>)}</ul>
          <p>¿No tienes estudios? No importa, ven igual.</p>
        </aside>
      </section>

      <section className="said" aria-labelledby="said-h">
        <Photo name="couple" alt="Pareja mayor sentada en una banca frente al mar" />
        <div className="w">
          <figure className="said-lead">
            <h2 id="said-h" className="sr-only">Lo que cuentan nuestros pacientes</h2>
            <blockquote>“{lead.quote}”</blockquote>
            <figcaption><strong>{lead.name}, {lead.age} años</strong><br />{lead.what}</figcaption>
          </figure>
        </div>
      </section>
      <ul className="said-more w">
        {others.map((s) => (
          <li key={s.name}><blockquote>“{s.quote}”</blockquote><p><strong>{s.name}, {s.age} años</strong><br />{s.what}</p></li>
        ))}
      </ul>

      <section className="come" aria-labelledby="come-h">
        <div className="w">
          <div>
            <h2 id="come-h">Aquí estamos para ti</h2>
            <p>Llámanos, escríbenos o ven a vernos.</p>
            <a className="come-tel" href={TEL}>{PHONE}</a>
            <div className="bs">
              <Ext className="b" href={wa()}><WhatsApp />Escribir por WhatsApp</Ext>
              <Ext className="b alt" href={MAPS}>Cómo llegar</Ext>
            </div>
          </div>
          <div className="come-card"><p><strong>{ADDRESS}</strong></p><Hours /></div>
        </div>
      </section>
    </Shell>
  );
}
