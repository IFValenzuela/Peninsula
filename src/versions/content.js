import { doctors as team } from '../data/doctors';

// Everything the five proposals share. Facts come from src/data/doctors.js and the existing pages.
export const PHONE = '686 551 0099';
export const TEL = 'tel:6865510099';
export const EMAIL = 'recepcion.peninsulaoc@gmail.com';
export const ADDRESS = 'Av. Reforma #1089, esq. Calle C, Mexicali, B.C.';
export const MAPS = 'https://maps.google.com/?q=Av+Reforma+1089+Mexicali+Mexico';
export const wa = (text = 'Hola, me gustaría agendar una cita en Península OC.') =>
  `https://wa.me/526865510099?text=${encodeURIComponent(text)}`;

export const hours = [
  ['Lunes a viernes', '8:00 a 19:00'],
  ['Sábado', '9:00 a 14:00'],
  ['Domingo', 'Cerrado'],
];

export const nav = [
  ['Especialidades', '/especialidades'],
  ['Nuestro equipo', '/equipo'],
  ['Testimonios', '/testimonios'],
  ['Contacto', '/contacto'],
];

// Stand-in photos until the clinic supplies its own portraits
const photos = {
  'carlos-mendoza-rivera': 'docm',
  'ana-sofia-herrera': 'docf',
  'roberto-guzman-perez': 'surgeon',
};
export const doctors = team.map((d) => ({ ...d, photo: photos[d.id], short: `${d.title} ${d.surnames}` }));
export const doctorById = (id) => doctors.find((d) => d.id === id);

// `doctor` is set only where doctors.js backs the match; the rest are routed by reception
export const areas = [
  {
    id: 'rodilla', name: 'Rodilla', la: 'la rodilla', photo: 'knee', rx: 'knee', doctor: 'carlos-mendoza-rivera',
    treats: 'Ligamentos, menisco y cartílago',
    signs: ['Duele al subir o bajar escaleras', 'Se hincha o se traba', 'Sientes que se te va'],
    alt: 'Especialista revisando la rodilla de un paciente recostado',
  },
  {
    id: 'hombro', name: 'Hombro', la: 'el hombro', photo: 'band', rx: 'shoulder', doctor: 'ana-sofia-herrera',
    treats: 'Manguito rotador, luxaciones y tendinitis',
    signs: ['Te cuesta levantar el brazo', 'Duele al dormir de ese lado', 'Se ha salido de su lugar'],
    alt: 'Terapeuta guiando un ejercicio de brazo con banda elástica',
  },
  {
    id: 'cadera', name: 'Cadera', la: 'la cadera', photo: 'path', rx: 'hip', doctor: null,
    treats: 'Reemplazo articular y fracturas',
    signs: ['Duele en la ingle al caminar', 'Te cuesta ponerte los zapatos', 'Tuviste una caída'],
    alt: 'Pareja mayor caminando de la mano por un sendero',
  },
  {
    id: 'columna', name: 'Columna', la: 'la espalda', photo: 'backhands', rx: 'spine', doctor: 'roberto-guzman-perez',
    treats: 'Hernias discales, estenosis y dolor crónico',
    signs: ['El dolor baja por la pierna', 'Hormigueo o adormecimiento', 'No aguantas mucho tiempo de pie'],
    alt: 'Manos de un terapeuta sobre la espalda de un paciente',
  },
  {
    id: 'pie', name: 'Pie y tobillo', la: 'el pie', photo: 'stairs', rx: 'foot', doctor: null,
    treats: 'Esguinces, fascitis plantar y fracturas',
    signs: ['Duele el talón al levantarte', 'El tobillo se dobla con facilidad', 'Sigue hinchado tras un golpe'],
    alt: 'Pies subiendo una escalera de piedra',
  },
];

export const stories = [
  { name: 'Laura Peña', age: 52, what: 'Reemplazo total de cadera', months: 5, back: 'Senderismo', quote: 'Caminar era una tortura. Después del reemplazo de cadera, volví a recorrer los senderos de la sierra. El equipo de Península OC me acompañó en cada paso de mi recuperación.' },
  { name: 'María Elena Cortés', age: 45, what: 'Manguito rotador', months: 6, back: 'Natación', quote: 'El dolor en mi hombro me impedía hasta levantar el brazo. La Dra. Herrera diseñó un plan integral que combinó cirugía mínimamente invasiva con rehabilitación deportiva. Hoy nado 3 km diarios sin dolor.' },
  { name: 'Alejandro Ruiz', age: 34, what: 'Reconstrucción de LCA', months: 8, back: 'Fútbol', quote: 'El Dr. Mendoza no solo reconstruyó mi rodilla, sino mi confianza. A los 8 meses ya estaba de vuelta en la cancha.' },
  { name: 'Fernando Castillo', age: 28, what: 'Hernia discal L4-L5', months: 4, back: 'CrossFit', quote: 'Como atleta de CrossFit, mi espalda era mi punto débil. El Dr. Guzmán realizó una cirugía mínimamente invasiva que me cambió la vida.' },
];

export const visit = [
  ['Llámanos o escríbenos', 'Cuéntanos qué te duele y desde cuándo. Te decimos con qué especialista ir.'],
  ['Te revisamos con calma', 'El especialista te escucha, te examina y revisa los estudios que ya tengas.'],
  ['Sales con un plan claro', 'Te explicamos qué tienes y qué opciones hay, con palabras sencillas.'],
];

export const bring = ['Radiografías o resonancias que ya tengas', 'La lista de tus medicamentos', 'Ropa cómoda, fácil de mover', 'A alguien de confianza, si quieres'];

export const proposals = [
  ['v1', 'Recepción'],
  ['v2', 'Radiografía'],
  ['v3', 'Tus doctores'],
  ['v4', 'El camino'],
  ['v5', 'Señales'],
];
