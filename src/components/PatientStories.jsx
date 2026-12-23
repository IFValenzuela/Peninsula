import { stories } from '../data/stories';
import { whatsapp } from '../data/clinic';
import './PatientStories.css';

// /testimonios: one patient fills the screen at a time, with the place they went back to.
// How it was, small; what they got back, large. The next patient slides over the last.
export default function PatientStories() {
  return (
    <>
      <div className="tales">
        {stories.map(({ name, age, treatment, before, line, photo }, i) => (
          <article key={name} className="tale">
            <img
              src={`/home/historia-${photo.src}-1600.webp`}
              srcSet={`/home/historia-${photo.src}-900.webp 900w, /home/historia-${photo.src}-1600.webp 1600w, /home/historia-${photo.src}-2400.webp 2400w`}
              sizes="(min-width: 48rem) 60vw, 100vw" width="1600" height="1067" alt="" loading={i ? 'lazy' : 'eager'}
              style={{ objectPosition: photo.at }}
            />
            <div className="tale-text">
              <blockquote>
                <p className="tale-before">“{before}”</p>
                <p className="tale-after">“{line}”</p>
              </blockquote>
              <p className="tale-who"><b>{name}, {age} años</b>{treatment}</p>
              <small>Foto ilustrativa</small>
            </div>
          </article>
        ))}
      </div>
      <section className="tales-end">
        <p className="t-card">¿Te atendiste con nosotros?</p>
        <a className="link-under" href={whatsapp('Hola, fui paciente de Península OC y quiero compartir mi experiencia.')} target="_blank" rel="noopener noreferrer">Cuéntanos tu historia</a>
      </section>
    </>
  );
}
