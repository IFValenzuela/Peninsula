export default function Portrait({ doctor, sizes, className = '', eager = false }) {
  const src = (w) => `/img/dr-${doctor.photo}-${w}.webp`;
  return (
    <div className={`portrait ${className}`}>
      <img
        data-doctor={doctor.id}
        src={src(1140)} srcSet={`${src(570)} 570w, ${src(1140)} 1140w`} sizes={sizes}
        width="1140" height="1425" alt={`Retrato de ${doctor.name}`} loading={eager ? 'eager' : 'lazy'}
      />
    </div>
  );
}
