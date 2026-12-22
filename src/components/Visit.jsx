import BookButton from './BookButton';
import { clinic } from '../data/clinic';

const WIDTHS = [800, 1400, 2000, 3000];

export function Hours({ className = '' }) {
  return (
    <dl className={`grid grid-cols-[auto_1fr] content-start gap-x-6 gap-y-1 ${className}`}>
      {clinic.hours.map((h) => (
        <div key={h.days} className="contents"><dt>{h.days}</dt><dd>{h.time}</dd></div>
      ))}
    </dl>
  );
}

export function Facade({ sizes, className = '', ...rest }) {
  return (
    <img
      src="/img/fachada-1400.webp" srcSet={WIDTHS.map((w) => `/img/fachada-${w}.webp ${w}w`).join(', ')}
      sizes={sizes} width="3000" height="3000" loading="lazy" className={className} {...rest}
      alt="Entrada de Península OC en Av. Reforma 1089, con un médico de la clínica en la puerta"
    />
  );
}

// Cierre de cada página: la clínica real y cómo llegar a ella
export default function Visit({ title = 'Estamos en Reforma y Calle C', lead, message }) {
  return (
    <section className="visit" aria-labelledby="visita">
      <div className="visit-photo"><Facade sizes="(min-width: 64rem) 96vw, 170vw" data-drift="" /></div>
      <div className="visit-card on-dark" data-rise>
        <h2 id="visita" className="t-h2">{title}</h2>
        {lead && <p className="mt-4 text-ash">{lead}</p>}
        <Hours className="mt-7" />
        <address className="mt-5 not-italic">{clinic.address.join(' ')}</address>
        <a href={clinic.map} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-block">Cómo llegar</a>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <BookButton className="btn-white" message={message} />
          <a href={clinic.tel} className="link">Llamar al {clinic.phone}</a>
        </div>
      </div>
    </section>
  );
}
