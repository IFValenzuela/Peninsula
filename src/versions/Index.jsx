import { Link } from 'react-router-dom';
import { proposals } from './content';
import { asset } from './kit/hooks';
import './kit/index.css';

const about = {
  v1: 'Un esqueleto humano real, en 3D. Bajas y la cámara recorre rodilla, cadera, columna, hombro y pie. Lo puedes girar.',
  v2: 'La península en relieve, hecha con su elevación real. El vuelo sube por la sierra y aterriza en Mexicali.',
  v3: 'Movimiento humano grabado de verdad. Quien cojea termina caminando derecho.',
  v4: 'Manos y cuerpos de mármol, en blanco y azul, como en una sala de museo.',
  v5: 'El anillo de tu logotipo hace todo: señala dónde duele, cuenta los meses y da la hora.',
};

/** Review page: remove together with src/versions once a proposal is chosen */
export default function Index() {
  return (
    <main className="vx">
      <header><img src={asset('LogoWhite.png')} alt="Península OC" width="1600" height="339" /><h1>Cinco propuestas nuevas, con tu portada tal como está</h1></header>
      <ol>{proposals.map(([id, name], i) => (
        <li key={id}><Link to={`/${id}`}>
          <img src={asset(`v/shot-${id}.webp`)} alt="" width="1600" height="900" loading={i ? 'lazy' : 'eager'} />
          <div><h2>{i + 1}. {name}</h2><p>{about[id]}</p></div>
        </Link></li>))}
      </ol>
      <p><Link to="/" className="link-under">Ver la página actual</Link></p>
    </main>
  );
}
