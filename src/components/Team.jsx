import Link from './TransitionLink';
import Portrait from './Portrait';
import { doctorsAZ } from '../data/doctors';

// Los tres al mismo tamaño y en orden alfabético por apellido
export default function Team({ heading = 'h3' }) {
  const H = heading;
  return (
    <div className="team">
      {doctorsAZ.map((d) => (
        <Link key={d.id} to={`/equipo/${d.id}`} doctor={d.id} className="doctor-card" data-rise>
          <Portrait doctor={d} sizes="(min-width: 64rem) 31vw, (min-width: 40rem) 46vw, 92vw" />
          <div className="doctor-card-text on-dark">
            <H className="t-h3">{d.name}</H>
            <p className="mt-1 text-ash">{d.specialty}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
