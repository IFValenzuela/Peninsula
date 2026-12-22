import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import { ADDRESS, MAPS, PHONE, TEL, areas, bring, doctorById, doctors, stories, visit, wa } from './content';
import { Ext, HeroPhoto, Hours, Jump, Phone, Photo, Portrait, Shell, WhatsApp } from './shared';
import { asset } from './kit';
import './V2.css';

// Aspect ratio of each film and its labels: [text, x %, y %, side the text sits on, line length]
const films = {
  rodilla: { ar: 1100 / 1843, marks: [['Fémur', 62, 17, 'r'], ['Rótula', 14, 36, 'l'], ['Menisco', 52, 47.5, 'r'], ['Tibia', 57, 74, 'l']] },
  hombro: { ar: 978 / 1260, marks: [['Clavícula y acromion', 66, 12, 'l'], ['Articulación', 80, 34, 'r', '3.5rem'], ['Húmero', 50, 74, 'l']] },
  cadera: { ar: 1100 / 924, marks: [['Cabeza del fémur', 44, 19, 'l'], ['Pelvis', 82, 62, 'r'], ['Fémur', 17, 82, 'l']] },
  columna: { ar: 900 / 2051, marks: [['Vértebra', 34, 31.500, 'l'], ['Disco', 34, 53, 'l'], ['Sacro', 62, 86, 'r']] },
  pie: { ar: 1014 / 2365, marks: [['Dedos', 25, 13, 'l'], ['Metatarsos', 45, 42, 'r', '10rem'], ['Tobillo', 52, 90, 'r', '8rem']] },
};

function Film({ area }) {
  const f = films[area.id];
  return (
    <div className={`film film-${area.id}`} style={{ '--ar': f.ar }}>
      <img src={asset(`v/rx-${area.rx}.webp`)} alt={`Radiografía de ${area.name.toLowerCase()}`} loading="lazy" />
      {f.marks.map(([t, x, y, side, lead]) => <span key={t} className={`mark ${side}`} style={{ left: `${x}%`, top: `${y}%`, '--long': lead }}>{t}</span>)}
    </div>
  );
}

/** One light box that stays put while the zones scroll past; each film wipes over the last */
function LightBox() {
  const [[now, prev], setNow] = useState([0, 0]);
  const list = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const k = Number(e.target.dataset.k);
      setNow(([n, p]) => (n === k ? [n, p] : [k, n]));
    }), { rootMargin: '-48% 0px -48% 0px' });
    list.current.querySelectorAll('article').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="box" aria-label="Zonas que atendemos">
      <div className="box-view" aria-hidden="true">
        {areas.map((a, k) => <div key={a.id} className={`layer ${k === now ? 'on' : k === prev ? 'was' : ''}`}><Film area={a} /></div>)}
      </div>
      <div className="box-list" ref={list}>
        {areas.map((a, k) => {
          const doc = a.doctor && doctorById(a.doctor);
          return (
            <article key={a.id} id={`z-${a.id}`} data-k={k}>
              <div className="box-inline"><Film area={a} /></div>
              <h2>{a.name}</h2>
              <p className="lead">{a.treats}.</p>
              <ul>{a.signs.map((s) => <li key={s}>{s}</li>)}</ul>
              <p className="who">
                {doc
                  ? <>Te atiende <Link className="a" to={`/equipo/${doc.id}`}>{doc.name}</Link>, {doc.specialty.toLowerCase()}.</>
                  : 'Cuéntanos tu caso y te decimos con qué especialista del equipo te conviene ir.'}
              </p>
              <Ext className="b" href={wa(`Hola, me duele ${a.la} y me gustaría agendar una consulta.`)}><WhatsApp />Consultar por {a.name.toLowerCase()}</Ext>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function V2() {
  const swim = stories[1];
  return (
    <Shell id="v2" dark={false}>
      <section className="open">
        <div className="open-copy">
          <h1>Recupera lo que más importa.</h1>
          <p>Ortopedia y medicina deportiva en Mexicali, de la primera consulta a tu recuperación.</p>
          <div className="bs">
            <Ext className="b" href={wa()}><WhatsApp />Agendar consulta</Ext>
            <a className="b alt" href={TEL}><Phone />{PHONE}</a>
          </div>
        </div>
        <div className="open-photo"><HeroPhoto shape="tall" sizes="(max-width: 64rem) 100vw, 45vw" /></div>
        <nav className="strip" aria-label="Elige la zona que te duele">
          {areas.map((a) => (
            <Jump key={a.id} to={`z-${a.id}`}>
              <img src={asset(`v/rx-${a.rx}.webp`)} alt="" /><span>{a.name}</span>
            </Jump>
          ))}
        </nav>
      </section>

      <LightBox />

      <section className="night" aria-labelledby="night-h">
        <img className="night-rx" src={asset('v/rx-knee-front.webp')} alt="" loading="lazy" />
        <div className="w">
          <div className="night-top">
            <h2 id="night-h">Detrás de cada imagen, alguien que sabe leerla.</h2>
            <p>Especialistas certificados por su consejo, con formación en Hospital for Special Surgery y Mayo Clinic. Te atienden en español e inglés.</p>
          </div>
          <ul>
            {doctors.map((d) => (
              <li key={d.id}>
                <Portrait doc={d} sizes="(max-width: 48rem) 40vw, 16rem" className="sm" />
                <div><h3>{d.name}</h3><p>{d.specialty}</p></div>
                <p className="cred">{d.credentials.map((c) => <span key={c.label}>{c.label.replace(' — ', ', ')}</span>)}</p>
                <Link className="a" to={`/equipo/${d.id}`} aria-label={`Ver perfil de ${d.name}`}>Ver perfil</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="swim" aria-label="Una paciente cuenta su recuperación">
        <Photo name="swim" alt="Nadador en una alberca" sizes="(max-width: 64rem) 100vw, 55vw" />
        <figure>
          <blockquote>“{swim.quote}”</blockquote>
          <figcaption><strong>{swim.name}, {swim.age} años</strong><br />{swim.what}. Volvió a nadar en {swim.months} meses.</figcaption>
          <Link className="a" to="/testimonios">Leer más historias</Link>
        </figure>
      </section>

      <section className="know w" aria-labelledby="know-h">
        <h2 id="know-h">Tu primera consulta</h2>
        <div className="know-steps">{visit.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        <p className="know-bring"><strong>Trae contigo, si lo tienes:</strong> {bring.slice(0, 3).map((b) => b[0].toLowerCase() + b.slice(1)).join('; ')}.</p>
      </section>

      <section className="reach w" aria-labelledby="reach-h">
        <div>
          <h2 id="reach-h">Hablemos de lo que sientes.</h2>
          <a className="reach-tel" href={TEL}>{PHONE}</a>
          <div className="bs"><Ext className="b" href={wa()}><WhatsApp />Escribir por WhatsApp</Ext></div>
        </div>
        <div>
          <Hours />
          <p>{ADDRESS}</p>
          <Ext className="a" href={MAPS}>Ver en el mapa</Ext>
        </div>
      </section>
    </Shell>
  );
}
