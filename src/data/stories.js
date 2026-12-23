// What patients said, in their own words. `before` and `line` are one sentence each, cut from `full`,
// the whole testimonial, kept here for the clinic's records. `photo` is the place they went back to,
// never the patient: free Pexels photos 1183986, 8688138, 32329622 and 841128.
export const stories = [
  {
    name: 'Laura Peña', age: 52, treatment: 'Reemplazo total de cadera',
    before: 'Caminar era una tortura.',
    line: 'Volví a recorrer los senderos de la sierra.',
    photo: { src: 'sendero', at: '50% 60%' },
    full: 'Caminar era una tortura. Después del reemplazo de cadera, volví a recorrer los senderos de la sierra. El equipo de Península OC me acompañó en cada paso de mi recuperación.',
  },
  {
    name: 'María Elena Cortés', age: 45, treatment: 'Reparación de manguito rotador',
    before: 'El dolor en mi hombro me impedía hasta levantar el brazo.',
    line: 'Hoy nado 3 km diarios sin dolor.',
    photo: { src: 'alberca', at: '80% 50%' },
    full: 'El dolor en mi hombro me impedía hasta levantar el brazo. La Dra. Herrera diseñó un plan integral que combinó cirugía mínimamente invasiva con rehabilitación deportiva. Hoy nado 3 km diarios sin dolor.',
  },
  {
    name: 'Alejandro Ruiz', age: 34, treatment: 'Reconstrucción de LCA',
    before: 'Pensé que no volvería a jugar.',
    line: 'A los 8 meses ya estaba de vuelta en la cancha.',
    photo: { src: 'cancha', at: '28% 50%' },
    full: 'Después de romperme el ligamento cruzado en un partido, pensé que no volvería a jugar. El Dr. Mendoza no solo reconstruyó mi rodilla, sino mi confianza. A los 8 meses ya estaba de vuelta en la cancha.',
  },
  {
    name: 'Fernando Castillo', age: 28, treatment: 'Hernia discal L4-L5',
    before: 'Mi espalda era mi punto débil.',
    line: 'En 4 meses volví a competir.',
    photo: { src: 'barra', at: '62% 50%' },
    full: 'Como atleta de CrossFit, mi espalda era mi punto débil. El Dr. Guzmán realizó una cirugía mínimamente invasiva que me cambió la vida. En 4 meses volví a competir y logré mi mejor marca personal.',
  },
];
