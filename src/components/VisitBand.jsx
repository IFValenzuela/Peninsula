import { ADDRESS, EMAIL, MAPS, PHONE, TEL, hours, whatsapp } from '../data/clinic';
import ActionButton from './ActionButton';
import './bands.css';

// Everything needed to call, write or arrive, beside the door people will be looking for
export default function VisitBand() {
  return (
    <section className="visit" id="contacto">
      <div className="visit-photo">
        <img
          src="/home/entrada-1200.webp" srcSet="/home/entrada-800.webp 800w, /home/entrada-1200.webp 1200w"
          sizes="(min-width: 62rem) 50vw, 100vw" width="1200" height="1131" loading="lazy"
          alt="Entrada de la clínica, con el número 1089 sobre la puerta de cristal"
        />
      </div>
      <div className="visit-text">
        <h2 className="t-section">¿Listo para recuperar tu vida activa?</h2>
        <div className="visit-actions">
          <ActionButton look="light" icon="call" label="Llamar ahora" detail={PHONE} href={TEL} />
          <ActionButton look="slate" icon="chat" label="Escribir por WhatsApp" detail="Te lleva al chat" href={whatsapp()} />
        </div>
        <dl>
          {hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}
        </dl>
        <p>{ADDRESS}<br /><a href={MAPS} target="_blank" rel="noopener noreferrer" className="link-under">Cómo llegar</a></p>
        <p><a href={`mailto:${EMAIL}`} className="link-under">{EMAIL}</a></p>
        <p><b>En tu primera visita</b> trae tus radiografías o resonancias, si ya tienes, y la lista de tus medicamentos.</p>
      </div>
    </section>
  );
}
