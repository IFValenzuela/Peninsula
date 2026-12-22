import { ADDRESS, EMAIL, MAPS, PHONE, TEL, hours, whatsapp } from '../data/clinic';
import ActionButton from './ActionButton';
import './bands.css';

// Everything needed to call, write or arrive, beside the door people will be looking for.
// `page`: the same band opens /contacto, where it carries the page title and the email.
export default function VisitBand({ page = false }) {
  const Title = page ? 'h1' : 'h2';
  return (
    <section className={`visit ${page ? 'visit-page' : ''}`} id="contacto">
      <div className="visit-photo">
        <img
          src="/home/entrada-1200.webp" srcSet="/home/entrada-800.webp 800w, /home/entrada-1200.webp 1200w"
          sizes="(min-width: 48rem) 50vw, 100vw" width="1200" height="1131" loading={page ? 'eager' : 'lazy'}
          alt="Entrada de la clínica, con el número 1089 sobre la puerta de cristal"
        />
      </div>
      <div className="visit-text">
        <Title className="t-section">{page ? 'Agenda tu cita' : '¿Listo para recuperar tu vida activa?'}</Title>
        <div className="visit-actions">
          <ActionButton icon="call" label="Llamar ahora" detail={PHONE} href={TEL} />
          <ActionButton look={page ? 'light' : 'soft'} icon="chat" label="WhatsApp" detail="Te lleva al chat" href={whatsapp()} />
        </div>
        <dl>
          {hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}
        </dl>
        <p>{ADDRESS}<br /><a href={MAPS} target="_blank" rel="noopener noreferrer" className="link-under">Cómo llegar</a></p>
        {page && <p><a href={`mailto:${EMAIL}`} className="link-under">{EMAIL}</a></p>}
      </div>
    </section>
  );
}
