import '@fontsource-variable/geologica/wght.css';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ADDRESS, EMAIL, MAPS, PHONE, TEL, areas, bring, doctorById, doctors, hours, stories, visit, wa } from './content';
import { Colophon, Ext, Jump, Portrait, Shell } from './kit/ui';
import { asset, clamp, isStill, lerp, smooth, useDrag, useFrame, useMedia } from './kit/hooks';
import { Skeleton, loadSkeleton } from './kit/skeleton';
import './V1.css';

const D = Math.PI / 180;
// One continuous shot. `side` moves the figure off the copy; `hot` is the joint that turns blue.
const SHOTS = [
  { at: [0, -60, 905], dist: 44, az: -24 * D, el: 2 * D, side: .2, up: .2, depth: 26, pose: {} },
  { at: [-86, -120, 400], dist: 11, az: -58 * D, el: 6 * D, side: .25, up: .22, hot: [-74, -78, 388], hotR: .85, depth: 7, pose: { hip: 62 * D, knee: 70 * D, elbow: 128 * D }, follow: 'kneeR',
    tags: [['Fémur', 'hipR', [-98, -92, 560], -1], ['Rótula', 'patR', [-80, -118, 382], -1], ['Tibia', 'kneeR', [-72, -98, 300], 1], ['Peroné', 'kneeR', [-104, -62, 230], 1]] },
  { at: [-86, -120, 400], dist: 25, az: -80 * D, el: 2 * D, side: -.21, up: .24, hot: [-74, -78, 388], hotR: .85, depth: 16, pose: { hip: 74 * D, knee: 18 * D, elbow: 128 * D }, follow: 'kneeR' },
  { at: [-50, -70, 825], dist: 14, az: -26 * D, el: 9 * D, side: .2, up: .22, hot: [-88, -72, 812], hotR: .8, depth: 8, pose: { hip: 8 * D },
    tags: [['Cresta ilíaca', null, [-128, -80, 930], -1], ['Cabeza del fémur', 'hipR', [-84, -84, 822], -1], ['Sacro', null, [0, -30, 870], 1], ['Trocánter mayor', 'hipR', [-146, -70, 800], -1]] },
  { at: [-20, -70, 800], dist: 27, az: 36 * D, el: 4 * D, side: -.21, up: .24, hot: [-88, -72, 812], hotR: .8, depth: 16, pose: { hip: 26 * D, knee: 34 * D } },
  { at: [0, -30, 1010], dist: 13.5, az: 150 * D, el: 7 * D, side: .2, up: .22, hot: [0, -40, 990], hotR: .1, depth: 9, pose: {},
    tags: [['Vértebra torácica', null, [0, -20, 1110], 1, 250], ['Disco', null, [30, -58, 1010], -1, 190], ['Vértebra lumbar', null, [-8, -34, 968], 1, 210], ['Sacro', null, [0, -14, 880], -1, 230]] },
  { at: [0, -40, 1010], dist: 17, az: 246 * D, el: 2 * D, side: -.22, up: .24, hot: [0, -40, 945], hotR: .55, depth: 8, pose: {} },
  { at: [-120, -60, 1285], dist: 13.5, az: 334 * D, el: 6 * D, side: .2, up: .22, hot: [-162, -58, 1312], hotR: .7, depth: 8, pose: { arm: 26 * D, elbow: 12 * D },
    tags: [['Clavícula', null, [-100, -95, 1345], -1, 150], ['Omóplato', null, [-128, -50, 1275], -1, 230], ['Húmero', 'shoulderR', [-205, -78, 1190], -1]] },
  { at: [-190, -60, 1290], dist: 25, az: 352 * D, el: 0, side: -.2, up: .24, hot: [-162, -58, 1312], hotR: .7, depth: 14, pose: { arm: 84 * D, elbow: 16 * D } },
  { at: [-78, -130, -10], dist: 11, az: 298 * D, el: 17 * D, side: .2, up: .22, hot: [-74, -70, 0], hotR: .7, depth: 8, pose: {},
    tags: [['Astrágalo', null, [-72, -92, -4], 1], ['Calcáneo', null, [-80, -34, -44], -1], ['Metatarsianos', null, [-88, -150, -26], 1, 130]] },
  { at: [0, -60, 1130], dist: 27, az: 388 * D, el: 3 * D, side: .2, up: .2, depth: 34, pose: {} },
];
const STORY = { rodilla: 'Alejandro Ruiz', cadera: 'Laura Peña', columna: 'Fernando Castillo', hombro: 'María Elena Cortés' };
const order = ['rodilla', 'cadera', 'columna', 'hombro', 'pie'].map((id) => areas.find((a) => a.id === id));
const beats = [{ kind: 'intro' }, ...order.flatMap((a) => [{ kind: 'joint', a }, ...(STORY[a.id] ? [{ kind: 'story', a, s: stories.find((s) => s.name === STORY[a.id]) }] : [])]), { kind: 'end' }];

function Stage({ track, onBeat }) {
  const canvas = useRef(null), svg = useRef(null), box = useRef(null), sk = useRef(null);
  const cur = useRef({ p: 0, i: -1 });
  const [failed, setFailed] = useState(false);
  const wide = useMedia('(min-width: 62rem)');
  const [, stepDrag] = useDrag(box, { spring: 0.5, speed: 0.007 });

  useEffect(() => {
    let dead = false, s;
    loadSkeleton(asset('v/bones.bin')).then((g) => {
      if (dead) return;
      s = sk.current = new Skeleton(canvas.current, g, '#d9e4ee');
      s.size(box.current.clientWidth, box.current.clientHeight);
    }).catch(() => setFailed(true));
    const ro = new ResizeObserver(() => sk.current?.size(box.current.clientWidth, box.current.clientHeight));
    ro.observe(box.current);
    return () => { dead = true; ro.disconnect(); s?.dispose(); sk.current = null; };
  }, []);

  useFrame(box, (dt) => {
    const els = track.current.children, mid = innerHeight * 0.5;
    let p = 0;
    for (let i = 0; i < els.length; i++) { const r = els[i].getBoundingClientRect(); if (r.top <= mid) p = i + clamp((mid - r.top) / r.height); }
    p = clamp(p, 0, els.length - 0.001);
    const c = cur.current; c.p = isStill() ? p : lerp(c.p, p, 1 - Math.exp(-7 * dt));
    const i = Math.floor(p); if (i !== c.i) { c.i = i; onBeat(i); }
    const s = sk.current; if (!s) return;
    // hold each shot for the middle of its section, travel across the joins
    const k = clamp(c.p - 0.5, 0, SHOTS.length - 1), n = Math.floor(k), t = smooth(0.24, 0.76, k - n);
    const A = SHOTS[n], B = SHOTS[Math.min(n + 1, SHOTS.length - 1)], pose = {};
    for (const q of ['hip', 'knee', 'arm', 'elbow']) pose[q] = lerp(A.pose[q] ?? 0, B.pose[q] ?? 0, t);
    if (!isStill()) {
      const swing = Math.sin((c.p - 1) * Math.PI * 2);
      const w = (j) => Math.max(0, 1 - Math.abs(k - j));
      pose.knee += swing * 26 * D * w(1); pose.arm += Math.sin(c.p * 7) * 14 * D * w(7);
    }
    s.pose(pose); s.body.updateMatrixWorld(true);
    const drag = stepDrag(dt);
    const fix = (S) => { if (!S.follow) return S; const w = s.point(S.follow, S.hot).multiplyScalar(100), at = [w.x, -w.z, w.y]; return { ...S, at, hot: at }; };
    s.shot(fix(A), fix(B), t, drag, wide); s.cam.updateMatrixWorld(true); s.render(dt);
    // anatomical names, tied to the bone they point at
    const near = Math.round(k), S = SHOTS[near], on = clamp(1 - Math.abs(k - near) * 5) * (S.tags ? 1 : 0) * clamp(1 - Math.abs(drag) * 1.6);
    svg.current.style.opacity = on; const gs = svg.current.children;
    if (on > 0.01) for (let j = 0; j < gs.length; j++) {
      const g = gs[j], tag = S.tags[j]; g.style.display = tag ? '' : 'none'; if (!tag) continue;
      const [x, y] = s.project(s.point(tag[1], tag[2])), L = wide ? tag[4] ?? 92 : 44, x2 = x + tag[3] * L, y2 = y - (wide ? 30 : 18);
      g.children[0].setAttribute('d', `M${x} ${y}L${x + tag[3] * L * .42} ${y2}H${x2}`); g.children[1].setAttribute('cx', x); g.children[1].setAttribute('cy', y);
      const tx = g.children[2]; if (tx.textContent !== tag[0]) tx.textContent = tag[0]; tx.setAttribute('x', x2 + tag[3] * 8); tx.setAttribute('y', y2 + 6); tx.setAttribute('text-anchor', tag[3] > 0 ? 'start' : 'end');
      const end = x2 + tag[3] * (12 + tx.getComputedTextLength()); if (end < 8 || end > box.current.clientWidth - 8) g.style.display = 'none';
    }
  });

  return (
    <div className="v1-stage" ref={box} aria-hidden="true">
      {failed ? null : <canvas ref={canvas} />}
      <svg ref={svg}>{[0, 1, 2, 3].map((n) => <g key={n}><path /><circle r="4" /><text /></g>)}</svg>
    </div>
  );
}

function Joint({ a }) {
  const d = a.doctor && doctorById(a.doctor);
  return (
    <div className="v1-copy">
      <h2>{a.name}</h2>
      <p className="v1-treat">{a.treats}.</p>
      <h3>Ven a revisión si</h3>
      <ul>{a.signs.map((s) => <li key={s}>{s}</li>)}</ul>
      {d
        ? <Link className="v1-doc" to={`/equipo/${d.id}`}><Portrait doc={d} sizes="7rem" /><span><b>{d.name}</b>{d.specialty}</span></Link>
        : <Ext className="v1-doc" href={wa(`Hola, tengo una molestia en ${a.la}. ¿Con quién me recomiendan agendar?`)}><span><b>¿Con quién voy?</b>Escríbenos y te decimos qué especialista te conviene</span></Ext>}
    </div>
  );
}

export default function V1() {
  const track = useRef(null), [beat, setBeat] = useState(0), [doc, setDoc] = useState(0);
  const now = beats[beat]?.a?.id;
  return (
    <Shell id="v1">
      <div className="v1-tour">
        <Stage track={track} onBeat={setBeat} />
        <nav className={`v1-index ${beats[beat]?.kind === 'joint' ? 'on' : ''}`} aria-label="Partes del cuerpo">
          {order.map((a) => <Jump key={a.id} to={`v1-${a.id}`} aria-current={now === a.id || undefined} aria-label={a.name}>{a.name.split(' ')[0]}<span>{a.name.slice(a.name.split(' ')[0].length)}</span></Jump>)}
        </nav>
        <div className="v1-track" ref={track}>
          {beats.map((b, i) => (
            <section key={i} id={b.kind === 'joint' ? `v1-${b.a.id}` : undefined} className={`v1-beat ${b.kind}`}>
              {b.kind === 'intro' && (
                <div className="v1-copy">
                  <h2>Conocemos cada una de tus articulaciones.</h2>
                  <p className="v1-treat">Busca la que te duele.</p>
                  <ul className="v1-pick">{order.map((a) => <li key={a.id}><Jump to={`v1-${a.id}`}>{a.name}</Jump></li>)}</ul>
                </div>
              )}
              {b.kind === 'joint' && <Joint a={b.a} />}
              {b.kind === 'story' && (
                <blockquote className="v1-copy">
                  <p>{b.s.quote}</p>
                  <footer><b>{b.s.name}, {b.s.age} años</b>{b.s.what}. {b.s.back} otra vez a los {b.s.months} meses.</footer>
                </blockquote>
              )}
              {b.kind === 'end' && <div className="v1-copy"><h2>Y sabemos que todas son de alguien.</h2></div>}
            </section>
          ))}
        </div>
      </div>

      <section className="v1-team" id="v1-equipo">
        <h2>Quién te va a atender</h2>
        <div className="v1-faces" aria-hidden="true">{doctors.map((d, i) => <div key={d.id} className={i === doc ? 'on' : ''}><Portrait doc={d} sizes="(min-width: 62rem) 42vw, 100vw" /></div>)}</div>
        <ul>
          {doctors.map((d, i) => (
            <li key={d.id} className={i === doc ? 'on' : ''} onMouseEnter={() => setDoc(i)} onFocus={() => setDoc(i)}>
              <Portrait doc={d} sizes="100vw" className="v1-inline" />
              <Link to={`/equipo/${d.id}`}><h3>{d.name}</h3></Link>
              <p>{d.specialty}</p>
              <p className="v1-fact">{d.stats[0].value} años de experiencia. {d.credentials[0].label.replace(' — ', ', ')}.</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="v1-visit">
        <h2>Tu primera visita</h2>
        <ol>{visit.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        <div className="v1-bring"><h3>Trae contigo</h3><p>{bring.map((b, i) => (i ? b.charAt(0).toLowerCase() + b.slice(1) : b)).join('; ')}.</p></div>
      </section>

      <section className="v1-end" id="v1-contacto">
        <h2>Cuéntanos qué te duele</h2>
        <a className="v1-tel" href={TEL}>{PHONE}</a>
        <div className="v1-where">
          <p><Ext href={wa()}>Escribir por WhatsApp</Ext><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><Ext href={MAPS}>{ADDRESS}</Ext></p>
          <dl>{hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
        </div>
      </section>
      <Colophon>Anatomía: <Ext href="https://lifesciencedb.jp/bp3d/">BodyParts3D</Ext>, © The Database Center for Life Science, <Ext href="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</Ext>, simplificada y sombreada.</Colophon>
    </Shell>
  );
}
