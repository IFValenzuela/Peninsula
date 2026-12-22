import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** Menú de teléfono: cierra al navegar, con Esc y al pasar a escritorio; bloquea lo que queda detrás. */
export function useMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const { pathname } = useLocation();

  const [at, setAt] = useState(pathname);
  if (at !== pathname) { setAt(pathname); setOpen(false); }

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const behind = document.querySelectorAll('main, footer, .action-bar');
    root.style.overflow = 'hidden';
    behind.forEach((el) => { el.inert = true; });
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 64rem)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      root.style.overflow = '';
      behind.forEach((el) => { el.inert = false; });
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return { open, setOpen, button };
}
