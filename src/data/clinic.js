// Contact facts used across the site. Hours as lettered on the clinic door.
export const PHONE = '686 551 0099';
export const TEL = 'tel:6865510099';
export const EMAIL = 'recepcion.peninsulaoc@gmail.com';
export const ADDRESS = 'Av. Reforma #1089, esq.\u00a0Calle\u00a0C, Mexicali, B.C.';
export const MAPS = 'https://maps.google.com/?q=Av+Reforma+1089+Mexicali+Mexico';

export const hours = [
  ['Lunes a viernes', '9:00 AM a 8:00 PM'],
  ['Sábado', '10:00 AM a 4:00 PM'],
  ['Domingo', 'Cerrado'],
];

export const whatsapp = (text = 'Hola, me gustaría agendar una cita en Península OC.') =>
  `https://wa.me/526865510099?text=${encodeURIComponent(text)}`;

// The pages there are, doctors first: header, menu and footer all read this list
export const pages = [
  { label: 'Nuestro equipo', to: '/equipo' },
  { label: 'Especialidades', to: '/especialidades' },
  { label: 'Testimonios', to: '/testimonios' },
  { label: 'Contacto', to: '/contacto' },
];

// Names must match the areas in TriageWidget.jsx: the menu opens one of them on /especialidades
export const zones = ['Rodilla', 'Hombro', 'Cadera', 'Columna', 'Pie y tobillo'];
