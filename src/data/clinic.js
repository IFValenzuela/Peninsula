// Datos de la clínica. Es el ÚNICO lugar donde viven teléfono, horario y dirección:
// si algo cambia, se cambia aquí y se actualiza en todo el sitio.
export const clinic = {
  name: 'Península OC',
  phone: '686 551 0099',
  tel: 'tel:+526865510099',
  whatsapp: '526865510099',
  email: 'recepcion.peninsulaoc@gmail.com',
  address: ['Av. Reforma 1089,', 'esquina con Calle C,', 'Mexicali, B. C.'],
  map: 'https://maps.google.com/?q=Av+Reforma+1089+Mexicali+Mexico',
  // Tomado del rótulo de la puerta (foto de la fachada). POR CONFIRMAR con recepción.
  hours: [
    { days: 'Lunes a viernes', time: '9 a. m. a 8 p. m.' },
    { days: 'Sábado', time: '10 a. m. a 4 p. m.' },
    { days: 'Domingo', time: 'Cerrado' },
  ],
}

// Ponlo en false para quitar los testimonios de todo el sitio (inicio, perfiles, menú y página).
export const SHOW_TESTIMONIALS = true

export const waLink = (message = 'Hola, quiero agendar una cita en Península OC.') =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`
