import * as THREE from 'three';
import { clamp, lerp, smooth } from './hooks';

// Real bones: BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Millimetres, z up, front is -y.
const PIVOT = { hipR: [-88, -72, 812], kneeR: [-74, -78, 388], hipL: [88, -72, 812], kneeL: [74, -78, 388], shoulderR: [-162, -58, 1312], elbowR: [-214, -78, 1044], shoulderL: [162, -58, 1312], elbowL: [214, -78, 1044] };
const UP = new THREE.Vector3(0, 1, 0);
PIVOT.patR = PIVOT.kneeR;
export const v3 = (p) => new THREE.Vector3(p[0] / 100, p[2] / 100, -p[1] / 100);

const vert = `
  attribute vec4 position4; attribute vec4 normal4;
  varying vec3 vN; varying vec3 vP; varying vec3 vM; varying float vA;
  void main() {
    vec4 w = modelMatrix * vec4(position4.xyz / 1600., 1.); vP = w.xyz; vM = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal4.xyz); vA = normal4.w; gl_Position = projectionMatrix * viewMatrix * w; }`;
const frag = `
  uniform vec3 uBg, uTint, uHot, uKey; uniform float uHotR, uNear, uFar, uFade;
  varying vec3 vN; varying vec3 vP; varying vec3 vM; varying float vA;
  void main() {
    vec3 n = normalize(vN), v = normalize(cameraPosition - vP); n = normalize(n - min(dot(n, v), 0.) * 1.02 * v);
    float ao = clamp(vA, 0., 1.);
    float key = clamp(dot(n, uKey) * .72 + .28, 0., 1.), sky = n.y * .5 + .5;
    vec3 h = normalize(uKey + v); float spec = pow(clamp(dot(n, h), 0., 1.), 46.) * .22;
    float rim = pow(1. - clamp(dot(n, v), 0., 1.), 3.);
    vec3 base = uTint;
    float hot = smoothstep(uHotR, uHotR * .35, distance(vM, uHot)); base = mix(base, vec3(.33, .60, .86), hot * .55);
    vec3 deep = vec3(.10, .23, .40);
    vec3 col = base * (key * vec3(1.02, 1.01, .99) * .80 + sky * vec3(.80, .90, 1.) * .30);
    col = mix(deep * base, col, pow(ao, 1.15) * .92 + .08);
    col += spec * ao + rim * vec3(.55, .72, .90) * .22 * ao;
    float d = distance(cameraPosition, vP); col = mix(col, uBg, smoothstep(uNear, uFar, d) * .93);
    gl_FragColor = vec4(mix(uBg, col, uFade), 1.);
    #include <colorspace_fragment>
  }`;

export async function loadSkeleton(url) {
  const buf = await (await fetch(url)).arrayBuffer();
  const n = new DataView(buf).getUint32(0, true), off = 4 + n;
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
  const mk = {};
  for (const h of head) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position4', new THREE.BufferAttribute(new Int16Array(buf, off + h.p, h.v * 4), 4));
    g.setAttribute('normal4', new THREE.BufferAttribute(new Int8Array(buf, off + h.n, h.v * 4), 4, true));
    g.setIndex(new THREE.BufferAttribute(h.w === 4 ? new Uint32Array(buf, off + h.x, h.i) : new Uint16Array(buf, off + h.x, h.i), 1));
    mk[h.name] = g;
  }
  return mk;
}

export class Skeleton {
  constructor(canvas, geos, bg) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.setClearColor(bg); this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(26, 1, 0.5, 120);
    const col = new THREE.Color(bg);
    this.u = { uBg: { value: col }, uHot: { value: new THREE.Vector3(0, -50, 0) }, uHotR: { value: 1 }, uNear: { value: 20 }, uFar: { value: 60 }, uFade: { value: 0 }, uKey: { value: new THREE.Vector3(-0.55, 0.62, 0.56).normalize() } };
    const mat = (tint) => new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, side: THREE.DoubleSide, uniforms: { ...this.u, uTint: { value: new THREE.Color(...tint) } } });
    const bone = mat([0.97, 0.965, 0.95]), soft = mat([0.36, 0.61, 0.86]);
    this.body = new THREE.Group(); this.scene.add(this.body);
    const inner = new THREE.Group(); inner.rotation.x = -Math.PI / 2; this.body.add(inner);
    const add = (parent, name, m, at = [0, 0, 0]) => { const k = new THREE.Mesh(geos[name], m); k.frustumCulled = false; k.position.set(-at[0] / 100, -at[1] / 100, -at[2] / 100); parent.add(k); };
    const joint = (parent, p, from = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set((p[0] - from[0]) / 100, (p[1] - from[1]) / 100, (p[2] - from[2]) / 100); parent.add(g); return g; };
    add(inner, 'core', bone); add(inner, 'core_s', soft); this.j = {};
    for (const s of ['R', 'L']) {
      const hip = this.j[`hip${s}`] = joint(inner, PIVOT[`hip${s}`]); add(hip, `thigh${s}`, bone, PIVOT[`hip${s}`]);
      const knee = this.j[`knee${s}`] = joint(hip, PIVOT[`knee${s}`], PIVOT[`hip${s}`]); add(knee, `shin${s}`, bone, PIVOT[`knee${s}`]);
      const pat = this.j[`pat${s}`] = joint(hip, PIVOT[`knee${s}`], PIVOT[`hip${s}`]); add(pat, `pat${s}`, bone, PIVOT[`knee${s}`]);
      const sh = this.j[`shoulder${s}`] = joint(inner, PIVOT[`shoulder${s}`]); add(sh, `arm${s}`, bone, PIVOT[`shoulder${s}`]);
      const el = this.j[`elbow${s}`] = joint(sh, PIVOT[`elbow${s}`], PIVOT[`shoulder${s}`]); add(el, `fore${s}`, bone, PIVOT[`elbow${s}`]);
    }
    this.pos = new THREE.Vector3(); this.tgt = new THREE.Vector3(); this.tmp = new THREE.Vector3(); this.fade = 0;
  }

  size(w, h) { this.w = w; this.h = h; this.r.setPixelRatio(Math.min(devicePixelRatio, w > 1600 ? 1.5 : 2)); this.r.setSize(w, h, false); }

  /** a: angles in radians */
  pose({ hip = 0, knee = 0, arm = 0, elbow = 0 }) {
    this.j.hipR.rotation.x = -hip; this.j.kneeR.rotation.x = knee; this.j.patR.rotation.x = knee * 0.62;
    this.j.shoulderR.rotation.y = arm; this.j.elbowR.rotation.x = -elbow;
  }

  /** Blend between two shots: {at, dist, az, el, side, up, hot, hotR} */
  shot(a, b, t, drag, wide) {
    const f = (k, d = 0) => lerp(a[k] ?? d, b[k] ?? d, t);
    const az = f('az') + drag, el = f('el'), at = this.tgt.lerpVectors(v3(a.at), v3(b.at), t);
    let dist = f('dist') * (1 + 0.16 * Math.sin(Math.PI * t) * (a === b ? 0 : 1));
    const asp = this.w / this.h; if (!wide) dist *= clamp(0.98 / asp, 1, 1.75);
    this.cam.position.set(at.x + Math.sin(az) * Math.cos(el) * dist, at.y + Math.sin(el) * dist, at.z + Math.cos(az) * Math.cos(el) * dist);
    this.cam.lookAt(at); this.cam.aspect = asp;
    this.u.uKey.value.set(-0.62, 0.66, 0.52).normalize().applyAxisAngle(UP, az); // the lamp follows the camera
    const sx = wide ? -f('side', 0.2) * this.w : 0, sy = wide ? 0 : f('up', 0.2) * this.h;
    this.cam.setViewOffset(this.w, this.h, sx, sy, this.w, this.h);
    this.u.uNear.value = dist * 1.02; this.u.uFar.value = dist * 1.02 + lerp(a.depth ?? 9, b.depth ?? 9, t);
    this.u.uHot.value.lerpVectors(v3(a.hot ?? a.at), v3(b.hot ?? b.at), t); this.u.uHotR.value = Math.max(0.01, f('hotR'));
  }

  project(p) {
    const q = this.tmp.copy(p).project(this.cam);
    return [(q.x * 0.5 + 0.5) * this.w, (-q.y * 0.5 + 0.5) * this.h];
  }

  /** Millimetre point on a moving part, in world units */
  point(part, p) {
    const g = part ? this.j[part] : this.body.children[0], o = part ? PIVOT[part] : [0, 0, 0];
    return new THREE.Vector3((p[0] - o[0]) / 100, (p[1] - o[1]) / 100, (p[2] - o[2]) / 100).applyMatrix4(g.matrixWorld);
  }

  render(dt) { this.fade = clamp(this.fade + dt * 1.1); this.u.uFade.value = smooth(0, 1, this.fade); this.r.render(this.scene, this.cam); }
  dispose() { this.r.dispose(); }
}
