// Every testimonial on the site, here and in doctors.js, is invented for the design. Set to false once they
// are replaced by real ones, given with permission: it removes every "Testimonio de muestra" label.
export const PLACEHOLDER_STORIES = true;

// What patients said, in their own words. `line` is the one sentence the home page shows; `full` is the
// whole testimonial, told on /testimonios under `title`. When a patient gives a photo and their permission,
// add `photo: '/home/file.webp'` and `photoAlt`: it opens their story.
export const stories = [
  {
    name: 'Laura Peña', age: 52, treatment: 'Reemplazo total de cadera',
    title: 'Laura volvió a la sierra',
    line: 'Volví a recorrer los senderos de la sierra.',
    full: 'Caminar era una tortura. Después del reemplazo de cadera, volví a recorrer los senderos de la sierra. El equipo de Península\u00a0OC me acompañó en cada paso de mi recuperación.',
  },
  {
    name: 'María Elena Cortés', age: 45, treatment: 'Tendinitis de hombro',
    title: 'María Elena nada sin dolor',
    line: 'Hoy nado 3 km diarios sin dolor.',
    full: 'El dolor en mi hombro me impedía hasta levantar el brazo. La Dra. Herrera diseñó un plan integral con PRP y rehabilitación. Hoy nado 3 km diarios sin dolor.',
  },
  {
    name: 'Alejandro Ruiz', age: 34, treatment: 'Reconstrucción de LCA',
    title: 'Alejandro volvió a la cancha',
    line: 'A los 8 meses ya estaba de vuelta en la cancha.',
    full: 'Después de romperme el ligamento cruzado en un partido, pensé que no volvería a jugar. El Dr. Mendoza no solo reconstruyó mi rodilla, sino mi confianza. A los 8 meses ya estaba de vuelta en la cancha.',
  },
  {
    name: 'Fernando Castillo', age: 28, treatment: 'Hernia discal L4-L5',
    title: 'Fernando volvió a competir',
    line: 'En 4 meses volví a competir.',
    full: 'Como atleta de CrossFit, mi espalda era mi punto débil. El Dr. Guzmán realizó una cirugía mínimamente invasiva que me cambió la vida. En 4 meses volví a competir y logré mi mejor marca personal.',
  },
];
