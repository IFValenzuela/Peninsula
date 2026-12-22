import { Link } from 'react-router-dom';
import { proposals } from './content';
import { asset } from './kit';

const about = {
  v1: 'Lo que ya tienes, terminado. La página te recibe con una pregunta: ¿qué te duele?',
  v2: 'Radiografías reales, en el azul de la clínica, te llevan por el cuerpo.',
  v3: 'La página se organiza alrededor de quien te va a atender.',
  v4: 'El camino del paciente, de la primera llamada a volver a lo suyo.',
  v5: 'Azul y letras muy grandes, como la buena señalización de un hospital.',
};

/** Review page: remove together with src/versions once a proposal is chosen */
export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <div className="wrap" style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
        <img src={asset('LogoWhite.png')} alt="Península OC" width="1600" height="339" style={{ height: '2.75rem', width: 'auto' }} />
        <h1 className="t-statement" style={{ margin: '2.5rem 0 3rem' }}>Cinco propuestas</h1>
        <ol className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-14">
          {proposals.map(([id, name], i) => (
            <li key={id}>
              <Link to={`/${id}`} className="group block">
                <img src={asset(`v/shot-${id}.webp`)} alt="" width="1440" height="900" className="w-full h-auto shadow-[0_24px_50px_-24px_rgba(10,30,60,.45)]" />
                <h2 className="t-card" style={{ marginTop: '1.25rem' }}>{i + 1}. {name}</h2>
                <p className="t-small text-ink-soft" style={{ marginTop: '.35rem', maxWidth: '36ch' }}>{about[id]}</p>
              </Link>
            </li>
          ))}
        </ol>
        <p style={{ marginTop: '4rem' }}><Link to="/" className="link-under">Ver la página actual</Link></p>
      </div>
    </div>
  );
}
