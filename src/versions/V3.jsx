import '@fontsource-variable/archivo/wdth.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ADDRESS, EMAIL, MAPS, PHONE, TEL, areas, bring, doctorById, doctors, hours, stories, visit, wa } from './content';
import { Colophon, Ext, Portrait, Shell } from './kit/ui';
import { clamp, isStill, lerp, progress, smooth, useFrame } from './kit/hooks';
import { JOINTS, drawStrip, loadMotion, sheet, strip } from './kit/motion';
import './V3.css';

const ICE = '#6fb4f2', INK = '#1a6bb5', HOT = '#0a5fb8', LIT = ['#ffffff', '#8cc4f7'], SOLID = ['#0a3a70', '#0f5ea9'];
const MOVES = {
  'Laura Peña': [{ clip: 'lento' }],
  'María Elena Cortés': [{ clip: 'nada', slide: .55, prone: true }],
  'Alejandro Ruiz': [{ clip: 'futbol' }],
  'Fernando Castillo': [{ clip: 'sentadilla', slide: .55, to: .92 }],
};
const STEP = { 'Fernando Castillo': 9, 'María Elena Cortés': 6 };
const useMotion = (list) => {
  const [d, setD] = useState(null);
  useEffect(() => { let on = true; loadMotion().then((x) => on && setD(x)).catch(() => {}); return () => { on = false; }; }, []);
  return useMemo(() => d && strip(d, list), [d, list]);
};

const WALK = [{ clip: 'herida', gap: -.25, from: .06 }, { clip: 'camina', gap: -.3 }, { clip: 'lento' }];
function Limp() {
  const box = useRef(null), cv = useRef(null), s = useMotion(WALK), k = useRef(0);
  useFrame(box, (dt) => {
    const p = isStill() ? .98 : progress(box.current); k.current = isStill() ? p : lerp(k.current, p, 1 - Math.exp(-6 * dt));
    const t = smooth(.40, .62, k.current); box.current.style.setProperty('--t', t);
    if (!s) return;
    const [g, w, h] = sheet(cv.current), low = w > 900 ? .86 : .78, scale = Math.min(h * .37, w * .52), at = lerp(.03, 1, k.current) * (s.frames.length - 1);
    const head = s.frames[Math.floor(at)][15] * scale, x = Math.min(w * .06, w * lerp(.42, .66, t) - head);
    g.strokeStyle = ICE; g.globalAlpha = .35; g.lineWidth = 1; g.beginPath(); g.moveTo(0, h * low); g.lineTo(w, h * low); g.stroke();
    drawStrip(g, s, at, { scale, x, y: h * low, step: 4, ink: ICE, light: true, w, nowInk: LIT });
  });
  return (
    <section className="v3-limp" ref={box}>
      <div>
        <canvas ref={cv} aria-hidden="true" />
        <h2><span className="a">Así se camina con dolor.</span><span className="b">Y así queremos verte caminar.</span></h2>
      </div>
    </section>
  );
}

const STRIDE = [{ clip: 'camina', gap: -.3 }, { clip: 'camina2', gap: 0 }];
const order = ['rodilla', 'cadera', 'columna', 'hombro', 'pie'].map((id) => areas.find((a) => a.id === id));
function Where() {
  const box = useRef(null), cv = useRef(null), [i, set] = useState(0), t = useRef(0), a = order[i], d = a.doctor && doctorById(a.doctor);
  const s = useMotion(useMemo(() => [STRIDE[0], { clip: 'lento' }], []));
  useFrame(cv, (dt) => {
    if (!s) return; t.current = isStill() ? 1 : Math.min(1, t.current + dt * .34);
    const [g, w, h] = sheet(cv.current), scale = Math.max(h / (s.height * 1.04), w / s.width), x = -.25 * scale;
    let last = s.frames.length - 1; while (last > 1 && x + s.frames[last][15] * scale > w + scale * .5) last--;
    drawStrip(g, s, t.current * last, { scale, x, y: h * .985, step: 5, ink: INK, w, joints: JOINTS[a.id], hot: HOT, now: false });
  });
  return (
    <section className="v3-where" ref={box} id="v3-duele">
      <h2>Tu cuerpo ya nos está diciendo dónde</h2>
      <div className="v3-names" role="group" aria-label="Parte del cuerpo">{order.map((o, k) => <button key={o.id} type="button" aria-pressed={k === i} onClick={() => set(k)}>{o.name}</button>)}</div>
      <canvas ref={cv} aria-hidden="true" />
      <div className="v3-detail" aria-live="polite" key={a.id}>
        <p className="v3-treat">{a.treats}.</p>
        <ul>{a.signs.map((x) => <li key={x}>{x}</li>)}</ul>
        {d ? <p>Te atiende <Link to={`/equipo/${d.id}`}>{d.name}</Link>, {d.specialty.toLowerCase()}.</p>
          : <p><Ext href={wa(`Hola, tengo una molestia en ${a.la}. ¿Con quién me recomiendan agendar?`)}>Escríbenos por WhatsApp</Ext> y te decimos con qué especialista ir.</p>}
      </div>
    </section>
  );
}

function Back({ s: story, i }) {
  const box = useRef(null), cv = useRef(null), s = useMotion(MOVES[story.name]);
  useFrame(box, () => {
    const r = box.current.getBoundingClientRect(), p = isStill() ? 1 : clamp((innerHeight * .85 - r.top) / (r.height * .95));
    box.current.style.setProperty('--w', smooth(0, .7, p));
    if (!s) return;
    const [g, w, h] = sheet(cv.current), scale = Math.min(h * .95 / s.height, w * .94 / s.width);
    drawStrip(g, s, p * (s.frames.length - 1), { scale, x: (w - s.width * scale) / 2, y: h * .985, step: STEP[story.name] ?? 4, ink: ICE, light: true, w, nowInk: LIT });
  });
  return (
    <article className={`v3-back ${i % 2 ? 'l' : 'r'}`} ref={box}>
      <canvas ref={cv} aria-hidden="true" />
      <h3>{story.back}</h3>
      <blockquote><p>{story.quote}</p><footer><b>{story.name}, {story.age} años</b>{story.what}. De vuelta a los {story.months} meses.</footer></blockquote>
    </article>
  );
}

const RISE = [{ clip: 'silla', slide: .42 }];
function Visit() {
  const cv = useRef(null), s = useMotion(RISE);
  useFrame(cv, () => {
    if (!s) return; const r = cv.current.getBoundingClientRect(), p = isStill() ? 1 : clamp((innerHeight * .8 - r.top) / (r.height * 1.15));
    const [g, w, h] = sheet(cv.current), scale = Math.min(h / (s.height * 1.06), w * .97 / s.width);
    drawStrip(g, s, p * (s.frames.length - 1), { scale, x: (w - s.width * scale) / 2, y: h * .985, step: 13, ink: INK, w, nowInk: SOLID });
  });
  return (
    <section className="v3-visit">
      <h2>Levantarse ya es la mitad del camino</h2>
      <canvas ref={cv} aria-hidden="true" />
      <div>
        <ol>{visit.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}</ol>
        <p className="v3-bring"><b>Trae a tu primera visita: </b>{bring.map((b, i) => (i ? b.charAt(0).toLowerCase() + b.slice(1) : b.toLowerCase())).join('; ')}.</p>
      </div>
    </section>
  );
}

export default function V3() {
  return (
    <Shell id="v3">
      <Limp />
      <Where />
      <section className="v3-stories"><h2>De vuelta a lo suyo</h2>{['Alejandro Ruiz', 'María Elena Cortés', 'Laura Peña', 'Fernando Castillo'].map((n, i) => <Back key={n} i={i} s={stories.find((s) => s.name === n)} />)}</section>
      <section className="v3-team" id="v3-equipo">
        <h2>Quienes te ponen en marcha</h2>
        <ul>{doctors.map((d) => (
          <li key={d.id}>
            <Portrait doc={d} sizes="(min-width: 62rem) 33vw, 100vw" />
            <h3><Link to={`/equipo/${d.id}`}>{d.title} {d.name.replace(/^\S+\s/, '')}</Link></h3>
            <p>{d.specialty}. {d.stats[0].value} años de experiencia.</p>
          </li>))}
        </ul>
      </section>
      <Visit />
      <section className="v3-end" id="v3-contacto">
        <h2>Da el primer paso</h2>
        <a className="v3-tel" href={TEL}>{PHONE}</a>
        <div>
          <p><Ext href={wa()}>Escribir por WhatsApp</Ext><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><Ext href={MAPS}>{ADDRESS}</Ext></p>
          <dl>{hours.map(([x, h]) => <div key={x}><dt>{x}</dt><dd>{h}</dd></div>)}</dl>
        </div>
      </section>
      <Colophon>Los movimientos son reales, grabados por <Ext href="http://mocap.cs.cmu.edu">mocap.cs.cmu.edu</Ext> (NSF EIA-0196217).</Colophon>
    </Shell>
  );
}
