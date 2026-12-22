import '@fontsource-variable/sofia-sans/wght.css';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ADDRESS, EMAIL, MAPS, PHONE, TEL, areas, bring, doctorById, doctors, hours, stories, visit, wa } from './content';
import { Colophon, Ext, Jump, Portrait, Shell } from './kit/ui';
import { clamp, isStill, lerp, progress, useDrag, useFrame, useSeen } from './kit/hooks';
import './V5.css';

// The twelve-piece ring from the clinic's logo and front door. Twelve pieces: months, hours, or a way to point.
const R = Math.PI / 180;
const piece = (i, r1, r2, gap, n = 12) => {
  const w = 360 / n, a = (i * w - w / 2) * R, b = (i * w + w / 2) * R, g1 = gap / 2 / r1, g2 = gap / 2 / r2;
  const at = (r, t) => `${(Math.sin(t) * r).toFixed(2)} ${(-Math.cos(t) * r).toFixed(2)}`;
  return `M${at(r2, a + g2)}A${r2} ${r2} 0 0 1 ${at(r2, b - g2)}L${at(r1, b - g1)}A${r1} ${r1} 0 0 0 ${at(r1, a + g1)}Z`;
};
/** fill(i) returns true for lit pieces. i = 0 is at the top, clockwise */
function Ring({ inner = 70, gap = 5, n = 12, fill = () => true, className = '', children, ...p }) {
  return (
    <svg viewBox="-102 -102 204 204" className={`oc ${className}`} aria-hidden="true" {...p}>
      {Array.from({ length: n }, (_, i) => <path key={i} d={piece(i, inner, 100, gap, n)} className={fill(i) ? 'on' : ''} style={{ '--i': i }} />)}
      {children}
    </svg>
  );
}

const order = ['rodilla', 'hombro', 'columna', 'cadera', 'pie'].map((id) => areas.find((a) => a.id === id));
const stops = [...order, { id: 'otra', name: 'Otra cosa', treats: 'Deporte, fracturas, segunda opinión', signs: ['Te lastimaste entrenando', 'Te caíste y sigue doliendo', 'Quieres otra opinión antes de operarte'] }];

function Dial() {
  const box = useRef(null), ring = useRef(null), grip = useRef(null), cur = useRef(0);
  const [i, setI] = useState(0), a = stops[i], d = a.doctor && doctorById(a.doctor);
  const [, stepDrag] = useDrag(grip, { spring: 3.2, speed: 0.16, limit: 70 });
  useFrame(box, (dt) => {
    const p = progress(box.current) * stops.length, n = Math.min(stops.length - 1, Math.floor(p)), f = clamp((p - n - .78) / .22);
    const want = n + (n < stops.length - 1 ? f * f * (3 - 2 * f) : 0);
    cur.current = isStill() ? n : lerp(cur.current, want, 1 - Math.exp(-9 * dt));
    ring.current.style.transform = `rotate(${cur.current * -60 - 90 - stepDrag(dt)}deg)`;
    const k = Math.round(cur.current); if (k !== i) setI(k);
  });
  return (
    <section className="v5-dial" ref={box} id="v5-duele">
      {stops.map((s, k) => <i key={s.id} id={`v5-${s.id}`} style={{ top: `calc(${k} * (100% - 100vh) / ${stops.length} + 4vh)` }} />)}
      <div className="v5-dial-in">
        <h2>Gira hasta donde te duele</h2>
        <div className="v5-wheel">
          <div className="grip" ref={grip}>
            <div className="spin" ref={ring}>
              <Ring n={6} inner={77} gap={3.4} fill={(k) => k === i} />
              {stops.map((s, k) => <span key={s.id} className={k === i ? 'on' : ''} style={{ '--a': `${k * 60}deg` }}>{s.name}</span>)}
            </div>
          </div>
          <svg className="tip" viewBox="0 0 100 140" aria-hidden="true"><path d="M0 0 100 70 0 140Z" /></svg>
          <div className="v5-in" key={a.id} aria-live="polite">
            <h3>{a.name}</h3>
            <p>{a.treats}.</p>
            <ul>{a.signs.map((s) => <li key={s}>{s}</li>)}</ul>
            {d ? <Link to={`/equipo/${d.id}`}>{d.name}</Link>
              : <Ext href={wa(a.la ? `Hola, tengo una molestia en ${a.la}. ¿Con quién me recomiendan agendar?` : undefined)}>¿Con quién voy?</Ext>}
          </div>
        </div>
        <nav aria-label="Parte del cuerpo">{stops.map((s, k) => <Jump key={s.id} to={`v5-${s.id}`} aria-current={k === i || undefined}>{s.name}</Jump>)}</nav>
      </div>
    </section>
  );
}

function Months({ s }) {
  const ref = useSeen(.35);
  return (
    <article className="v5-months" ref={ref}>
      <div><Ring inner={76} gap={4} fill={(i) => i < s.months} style={{ '--n': s.months }} /><p><b>{s.months}</b> meses</p></div>
      <blockquote><h3>De {s.what.charAt(0).toLowerCase() + s.what.slice(1).replace('lCA', 'LCA')} a {s.back === 'CrossFit' ? s.back : s.back.toLowerCase()}</h3><p>{s.quote}</p><footer>{s.name}, {s.age} años</footer></blockquote>
    </article>
  );
}

const OPEN = [[8, 19], [9, 14], null];
const clock = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Tijuana', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { day: p.weekday === 'Sun' ? 2 : p.weekday === 'Sat' ? 1 : 0, h: +p.hour + +p.minute / 60 };
};
const say = (h) => `${h > 12 ? h - 12 : h} de la ${h < 12 ? 'mañana' : h < 19 ? 'tarde' : 'noche'}`;
function Clock() {
  const [now, setNow] = useState(clock), [day, setDay] = useState(now.day), o = OPEN[day], open = OPEN[now.day] && now.h >= OPEN[now.day][0] && now.h < OPEN[now.day][1];
  useEffect(() => { const t = setInterval(() => setNow(clock()), 30000); return () => clearInterval(t); }, []);
  return (
    <div className="v5-clock">
      <div className="face">
        <Ring inner={76} gap={4} fill={(i) => { if (!o) return false; const h = i < o[0] % 12 || (o[0] < 12 && i === 0) ? i + 12 : i; return (h >= o[0] && h < o[1]) || (h + 12 >= o[0] && h + 12 < o[1]); }}>
          <g className="nums">{[12, 3, 6, 9].map((n) => <text key={n} x={Math.sin(n * 30 * R) * 62} y={-Math.cos(n * 30 * R) * 62 + 5}>{n}</text>)}</g>
          <g className="hands"><path d="M0 8V-34" transform={`rotate(${now.h * 30})`} /><path d="M0 8V-50" transform={`rotate(${(now.h % 1) * 360})`} /><circle r="3.4" /></g>
        </Ring>
      </div>
      <div>
        <p className="v5-now">{open ? `Abierto ahora, hasta las ${say(OPEN[now.day][1])}` : 'Cerrado en este momento'}</p>
        <div className="v5-days" role="group" aria-label="Horario por día">{hours.map(([d, h], i) => <button key={d} type="button" aria-pressed={i === day} onClick={() => setDay(i)}><span>{d}</span><span>{h}</span></button>)}</div>
      </div>
    </div>
  );
}

export default function V5() {
  const step = useSeen(.3);
  return (
    <Shell id="v5">
      <Dial />
      <section className="v5-stories">
        <h2>Un año tiene doce piezas. Ellos no las necesitaron todas.</h2>
        {[...stories].sort((a, b) => a.months - b.months).map((s) => <Months key={s.name} s={s} />)}
      </section>
      <section className="v5-team" id="v5-equipo">
        <h2>Tres especialistas, un solo equipo</h2>
        <ul>{doctors.map((d, i) => (
          <li key={d.id}>
            <div className="lens"><Portrait doc={d} sizes="(min-width: 62rem) 36vw, 90vw" /><Ring inner={91} gap={3} fill={(n) => Math.floor(((n + 1) % 12) / 4) === i} /></div>
            <h3><Link to={`/equipo/${d.id}`}>{d.name}</Link></h3>
            <p>{d.specialty}</p><p>{d.stats[0].value} años de experiencia</p>
          </li>))}
        </ul>
      </section>
      <section className="v5-visit" ref={step}>
        <h2>Tu primera visita</h2>
        <ol>{visit.map(([t, x], k) => <li key={t}><Ring inner={62} gap={6} fill={(n) => n < (k + 1) * 4} /><h3>{t}</h3><p>{x}</p></li>)}</ol>
        <p className="v5-bring"><b>Trae contigo:</b> {bring.map((b) => b.charAt(0).toLowerCase() + b.slice(1)).join('; ')}.</p>
      </section>
      <section className="v5-end" id="v5-contacto">
        <Clock />
        <div className="v5-call">
          <a className="v5-tel" href={TEL}>{PHONE}</a>
          <p><Ext href={wa()}>Escribir por WhatsApp</Ext><a href={`mailto:${EMAIL}`}>{EMAIL}</a><Ext href={MAPS}>{ADDRESS}</Ext></p>
        </div>
      </section>
      <Colophon />
    </Shell>
  );
}
