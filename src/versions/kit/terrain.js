import * as THREE from 'three';
import { clamp, lerp } from './hooks';

// Baja California from public elevation tiles (Terrarium), shaded in advance. 100 px of the relief = 1 unit.
const W = 33.5, H = 44.73, GX = 420, GY = 561;
const tile = (lon, lat) => [(lon + 180) / 360 * 512, (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * 512];
export const geo = (lon, lat, y = 0) => { const [x, z] = tile(lon, lat); return new THREE.Vector3((x - 88.17778) * 2.56 - W / 2, y, (z - 205.97885) * 2.56 - H / 2); };

const common = `
  uniform vec3 uSky, uDeep; uniform float uNear, uFar, uFade; varying vec3 vP;
  vec3 beyond() { float k = smoothstep(-1., 14., vP.x * .55 - vP.z * .83); return mix(mix(uDeep, vec3(.045, .17, .40), smoothstep(0., .5, k)), uSky, smoothstep(.35, 1., k)); }
  vec3 air(vec3 c) {
    float t = smoothstep(uNear, uFar, distance(cameraPosition, vP));
    c = mix(c, vec3(.17, .42, .70) * (.55 + .9 * c), smoothstep(0., .6, t) * .55); // distance turns blue before it turns to sky
    return mix(uDeep, mix(c, uSky, smoothstep(.45, 1., t)), uFade); }`;

export class Terrain {
  constructor(canvas, tex, data) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1, 0.5, 400);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = r.capabilities.getMaxAnisotropy(); tex.generateMipmaps = true;
    const u = this.u = { uMap: { value: tex }, uSky: { value: new THREE.Color('#d5e3f0') }, uDeep: { value: new THREE.Color('#0a3563') }, uNear: { value: 40 }, uFar: { value: 120 }, uFade: { value: 0 } };
    r.setClearColor('#d5e3f0');
    const g = new THREE.PlaneGeometry(W, H, GX - 1, GY - 1); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, data[i] / 400 / 100 * 1.25);
    const vs = 'varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
    this.scene.add(new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: `${common} uniform sampler2D uMap; varying vec2 vUv;
      void main() { vec3 c = texture2D(uMap, vUv).rgb; vec2 e = min(vUv, 1. - vUv); float k = smoothstep(0., .12, min(e.x, e.y)); gl_FragColor = vec4(air(mix(beyond(), c, k)), 1.); #include <colorspace_fragment>
      }`.replace('#include', '\n#include') })));
    const far = new THREE.PlaneGeometry(500, 500); far.rotateX(-Math.PI / 2); far.translate(0, -0.02, 0);
    this.scene.add(new THREE.Mesh(far, new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `${common}
      void main() { gl_FragColor = vec4(air(beyond()), 1.);\n#include <colorspace_fragment>\n}` })));
    this.tgt = new THREE.Vector3(); this.tmp = new THREE.Vector3();
  }

  static async load(canvas, asset, small) {
    const [tex, buf] = await Promise.all([new THREE.TextureLoader().loadAsync(asset(small ? 'v/baja-s.webp' : 'v/baja.webp')), fetch(asset('v/baja.bin')).then((r) => r.arrayBuffer())]);
    return new Terrain(canvas, tex, new Uint16Array(buf));
  }

  size(w, h) { this.w = w; this.h = h; this.r.setPixelRatio(Math.min(devicePixelRatio, w > 1600 ? 1.5 : 2)); this.r.setSize(w, h, false); }

  /** Shots: {at: Vector3, dist, az, el, side, up} */
  shot(a, b, t, wide, dx = 0, dy = 0) {
    const f = (k) => lerp(a[k] ?? 0, b[k] ?? 0, t), at = this.tgt.lerpVectors(a.at, b.at, t), asp = this.w / this.h;
    const az = f('az') + dx, el = f('el') + dy, dist = Math.exp(lerp(Math.log(a.dist), Math.log(b.dist), t)) * (wide ? clamp(1.5 / asp, 1, 1.3) : lerp(a.narrow ?? 1.28, b.narrow ?? 1.28, t));
    this.cam.position.set(at.x + Math.sin(az) * Math.cos(el) * dist, at.y + Math.sin(el) * dist, at.z + Math.cos(az) * Math.cos(el) * dist);
    this.cam.lookAt(at); this.cam.aspect = asp;
    this.cam.setViewOffset(this.w, this.h, wide ? -f('side') * this.w : 0, wide ? 0 : f('up') * this.h, this.w, this.h);
    this.u.uNear.value = dist * f('n'); this.u.uFar.value = dist * f('f');
  }

  project(p) { const q = this.tmp.copy(p).project(this.cam); return [(q.x * 0.5 + 0.5) * this.w, (-q.y * 0.5 + 0.5) * this.h]; }
  render(dt) { this.u.uFade.value = clamp(this.u.uFade.value + dt * 0.9); this.r.render(this.scene, this.cam); }
  dispose() { this.r.dispose(); }
}
