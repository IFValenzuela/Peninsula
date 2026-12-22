import { useEffect, useRef, useState } from 'react';

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `draw(dt)` every frame while the element is near the screen */
export function useFrame(ref, draw) {
  const fn = useRef(draw);
  useEffect(() => { fn.current = draw; });
  useEffect(() => {
    let id = 0, last = 0, on = false;
    const tick = (t) => { if (!on) return; fn.current(Math.min(0.05, (t - last) / 1000 || 0.016), t / 1000); last = t; id = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === on) return;
      on = e.isIntersecting;
      if (on) id = requestAnimationFrame(tick); else cancelAnimationFrame(id);
    }, { rootMargin: '15% 0px' });
    io.observe(ref.current);
    return () => { on = false; cancelAnimationFrame(id); io.disconnect(); };
  }, [ref]);
}

/** 0 when the element's top reaches the top of the window, 1 when its end reaches the bottom */
export function progress(el) {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - innerHeight));
}

/** Adds `is-in` once, the first time the element is seen */
export function useSeen(threshold = 0.2) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.disconnect(); } }, { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

export function useMedia(query) {
  const [on, setOn] = useState(() => matchMedia(query).matches);
  useEffect(() => { const m = matchMedia(query); const f = () => setOn(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, [query]);
  return on;
}

/** Horizontal drag with inertia; returns a ref holding the live value */
export function useDrag(ref, { speed = 0.006, spring = 0, limit = Infinity } = {}) {
  const s = useRef({ v: 0, vel: 0, on: false });
  useEffect(() => {
    const el = ref.current; let x = 0;
    const down = (e) => { if (e.button) return; s.current.on = true; s.current.vel = 0; x = e.clientX; el.setPointerCapture(e.pointerId); };
    const move = (e) => { if (!s.current.on) return; const d = (e.clientX - x) * speed; x = e.clientX; s.current.v = clamp(s.current.v + d, -limit, limit); s.current.vel = d; };
    const up = () => { s.current.on = false; };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
  }, [ref, speed, limit]);
  const step = (dt) => { const d = s.current; if (!d.on) { d.v += d.vel; d.vel *= Math.exp(-4 * dt); d.v *= Math.exp(-spring * dt); } return d.v; };
  return [s, step];
}
