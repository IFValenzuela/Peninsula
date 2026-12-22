import { waLink } from '../data/clinic';
import { WhatsAppIcon } from './Icons';

// Una sola acción principal con un solo nombre en todo el sitio
export default function BookButton({ message, className = 'btn-blue', label = 'Agendar por WhatsApp' }) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
      <WhatsAppIcon />
      {label}
    </a>
  );
}
