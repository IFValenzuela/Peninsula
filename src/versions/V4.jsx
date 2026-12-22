import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '@fontsource-variable/mulish/wght.css';
import { ADDRESS, MAPS, PHONE, TEL, areas, bring, doctorById, doctors, stories, wa } from './content';
import { Ext, HeroPhoto, Hours, Jump, Phone, Photo, Portrait, Shell, WhatsApp } from './shared';
import './V4.css';

const since = ['unos días', 'unas semanas', 'varios meses', 'más de un año'];

/** Two taps write the first message for you */
function FirstMessage() {
  const [zone, setZone] = useState(areas[0]);
  const [time, setTime] = useState(since[1]);
  const text = `Hola, me duele ${zone.la} desde hace ${time}. Me gustaría agendar una consulta.`;
  return (
    <div className="msg">
      <fieldset>
        <legend>¿Qué te duele?</legend>
        <div className="chips">
          {areas.map((a) => (
            <label key={a.id}><input type="radio" name="zona" checked={a === zone} onChange={() => setZone(a)} /><span>{a.name}</span></label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>¿Desde hace cuánto?</legend>
        <div className="chips">
          {since.map((t) => (
            <label key={t}><input type="radio" name="tiempo" checked={t === time} onChange={() => setTime(t)} /><span>{t[0].toUpperCase() + t.slice(1)}</span></label>
          ))}
        </div>
      </fieldset>
      <p className="msg-label">Tu mensaje ya está escrito:</p>
      <p className="bubble" aria-live="polite">{text}</p>
      <div className="bs">
        <Ext className="b" href={wa(text)}><WhatsApp />Enviar por WhatsApp</Ext>
        <a className="b alt" href={TEL}><Phone />Prefiero llamar</a>
      </div>
    </div>
  );
}

/** The path beside the steps. It fills in as you walk down the page. */
function Road() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * .62 - r.top) / r.height)));
    };
    const on = () => { raf ||= requestAnimationFrame(draw); };
    draw();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  // Eight gentle bends in a 100 x 800 box, stretched to the height of the steps
  const d = `M50 0 ${Array.from({ length: 8 }, (_, i) => `C${i % 2 ? 2 : 98} ${i * 100 + 34} ${i % 2 ? 2 : 98} ${i * 100 + 66} 50 ${(i + 1) * 100}`).join(' ')}`;
  return (
    <div className="road" ref={ref} aria-hidden="true">
      {['road-bed', 'road-line'].map((c) => (
        <svg key={c} className={c} viewBox="0 0 100 800" preserveAspectRatio="none"><path d={d} vectorEffect="non-scaling-stroke" /></svg>
      ))}
    </div>
  );
}

const Step = ({ n, title, flip, media, children }) => (
  <li className={`step ${flip ? 'flip' : ''}`}>
    <div className="step-media">{media}</div>
    <span className="step-n" aria-hidden="true">{n}</span>
    <div className="step-copy"><h2>{title}</h2>{children}</div>
  </li>
);

export default function V4() {
  const last = stories[0];
  const max = Math.max(...stories.map((s) => s.months));
  return (
    <Shell id="v4" dark>
      <section className="start">
        <h1>Recupera lo que más importa.</h1>
        <p>Ortopedia y medicina deportiva en Mexicali. Te acompañamos desde la primera llamada hasta que vuelves a lo tuyo.</p>
        <div className="bs">
          <Jump className="b" to="camino">Dinos qué te duele</Jump>
          <a className="b alt" href={TEL}><Phone />{PHONE}</a>
        </div>
        <div className="start-photo"><HeroPhoto sizes="max(100vw, 205vh)" /></div>
      </section>

      <section id="camino" className="way" aria-label="Tu camino con nosotros">
        <Road />
        <ol>
          <Step n={1} title="Nos cuentas qué te duele" media={<FirstMessage />}>
            <p>No hace falta saber el nombre de lo que tienes. Dinos dónde y desde cuándo, y te decimos con quién ir.</p>
          </Step>

          <Step n={2} flip title="Te revisa un especialista" media={<Photo name="consult" alt="Doctora conversando con una paciente" sizes="(max-width: 64rem) 100vw, 42vw" />}>
            <p>Te escucha, te examina y revisa los estudios que ya tengas. En español o en inglés.</p>
            <ul className="docs">
              {doctors.map((d) => (
                <li key={d.id}><Link to={`/equipo/${d.id}`}><Portrait doc={d} sizes="6rem" className="sm" /><span><strong>{d.name}</strong>{d.specialty}</span></Link></li>
              ))}
            </ul>
          </Step>

          <Step n={3} title="Decides con calma" media={<Photo name="hands" alt="Manos entrelazadas de una persona sentada" sizes="(max-width: 64rem) 100vw, 42vw" />}>
            <p>Te explicamos qué tienes y qué opciones hay, con palabras sencillas. Operar no siempre es la respuesta.</p>
            <blockquote>“Intervengo solo cuando el beneficio es claro.”<cite>{doctorById('roberto-guzman-perez').name}</cite></blockquote>
          </Step>

          <Step n={4} flip title="Te recuperas acompañado" media={<Photo name="band" alt="Terapeuta guiando un ejercicio con banda elástica" sizes="(max-width: 64rem) 100vw, 42vw" />}>
            <p>La terapia física y la rehabilitación son parte del tratamiento, no algo que resuelves por tu cuenta después.</p>
            <Link className="a" to="/especialidades">Ver tratamientos</Link>
          </Step>
        </ol>
      </section>

      <section className="back" aria-labelledby="back-h">
        <div className="back-copy">
          <h2 id="back-h">Y vuelves a lo tuyo</h2>
          <blockquote>“{last.quote}”</blockquote>
          <p><strong>{last.name}, {last.age} años</strong><br />{last.what}</p>
        </div>
        <Photo name="couple" alt="Pareja mayor sentada frente al mar" />
      </section>

      <section className="months w" aria-labelledby="months-h">
        <h2 id="months-h">Cuánto tardaron en volver</h2>
        <ul>
          {[...stories].sort((a, b) => a.months - b.months).map((s) => (
            <li key={s.name}>
              <p><strong>{s.name}</strong><br />{s.what}</p>
              <div className="bar" style={{ '--w': `${(s.months / max) * 100}%` }}><span>{s.months} meses</span><b>{s.back}</b></div>
            </li>
          ))}
        </ul>
        <p className="months-note">Cada caso es distinto. En tu consulta te diremos qué puedes esperar del tuyo.</p>
      </section>

      <section className="here" aria-labelledby="here-h">
        <div className="w">
          <div>
            <h2 id="here-h">El primer paso es una llamada</h2>
            <a className="here-tel" href={TEL}>{PHONE}</a>
            <div className="bs"><Ext className="b inv" href={wa()}><WhatsApp />Escribir por WhatsApp</Ext><Ext className="b alt" href={MAPS}>Cómo llegar</Ext></div>
          </div>
          <div><h3>Dónde y cuándo</h3><p>{ADDRESS}</p><Hours /></div>
          <div><h3>Qué traer</h3><ul>{bring.map((b) => <li key={b}>{b}</li>)}</ul></div>
        </div>
      </section>
    </Shell>
  );
}
