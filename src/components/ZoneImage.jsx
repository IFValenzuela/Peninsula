const WIDTHS = [900, 1600, 2400];

/** Imagen fija de una parada del recorrido. Es ilustración anatómica, no una foto de un paciente. */
export default function ZoneImage({ zone, alt = '', sizes = '100vw', eager = false, className = '', ...rest }) {
  const src = (w) => `/img/zona-${zone}-${w}.webp`;
  return (
    <img
      src={src(1600)} srcSet={WIDTHS.map((w) => `${src(w)} ${w}w`).join(', ')} sizes={sizes}
      width="2400" height="1350" alt={alt} loading={eager ? 'eager' : 'lazy'} className={className} {...rest}
    />
  );
}
