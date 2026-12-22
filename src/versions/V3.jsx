import { Link } from 'react-router-dom';
import '@fontsource-variable/petrona/wght.css';
import '@fontsource-variable/petrona/wght-italic.css';
import '@fontsource-variable/figtree/wght.css';
import { ADDRESS, MAPS, PHONE, TEL, bring, doctors, stories, wa } from './content';
import { Ext, HeroPhoto, Hours, Jump, Phone, Photo, Portrait, Shell, WhatsApp } from './shared';
import './V3.css';

// Plain-language version of what each doctor lists in doctors.js, and one of their own patients
const chapters = {
  'carlos-mendoza-rivera': { go: ['Te duele la rodilla al caminar o subir escaleras', 'Te rompiste un ligamento o el menisco', 'Te hablaron de una prótesis de rodilla'], says: 'Patricia González' },
  'ana-sofia-herrera': { go: ['Te lesionaste haciendo deporte', 'Un tendón o un músculo no termina de sanar', 'Quieres volver a entrenar después de una cirugía'], says: 'María Elena Cortés' },
  'roberto-guzman-perez': { go: ['Tienes una hernia de disco', 'El dolor de espalda baja por la pierna', 'Quieres una segunda opinión antes de operarte'], says: 'Carmen Valdez' },
};

function Chapter({ doc, i }) {
  const c = chapters[doc.id];
  const p = doc.testimonials.find((t) => t.name === c.says);
  const ella = doc.title === 'Dra.' ? 'ella' : 'él';
  return (
    <article id={doc.id} className={`ch ch-${i + 1}`}>
      <Portrait doc={doc} sizes="(max-width: 64rem) 100vw, 45vw" />
      <div className="ch-main">
        <h2>{doc.name}</h2>
        <p className="ch-spec">{doc.specialty}</p>
        <blockquote className="ch-voice">“{doc.philosophy}”</blockquote>
        <h3>Ven con {ella} si…</h3>
        <ul>{c.go.map((g) => <li key={g}>{g}</li>)}</ul>
        <p className="ch-facts">{doc.credentials.map((x) => x.label.replace(' — ', ', ')).join('. ')}. Habla {doc.languages.join(' e ').toLowerCase().replace(' e francés', ' y francés')}.</p>
        <div className="bs">
          <Ext className="b" href={wa(`Hola, me gustaría agendar una cita con ${doc.title === 'Dra.' ? 'la' : 'el'} ${doc.name}.`)}><WhatsApp />Pedir cita</Ext>
          <Link className="b alt" to={`/equipo/${doc.id}`}>Ver su trayectoria</Link>
        </div>
      </div>
      <figure className="ch-patient">
        <blockquote>“{p.text}”</blockquote>
        <figcaption><strong>{p.name}, {p.age} años</strong><br />Paciente {doc.title === 'Dra.' ? 'de la' : 'del'} {doc.short}</figcaption>
      </figure>
    </article>
  );
}

export default function V3() {
  const hip = stories[0];
  return (
    <Shell id="v3" dark>
      <section className="meet">
        <div className="meet-photo"><HeroPhoto sizes="100vw" /></div>
        <div className="meet-copy">
          <h1>Recupera lo que más importa.</h1>
          <div>
            <p>En Península OC te atiende una persona con nombre, que te escucha y se queda contigo de la primera consulta a tu recuperación.</p>
            <div className="bs">
              <a className="b" href={TEL}><Phone />{PHONE}</a>
              <Jump className="b alt" to={doctors[0].id}>Conoce a tus doctores</Jump>
            </div>
          </div>
        </div>
        <nav className="faces" aria-label="Ir con un doctor">
          {doctors.map((d) => (
            <Jump key={d.id} to={d.id}>
              <Photo name={d.photo} sizes="7rem" eager />
              <span><strong>{d.short}</strong>{d.specialty}</span>
            </Jump>
          ))}
        </nav>
      </section>

      {doctors.map((d, i) => <Chapter key={d.id} doc={d} i={i} />)}

      <section className="unsure" aria-labelledby="unsure-h">
        <Photo name="hold" alt="Dos personas tomándose de las manos sobre una mesa" sizes="(max-width: 64rem) 100vw, 42vw" />
        <div>
          <h2 id="unsure-h">¿No sabes con quién ir?</h2>
          <p>No tienes que saberlo tú. Cuéntanos qué te duele y te decimos quién te conviene. También si es la cadera, el pie, el tobillo o si buscas terapia física.</p>
          <div className="bs"><Ext className="b" href={wa('Hola, no sé con qué especialista ir. ¿Me pueden orientar?')}><WhatsApp />Pedir orientación</Ext></div>
          <figure>
            <blockquote>“{hip.quote}”</blockquote>
            <figcaption><strong>{hip.name}, {hip.age} años</strong><br />{hip.what}</figcaption>
          </figure>
        </div>
      </section>

      <section className="visit" aria-labelledby="visit-h">
        <div className="visit-top">
          <h2 id="visit-h">Te esperamos</h2>
          <a className="visit-tel" href={TEL}>{PHONE}</a>
          <div className="bs"><Ext className="b" href={wa()}><WhatsApp />Escribir por WhatsApp</Ext><Ext className="b alt" href={MAPS}>Cómo llegar</Ext></div>
        </div>
        <div><h3>Dónde</h3><p>{ADDRESS}</p></div>
        <div><h3>Cuándo</h3><Hours /></div>
        <div><h3>Qué traer</h3><ul>{bring.map((b) => <li key={b}>{b}</li>)}</ul></div>
      </section>
    </Shell>
  );
}
