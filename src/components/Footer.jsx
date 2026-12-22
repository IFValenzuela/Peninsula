import Link from './TransitionLink';
import { clinic, SHOW_TESTIMONIALS } from '../data/clinic';

export default function Footer() {
  return (
    <footer className="site-footer on-dark">
      <div className="wrap">
        <img src="/img/logo-light.webp" alt="Península OC, Orthopaedic Clinic" width="720" height="149" loading="lazy" className="h-12 w-auto lg:h-16" />
        <nav aria-label="Pie de página" className="mt-12 flex flex-wrap gap-x-9 gap-y-3 lg:mt-16">
          <Link to="/especialidades" className="link">Especialidades</Link>
          <Link to="/equipo" className="link">Equipo</Link>
          {SHOW_TESTIMONIALS && <Link to="/testimonios" className="link">Testimonios</Link>}
          <Link to="/contacto" className="link">Contacto</Link>
          <a href={clinic.tel} className="link">{clinic.phone}</a>
          <a href={`mailto:${clinic.email}`} className="link break-all">{clinic.email}</a>
        </nav>
        <div className="t-small mt-12 grid gap-2 text-ash lg:mt-16">
          <p>© {new Date().getFullYear()} {clinic.name}. Ortopedia y traumatología en Mexicali.</p>
          {/* Atribución obligatoria de la licencia del modelo anatómico: no quitar */}
          <p>
            Imágenes anatómicas creadas con <a className="underline" href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html" target="_blank" rel="noopener noreferrer">BodyParts3D</a>,
            © The Database Center for Life Science, <a className="underline" href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
