import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Página nueva: arriba, o en la sección del enlace (#rodilla). Atrás / adelante: el navegador restaura.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();

  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) { target.scrollIntoView(); return; }
    if (type === 'POP') return;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, type]);

  return null;
}
