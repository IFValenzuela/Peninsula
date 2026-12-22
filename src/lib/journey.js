import { joints } from '../data/joints';

// El recorrido es un solo movimiento de cámara: 20 cuadros entre una parada y la siguiente.
export const PER_STOP = 20;
export const STOPS = ['inicio', ...joints.map((j) => j.id)];
export const FRAMES = PER_STOP * (STOPS.length - 1) + 1;
export const FOCUS_X = 0.7; // el cuerpo queda a la derecha; en teléfono este punto lo centra

/** La cámara se detiene en cada parada: el scroll avanza parejo, la imagen acelera y frena. */
export function settle(p) {
  const i = Math.min(Math.floor(p), STOPS.length - 2);
  const f = Math.min(Math.max((p - i - 0.16) / 0.68, 0), 1);
  return i + f * f * f * (f * (f * 6 - 15) + 10);
}

/** Carga los cuadros de lo general a lo fino, para que el movimiento exista desde el primer segundo. */
export function loadFrames(onLoad, step) {
  const frames = new Array(FRAMES);
  let live = true;
  const seen = new Set();
  const queue = [];
  for (const s of [PER_STOP, 10, 5, step]) {
    for (let i = 0; i < FRAMES; i += s) if (!seen.has(i)) { seen.add(i); queue.push(i); }
  }
  const next = () => {
    const i = queue.shift();
    if (i === undefined || !live) return;
    const img = new Image();
    img.src = `/journey/${String(i).padStart(3, '0')}.webp`;
    img.decode().then(() => { if (live) { frames[i] = img; onLoad(i); } }, () => {}).finally(next);
  };
  for (let k = 0; k < 6; k += 1) next();
  return { frames, stop: () => { live = false; } };
}

export function nearest(frames, at) {
  const i = Math.round(at);
  for (let d = 0; d < FRAMES; d += 1) {
    if (frames[i - d]) return frames[i - d];
    if (frames[i + d]) return frames[i + d];
  }
  return null;
}
