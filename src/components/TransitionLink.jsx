import { flushSync } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';

const PHOTO = 'doctor-photo';
const inView = (el) => {
  const r = el.getBoundingClientRect();
  return r.bottom > 80 && r.top < innerHeight;
};
// Photos carry data-doctor="<slug>". The name is only ever on one of them.
const photoOf = (slug) => slug && [...document.querySelectorAll(`[data-doctor="${slug}"]`)].find(inView);

/** <Link> that cross-fades the route. Pass doctor={slug} to carry that doctor's photo across. */
export default function TransitionLink({ to, doctor, onClick, ...rest }) {
  const navigate = useNavigate();

  const go = (e) => {
    onClick?.(e);
    const plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
    if (e.defaultPrevented || !plain || rest.target) return; // let the browser / <Link> handle it
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();

    const tag = (el) => { if (el) el.style.viewTransitionName = PHOTO; return el; };
    const from = tag(photoOf(doctor));
    let into;
    const vt = document.startViewTransition(() => {
      flushSync(() => navigate(to));     // needs useTransitions={false} on <BrowserRouter>
      if (from) from.style.viewTransitionName = '';
      if (from) into = tag(photoOf(doctor));
    });
    const clean = () => { if (into) into.style.viewTransitionName = ''; };
    vt.finished.then(clean, clean);
  };

  return <Link to={to} onClick={go} {...rest} />;
}
