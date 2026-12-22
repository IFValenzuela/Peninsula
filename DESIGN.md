# Península OC: diseño

**La idea en una frase:** la portada es la consulta. Dices dónde te duele y la cámara entra a esa parte del cuerpo.

Un cuerpo de cristal con el esqueleto real adentro, iluminado como en un estudio de foto. Todo lo demás (retratos, fachada, menú) vive en esa misma luz azul.

## Lo que ya se rechazó
- **Paneles de color plano** (azul parejo, negro parejo, blanco parejo) y formas geométricas dibujadas a mano. Se ve hecho en Paint. Toda superficie lleva foto, render o luz (degradado del estudio).
- Velo gris parejo sobre las fotos. Si el texto necesita contraste, la sombra nace del lado del texto y se pierde antes del sujeto.

## Color
| Token | Hex | Uso |
|---|---|---|
| `ink` | `#07131D` | Texto y superficies oscuras |
| `--night` | degradado | Fondo de estudio: `#1D4A68` a `#07131D` |
| `mist` | `#EDF2F6` | Base clara, siempre con luz encima (`body::before`, `.sheet`) |
| `blue` | `#5295C2` | Azul exacto del logo. Botón principal sobre claro |
| `soft` / `ash` | `#4C5A66` / `#B4C4D1` | Texto secundario sobre claro / sobre oscuro |

- Botón principal: azul con texto tinta sobre claro (`btn-blue`), blanco sobre oscuro (`btn-white`). Nunca botones azul marino ni texto blanco sobre el azul.
- Vidrio (`--glass`) solo para lo que flota: menú, selector de zonas, tarjeta sobre la fachada, barra del teléfono.

## Forma
Superficies con `--radius` (20 a 32 px) y separadas de la orilla por `--inset`. Botones y selector: cápsula. Campos: 16 px. No mezclar otros radios.

## Tipografía
Una familia: **Zalando Sans** (variable, `public/fonts`). Pesos 400, 500 y 600. Roles en `src/index.css`: `t-mega` (solo portada), `t-display`, `t-h2`, `t-h3`, `t-h4`, `t-quote`, `t-lead`, `t-small`.
- Texto base 18 px, nada por debajo de 16 px: muchos pacientes son mayores.
- **Nunca `tabular-nums`**: en esta fuente cambia a un diseño monoespaciado.

## La portada (`Journey`)
101 cuadros en `public/journey` + una imagen nítida por parada en `public/img/zona-*`. Se generan con `scripts/render_body.py`.
- El scroll avanza parejo; la cámara acelera y frena (`settle` en `src/lib/journey.js`).
- Los botones de zona llevan directo a la parada. Con movimiento reducido no hay recorrido: solo cambia la imagen.
- Para agregar una zona: `STOPS` en el script, `src/data/joints.js` en el mismo orden, y volver a renderizar.

## Imágenes
- Los renders son ilustración anatómica, no pacientes. La atribución a BodyParts3D (CC BY 4.0) en el pie es obligatoria.
- Retratos: recorte sobre el fondo de estudio, mismo encuadre y tamaño, orden alfabético. Nadie destaca sobre otro. Se generan con `scripts/build_images.py`.
- La fachada es la foto real de la clínica. No sustituirla por una de banco.

## Movimiento
GSAP con ScrollTrigger (`src/lib/gsap.js`) y tres gestos para todo el sitio (`src/hooks/useReveals.js`):
- `data-lines`: el título sube línea por línea. `data-rise`: el bloque llega desde abajo. `data-drift`: la foto se mueve más lento que su marco.
- Cambio de página: 220 ms. La foto del médico viaja al perfil.
- Botones: escala .97 al presionar. Sin contadores que suben ni carruseles automáticos.
- Todo respeta `prefers-reduced-motion`.

## No hacer
Serifas, itálicas, etiquetas en mayúsculas sobre los títulos, flechas, filas de cifras grandes, tres tarjetas con ícono, brillos neón.

## Texto
Español de México, de tú, frases cortas. Una acción, un nombre: `Agendar por WhatsApp`, `Llamar al…`, `Cómo llegar`. Sin promesas ("sin dolor") ni superlativos ("clase mundial", "vanguardia"). Ningún dato que la clínica no haya confirmado.
