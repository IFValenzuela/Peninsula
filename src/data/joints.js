// Zonas que atiende la clínica, en el orden en que las recorre la cámara de la portada
// (de arriba hacia abajo). Cada id tiene su imagen en public/img/zona-<id>-*.webp.
// Un médico de la clínica debe revisar y aprobar estos textos.
export const joints = [
  {
    id: 'hombro', name: 'Hombro',
    feels: 'Cuesta levantar el brazo, dormir de ese lado o cargar algo.',
    conditions: [
      { name: 'Manguito rotador', gloss: 'Los tendones que mueven el hombro.' },
      { name: 'Luxaciones' },
      { name: 'Tendinitis' },
    ],
    signals: ['No puedes separar el brazo del cuerpo', 'Quedó deformado o muy hinchado después de un golpe', 'El dolor sigue después de 2 a 4 semanas'],
    doctorId: 'ana-sofia-herrera',
  },
  {
    id: 'columna', name: 'Columna',
    feels: 'El dolor se queda en la espalda o baja por la pierna.',
    conditions: [
      { name: 'Hernia discal', gloss: 'Un disco se sale de su lugar y puede presionar un nervio.' },
      { name: 'Estenosis', gloss: 'El canal de la columna se estrecha y aprieta los nervios.' },
      { name: 'Dolor crónico' },
    ],
    signals: ['El dolor no mejora después de unas semanas', 'Empeora de noche o al toser', 'Empezó de golpe y va en aumento'],
    doctorId: 'roberto-guzman-perez',
  },
  {
    id: 'cadera', name: 'Cadera',
    feels: 'Molesta al caminar, al subirte al coche o al ponerte los zapatos.',
    conditions: [{ name: 'Reemplazo articular' }, { name: 'Fracturas' }],
    signals: ['El dolor no te deja dormir o hacer tu día', 'Amaneces con rigidez por más de 30 minutos', 'La sientes hinchada y caliente'],
    doctorId: null,
  },
  {
    id: 'rodilla', name: 'Rodilla',
    feels: 'Duele en las escaleras, se hincha o se te va al caminar.',
    conditions: [
      { name: 'Ligamentos' },
      { name: 'Menisco', gloss: 'El cojín entre los huesos de la rodilla.' },
      { name: 'Cartílago' },
    ],
    signals: ['Se traba o se te va al caminar', 'No puedes apoyar la pierna', 'Está muy hinchada o cambió de forma'],
    doctorId: 'carlos-mendoza-rivera',
  },
  {
    id: 'tobillo', name: 'Pie y tobillo',
    feels: 'Una torcedura que no termina de sanar o dolor al dar el primer paso.',
    conditions: [
      { name: 'Esguinces' },
      { name: 'Fascitis plantar', gloss: 'Dolor en la planta del pie, cerca del talón.' },
      { name: 'Fracturas' },
    ],
    signals: ['No puedes apoyar el pie', 'Oíste un crujido al lastimarte', 'La hinchazón no baja en 2 o 3 días'],
    doctorId: null,
  },
]
