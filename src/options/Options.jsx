import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { stories } from '../data/stories';
import { doctors } from '../data/doctors';
import { whatsapp } from '../data/clinic';
import './options.css';

// Three ways to show /testimonios, for the owner to choose from. Not part of the site: only the private
// comparison page loads this file. Once one is chosen it moves to components/ and this folder goes.
const doctorOf = (story) => doctors.find((d) => d.testimonials.some((t) => t.name === story.name));
const sentences = (text) => text.split(/(?<=\.)(?<!Dra?\.)\s/);
// The whole testimonial with its key sentence in <b>, however it is capitalised inside the text
const highlight = ({ full, line }) => {
  const at = full.toLowerCase().indexOf(line.toLowerCase());
  return <>{full.slice(0, at)}<b>{full.slice(at, at + line.length)}</b>{full.slice(at + line.length)}</>;
};
const share = whatsapp('Hola, fui paciente de Península OC y quiero compartir mi experiencia.');

function Share() {
  return (
    <p className="op-share">¿Te atendiste con nosotros? <a className="link-under" href={share} target="_blank" rel="noopener noreferrer">Cuéntanos tu historia</a></p>
  );
}
const Who = ({ story }) => <p className="op-who"><b>{story.name}, {story.age} años</b>{story.treatment}</p>;

// 1. Pick what hurts, read someone who had the same
// Free Pexels photos 20860582, 20860581, 20860595 and 20860590, all from one clinic; its logo is retouched out
const AREAS = [
  { area: 'Cadera', src: 'cadera', at: '42% 50%', alt: 'Un fisioterapeuta levanta la pierna de un paciente recostado' },
  { area: 'Hombro', src: 'hombro', at: '55% 50%', alt: 'Un fisioterapeuta apoya la mano en el hombro de un paciente' },
  { area: 'Rodilla', src: 'rodilla', at: '50% 62%', wide: '50% 84%', alt: 'Un fisioterapeuta revisa la rodilla de un paciente' },
  { area: 'Espalda', src: 'espalda', at: '52% 50%', alt: 'Una fisioterapeuta revisa la espalda de un paciente' },
];
function SomeoneLikeYou() {
  const [on, setOn] = useState(0);
  const tabs = useRef([]);
  const keys = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (on + step + 4) % 4;
    setOn(next); tabs.current[next].focus();
  };
  return (
    <div className="op1">
      <div className="op1-top">
        <h1 className="t-statement">¿Qué te duele?</h1>
        <p className="t-lead">Lee a alguien que pasó por lo mismo.</p>
        <div role="tablist" aria-label="Zona del cuerpo" onKeyDown={keys}>
          {AREAS.map(({ area }, i) => (
            <button key={area} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`zona-${i}`} aria-controls={`historia-${i}`} aria-selected={on === i} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}>{area}</button>
          ))}
        </div>
      </div>
      <div className="op1-stage">
        {stories.map((s, i) => {
          const doc = doctorOf(s);
          const { src, at, wide = at, alt } = AREAS[i];
          return (
            <article key={s.name} role="tabpanel" id={`historia-${i}`} aria-labelledby={`zona-${i}`} inert={on !== i}>
              <figure>
                <img src={`/home/consulta-${src}-1600.webp`} srcSet={`/home/consulta-${src}-900.webp 900w, /home/consulta-${src}-1600.webp 1600w, /home/consulta-${src}-2400.webp 2400w`} sizes="(min-width: 48rem) 60vw, 100vw" width="1600" height="1067" alt={alt} style={{ '--at': at, '--wide': wide }} />
                <figcaption>Foto de muestra</figcaption>
              </figure>
              <div>
              <blockquote><p className="op1-before">“{s.before}”</p><p className="op1-now">“{s.line}”</p></blockquote>
              <Who story={s} />
              {doc ? <Link className="link-under" to={`/equipo/${doc.id}`}>Conoce {s.full.match(/(La|El) (Dra?\. \S+)/).slice(1).join(' ').replace('El ', 'al ').replace('La ', 'a la ')}</Link> : <Link className="link-under" to="/equipo">Conoce al equipo</Link>}
              </div>
            </article>
          );
        })}
      </div>
      <Share />
    </div>
  );
}

// 2. All four, whole, beside one photo of someone being looked after
function InTheirWords() {
  return (
    <div className="op2">
      <div className="op2-text">
        <h1 className="t-statement">En sus palabras</h1>
        {stories.map((s) => (
          <article key={s.name}><blockquote>“{highlight(s)}”</blockquote><Who story={s} /></article>
        ))}
        <Share />
      </div>
      <figure>
        <img src="/home/revision-1600.webp" srcSet="/home/revision-900.webp 900w, /home/revision-1600.webp 1600w, /home/revision-2400.webp 2400w" sizes="(min-width: 48rem) 80vw, 100vw" width="2400" height="1576" alt="Un especialista revisa la rodilla de un paciente recostado" />
        <figcaption>Foto de muestra</figcaption>
      </figure>
    </div>
  );
}

// 3. Each patient speaks about the doctor who treated them
function WithTheirDoctor() {
  return (
    <div className="op3">
      <h1 className="t-statement">Ellos y su doctor</h1>
      <ul>
        {doctors.map((d) => {
          const s = stories.find((x) => doctorOf(x) === d);
          const about = sentences(s.full).find((x) => /Dra?\./.test(x));
          return (
            <li key={d.id}>
              <blockquote>“{about}”</blockquote>
              <Who story={s} />
              <img src={d.image} srcSet={`${d.image.replace('-1200.', '-640.')} 640w, ${d.image} 1200w`} sizes="(min-width: 48rem) 34vw, 90vw" width="1200" height="1286" alt="" />
              <div className="op3-doc"><b>{d.name}</b><Link className="link-under" to={`/equipo/${d.id}`} aria-label={`Ver perfil de ${d.name}`}>Ver perfil</Link></div>
            </li>
          );
        })}
      </ul>
      <p className="op3-sample">Doctores de muestra: nombres y fotos por confirmar.</p>
      <div className="op3-team">
        <blockquote>“El equipo de Península OC me acompañó en cada paso de mi recuperación.”</blockquote>
        <Who story={stories[0]} />
        <Share />
      </div>
    </div>
  );
}

const ALL = [['Alguien como tú', SomeoneLikeYou], ['En sus palabras', InTheirWords], ['Ellos y su doctor', WithTheirDoctor]];
export default function Options() {
  const [n, setN] = useState(0);
  const Page = ALL[n][1];
  return (
    <>
      <Page />
      <nav className="op-pick" aria-label="Options to compare">
        {ALL.map(([name], i) => <button key={name} type="button" title={name} aria-pressed={n === i} onClick={() => { setN(i); window.scrollTo({ top: 0, behavior: 'instant' }); }}>Option {i + 1}</button>)}
      </nav>
    </>
  );
}
