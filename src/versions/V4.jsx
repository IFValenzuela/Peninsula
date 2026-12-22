import '@fontsource-variable/ysabeau/wght.css';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ADDRESS, EMAIL, MAPS, PHONE, TEL, areas, bring, doctorById, doctors, hours, stories, visit, wa } from './content';
import { Colophon, Ext, Jump, Portrait, Shell } from './kit/ui';
import { asset, isStill, progress, smooth, useFrame } from './kit/hooks';
import './V4.css';

// Marble and plaster from The Met's Open Access collection (CC0)
const PIECES = [
  { id: 'rodilla', img: 'rodilla', w: 499, h: 1159, met: 253593, note: 'Fragmento de una estatua de Caracalla. Mármol, hacia 217–230.' },
  { id: 'columna', img: 'columna', w: 2200, h: 2231, met: 252453, note: 'Columna del templo de Artemisa en Sardes. Mármol, hacia 300 a. C.' },
  { id: 'hombro', img: 'hombro', w: 1700, h: 1542, met: 250704, note: 'Torso de hombre. Mármol, siglo I o II.' },
  { id: 'cadera', img: 'cadera', w: 1026, h: 1330, met: 257641, note: 'Estatua de un miembro de la familia imperial. Mármol, 27 a. C.–68 d. C.' },
  { id: 'pie', img: 'pie', w: 1200, h: 1672, met: 252959, note: 'Pie derecho con sandalia. Mármol, siglo I o II.' },
];
const Marble = ({ n, w, h, alt = '', ...p }) => <img src={asset(`v/col-${n}.webp`)} width={w} height={h} alt={alt} loading="lazy" decoding="async" {...p} />;

/** Slow drift, like walking past a piece */
function useDrift(amount = 60) {
  const ref = useRef(null);
  useFrame(ref, () => {
    if (isStill()) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--d', `${((r.top + r.height / 2) / innerHeight - .5) * amount}px`);
  });
  return ref;
}

function Piece({ p }) {
  const a = areas.find((x) => x.id === p.id), d = a.doctor && doctorById(a.doctor), ref = useDrift(p.id === 'columna' ? 90 : 120);
  return (
    <article className={`v4-piece ${p.id}`} id={`v4-${p.id}`} ref={ref}>
      <div className="v4-art"><Marble n={p.img} w={p.w} h={p.h} /></div>
      <div className="v4-label">
        <h3>{a.name}</h3>
        <p className="v4-treat">{a.treats}.</p>
        <ul>{a.signs.map((s) => <li key={s}>{s}</li>)}</ul>
        {d ? <p>Te atiende <Link to={`/equipo/${d.id}`}>{d.name}</Link>.</p>
          : <p><Ext href={wa(`Hola, tengo una molestia en ${a.la}. ¿Con quién me recomiendan agendar?`)}>Escríbenos</Ext> y te decimos con quién ir.</p>}
        <p className="v4-note"><Ext href={`https://www.metmuseum.org/art/collection/search/${p.met}`}>{p.note}</Ext></p>
      </div>
    </article>
  );
}

export default function V4() {
  const hands = useRef(null), arm = useDrift(80), hold = useDrift(90), up = useDrift(110);
  useFrame(hands, () => { const e = hands.current; e.style.setProperty('--p', isStill() ? 1 : smooth(0, .85, progress(e))); });
  return (
    <Shell id="v4">
      <section className="v4-hands" ref={hands}>
        <div className="v4-hands-in">
          <Marble n="izquierda" w="2000" h="638" className="left" loading="eager" />
          <Marble n="derecha" w="1900" h="845" className="right" loading="eager" />
          <h2>Estás en buenas manos</h2>
        </div>
      </section>

      <section className="v4-room">
        <header>
          <h2>Dos mil años después, nos siguen doliendo los mismos lugares.</h2>
          <nav aria-label="Partes del cuerpo">{PIECES.map((p) => <Jump key={p.id} to={`v4-${p.id}`}>{areas.find((a) => a.id === p.id).name}</Jump>)}</nav>
        </header>
        {PIECES.map((p) => <Piece key={p.id} p={p} />)}
      </section>

      <section className="v4-care" ref={hold}>
        <Marble n="sostener" w="1700" h="1051" />
        <h2>El mármol se queda quieto. Tú no.</h2>
        <p>Por eso no terminamos en el quirófano: te acompañamos hasta que vuelves a moverte.</p>
      </section>

      <section className="v4-team" id="v4-equipo">
        <h2>Las manos que te atienden</h2>
        <ul>{doctors.map((d) => (
          <li key={d.id}>
            <Portrait doc={d} sizes="(min-width: 62rem) 30vw, 100vw" />
            <h3><Link to={`/equipo/${d.id}`}>{d.name}</Link></h3>
            <p>{d.specialty}</p>
            <p>{d.stats[0].value} años de experiencia</p>
          </li>))}
        </ul>
      </section>

      <section className="v4-works">
        <h2>Nuestras mejores obras caminan, nadan y juegan fútbol.</h2>
        <div className="v4-reach" ref={up}><Marble n="mano" w="773" h="1478" /></div>
        <div className="v4-quotes">{stories.map((s) => (
          <blockquote key={s.name}><p>{s.quote}</p><footer>{s.name}, {s.age} años<span>{s.what}. {s.back} otra vez a los {s.months} meses.</span></footer></blockquote>))}
        </div>
      </section>

      <section className="v4-visit">
        <div className="v4-arm" ref={arm}><Marble n="brazo" w="1272" h="947" /></div>
        <h2>Tu primera visita</h2>
        <ol>{visit.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}</ol>
        <div className="v4-bring"><h3>Trae contigo</h3><ul>{bring.map((b) => <li key={b}>{b}</li>)}</ul></div>
      </section>

      <section className="v4-end" id="v4-contacto">
        <Marble n="creador" w="1500" h="1733" />
        <div>
          <h2>Déjanos ayudarte</h2>
          <a className="v4-tel" href={TEL}>{PHONE}</a>
          <p><Ext href={wa()}>Escribir por WhatsApp</Ext></p>
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><Ext href={MAPS}>{ADDRESS}</Ext></p>
          <dl>{hours.map(([x, h]) => <div key={x}><dt>{x}</dt><dd>{h}</dd></div>)}</dl>
        </div>
      </section>
      <Colophon>Esculturas: <Ext href="https://www.metmuseum.org/art/collection">The Metropolitan Museum of Art</Ext>, acceso abierto (CC0). Las manos de yeso son estudios de Auguste Rodin.</Colophon>
    </Shell>
  );
}
