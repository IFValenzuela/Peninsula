# Península OC

Sitio de una clínica de ortopedia en Mexicali. React 19, Vite, Tailwind 4, react-router 7. En español de México.

- **Antes de tocar algo visual, lee `DESIGN.md` y respétalo.** Es la única fuente de diseño del proyecto. Si una skill de diseño lo contradice, gana `DESIGN.md`. No propongas otra dirección visual salvo que se pida.
- Teléfono, horario, dirección y el interruptor de testimonios: `src/data/clinic.js`. Médicos: `src/data/doctors.js`. Zonas y grados: `src/data/joints.js`. No repitas esos datos en componentes.
- No inventes datos médicos, cifras, cédulas ni testimonios.
- Enlaces internos con `TransitionLink`. `unstable_useTransitions={false}` en `main.jsx` es necesario para la transición; si actualizas react-router, revisa el nombre de esa propiedad.
- Verifica con `npm run lint`, `npm run build` y capturas a 1440 y 390 px.
