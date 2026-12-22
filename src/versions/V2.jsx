import '@fontsource-variable/literata/opsz-italic.css';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ADDRESS, EMAIL, MAPS, PHONE, TEL, areas, bring, doctorById, doctors, hours, stories, visit, wa } from './content';
import { Colophon, Ext, Portrait, Shell } from './kit/ui';
import { asset, clamp, isStill, lerp, progress, smooth, useFrame, useMedia, useSeen } from './kit/hooks';
import { Terrain, geo } from './kit/terrain';
import './V2.css';

const D = Math.PI / 180;
// The peninsula read as a body, from the foot at Los Cabos up to the shoulder
const PLACES = {
  hombro: { at: geo(-115.45, 30.95, 1), side: 1 },
  columna: { at: geo(-114.0, 29.1, .6), side: 1 },
  cadera: { at: geo(-112.75, 27.55, .6), side: 1 },
  rodilla: { at: geo(-111.55, 25.9, .6), side: 1 },
  pie: { at: geo(-109.95, 23.45, .8), side: 1 },
};
const order = ['hombro', 'columna', 'cadera', 'rodilla', 'pie'].map((id) => areas.find((a) => a.id === id));
const SHOTS = [
  { at: geo(-111.9, 26.0), dist: 27, az: 40 * D, el: 21 * D, side: .16, up: .16, n: .95, f: 3.1 },
  { at: geo(-112.75, 27.55), dist: 86, az: 35 * D, el: 66 * D, side: .15, up: .235, narrow: 1.45, n: 1.2, f: 2.6 },
  { at: geo(-115.35, 32.15), dist: 11, az: 12 * D, el: 36 * D, side: 0, up: 0, n: .8, f: 3 },
];

function Stage({ track, sel, setSel }) {
  const tags = useRef(null), box = useRef(null), canvas = useRef(null), T = useRef(null), white = useRef(null);
  const cur = useRef({ k: 0, x: 0, y: 0, mx: 0, my: 0 });
  const wide = useMedia('(min-width: 62rem)');
  useEffect(() => {
    let dead = false; const el = box.current;
    const size = () => T.current?.size(el.clientWidth, el.clientHeight);
    Terrain.load(canvas.current, asset, innerWidth < 700).then((t) => { if (dead) return t.dispose(); T.current = t; size(); }).catch(() => el.classList.add('flat'));
    const ro = new ResizeObserver(size); ro.observe(el);
    const move = (e) => { if (e.pointerType === 'mouse') { cur.current.mx = e.clientX / innerWidth - .5; cur.current.my = e.clientY / innerHeight - .5; } };
    addEventListener('pointermove', move);
    return () => { dead = true; ro.disconnect(); removeEventListener('pointermove', move); T.current?.dispose(); T.current = null; };
  }, []);

  useFrame(box, (dt) => {
    const [a, b, c] = track.current.children, mid = innerHeight / 2, pos = (e) => { const r = e.getBoundingClientRect(); return clamp((mid - r.top) / r.height); };
    const want = smooth(.72, 1, pos(a)) + smooth(.8, 1, pos(b)) * .5 + smooth(0, .75, pos(c)) * .5;
    const s = cur.current, still = isStill(), e = still ? 1 : 1 - Math.exp(-5 * dt);
    s.k = lerp(s.k, want, e); s.x = lerp(s.x, still ? 0 : s.mx, e * .5); s.y = lerp(s.y, still ? 0 : s.my, e * .5);
    const t = T.current; if (!t) return;
    const n = Math.min(1, Math.floor(s.k)), f = clamp(s.k - n), drift = still || s.k > .5 ? 0 : (pos(a) - .3) * -.22;
    t.shot(SHOTS[n], SHOTS[n + 1], f, wide, s.x * -.1 + drift, s.y * .04); t.cam.updateMatrixWorld(true); t.render(dt);
    white.current.style.opacity = smooth(.62, .98, pos(c));
    const on = clamp(1 - Math.abs(s.k - 1) * 6); tags.current.style.opacity = on; tags.current.style.visibility = on > .05 ? 'visible' : 'hidden';
    if (on > .02) [...tags.current.children].forEach((el, i) => { const [x, y] = t.project(PLACES[order[i].id].at); el.style.visibility = !wide && y > t.h * .36 ? 'hidden' : ''; el.style.transform = `translate(${x}px, ${y}px)`; });
  });
  return (
    <div className="v2-stage" ref={box}>
      <canvas ref={canvas} aria-hidden="true" />
      <ul className="v2-tags" ref={tags}>
        {order.map((a, i) => <li key={a.id}><button type="button" aria-pressed={sel === i} onClick={() => setSel(i)}><i /><b>{a.name}</b></button></li>)}
      </ul>
      <div className="v2-white" ref={white} />
    </div>
  );
}

function Story({ s, i }) {
  const ref = useSeen(.35);
  return (
    <blockquote ref={ref} className={`v2-story s${i}`}>
      <p>{s.quote}</p>
      <footer><b>{s.name}, {s.age} años.</b> {s.what}. {s.back} otra vez a los {s.months} meses.</footer>
    </blockquote>
  );
}

// Pixels on mexicali.webp and straight-line distance from the clinic's city
const TOWNS = [['Tijuana', 350, 275, 148, 1], ['Tecate', 499, 253, 109], ['Ensenada', 508, 554, 138, 1], ['San Felipe', 1150, 913, 190], ['San Luis Río Colorado', 1175, 301, 69], ['Puerto Peñasco', 1625, 789, 235]];

export default function V2() {
  const track = useRef(null), map = useRef(null), rings = useRef(null);
  const wide = useMedia('(min-width: 62rem)');
  const [sel, setSel] = useState(3), a = order[sel], d = a.doctor && doctorById(a.doctor);
  useFrame(map, () => { const p = smooth(.05, .8, progress(map.current)); rings.current.style.setProperty('--p', isStill() ? 1 : p); });
  return (
    <Shell id="v2">
      <div className="v2-flight">
        <Stage track={track} sel={sel} setSel={setSel} />
        <div className="v2-track" ref={track}>
          <section className="v2-open">
            <div>
              <h2>A una península la sostiene su sierra. A ti, tu columna.</h2>
              <p>Llevamos el nombre de esta tierra, y cuidamos huesos, músculos y articulaciones en Mexicali.</p>
            </div>
          </section>
          <section className="v2-body" id="v2-duele">
            <div className="v2-panel">
              <h2>¿Dónde te duele?</h2>
              <div className="v2-picks" role="group" aria-label="Parte del cuerpo">{order.map((o, i) => <button type="button" key={o.id} aria-pressed={sel === i} onClick={() => setSel(i)}>{o.name}</button>)}</div>
              <div className="v2-detail" key={a.id} aria-live="polite">
                <p className="v2-treat">{a.treats}.</p>
                <ul>{a.signs.map((s) => <li key={s}>{s}</li>)}</ul>
                {d ? <p>Te atiende <Link to={`/equipo/${d.id}`}>{d.name}</Link>.</p>
                  : <p><Ext href={wa(`Hola, tengo una molestia en ${a.la}. ¿Con quién me recomiendan agendar?`)}>Escríbenos</Ext> y te decimos con qué especialista ir.</p>}
              </div>
            </div>
          </section>
          <section className="v2-arrive"><h2>Aquí estamos: <br />Mexicali.</h2></section>
        </div>
      </div>

      <section className="v2-team" id="v2-equipo">
        <h2>Tres especialistas que te hablan claro</h2>
        <ul>
          {doctors.map((x) => (
            <li key={x.id}>
              <Portrait doc={x} sizes="(min-width: 62rem) 30vw, 100vw" />
              <h3><Link to={`/equipo/${x.id}`}>{x.name}</Link></h3>
              <p>{x.specialty}. {x.stats[0].value} años de experiencia.</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="v2-stories">
        <h2>Volvieron a la sierra, al agua y a la cancha</h2>
        {stories.map((s, i) => <Story key={s.name} s={s} i={i} />)}
      </section>

      <section className="v2-visit">
        <h2>La primera vez que vengas</h2>
        <div className="v2-steps">{visit.map(([t, x]) => <p key={t}><b>{t}.</b> {x}</p>)}</div>
        <div className="v2-bring"><h3>Qué traer</h3><ul>{bring.map((b) => <li key={b}>{b}</li>)}</ul></div>
      </section>

      <section className="v2-map" id="v2-contacto" ref={map}>
        <div className="v2-map-in">
          <svg ref={rings} viewBox={wide ? '0 0 2500 1500' : '270 0 1330 1100'} preserveAspectRatio="xMidYMin slice" role="img" aria-label="Mapa de Mexicali y las ciudades cercanas">
            <image href={asset('v/mexicali.webp')} width="2500" height="1500" />
            {[195, 389, 584].map((r, i) => <g key={r} className="ring" style={{ '--i': i }}><circle cx="922" cy="216" r={r} pathLength="1" /></g>)}
            <g className="towns">{TOWNS.map(([n, x, y, k, l]) => <g key={n} transform={`translate(${x} ${y})`} textAnchor={l ? 'end' : 'start'}><circle r="6" /><text x={l ? -18 : 18} y="-2">{n}</text><text className="km" x={l ? -18 : 18} y="28">{k} km</text></g>)}</g>
            <g className="here" transform="translate(922 216)"><circle r="26" /><circle r="10" /><text x="42" y="12">Península OC</text></g>
          </svg>
          <div className="v2-call">
            <h2>Ven a vernos</h2>
            <a className="v2-tel" href={TEL}>{PHONE}</a>
            <p><Ext href={MAPS}>{ADDRESS}</Ext></p>
            <p><Ext href={wa()}>WhatsApp</Ext><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <dl>{hours.map(([x, h]) => <div key={x}><dt>{x}</dt><dd>{h}</dd></div>)}</dl>
          </div>
        </div>
      </section>
      <Colophon>Relieve hecho con datos públicos de elevación (Terrain Tiles). Distancias en línea recta desde Mexicali.</Colophon>
    </Shell>
  );
}
