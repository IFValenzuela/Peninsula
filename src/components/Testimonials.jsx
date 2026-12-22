import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { stories } from '../data/stories';
import './bands.css';

const count = stories.length;
const TURN = 7000; // ms per sentence
const AFTER_PICK = 12000; // longer after someone chooses one
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Story({ story, ...rest }) {
  return (
    <li {...rest}>
      <blockquote>“{story.line}”</blockquote>
      <p className="story-who"><b>{story.name}, {story.age} años</b>{story.treatment}</p>
    </li>
  );
}

// /testimonios: every sentence at once, nothing moves
export function AllStories() {
  return (
    <section className="stories stories-all sec bg-white">
      <h2 className="sr-only">Experiencias de nuestros pacientes</h2>
      <div className="wrap">
        <ul>{stories.map((s) => <Story key={s.name} story={s} />)}</ul>
      </div>
    </section>
  );
}

// One patient, one sentence at a time. It turns by itself, waits while a finger is on the sentence
// or while the mouse or keyboard is on the dots, and can be swiped.
export default function Testimonials() {
  const [headerRef, headerStyle] = useReveal();
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(0); // when a dot was last chosen, 0 once it has moved on
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);

  // A copy of the first story closes the row, so the turn from last to first keeps moving forward
  const slide = (i, behavior = still() ? 'instant' : 'smooth') => {
    const ul = track.current;
    ul.scrollTo({ left: ul.children[i].offsetLeft - ul.children[0].offsetLeft, behavior });
  };
  useEffect(() => {
    const ul = track.current;
    let settle;
    const onScroll = () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        const at = Math.round(ul.scrollLeft / (ul.children[1].offsetLeft - ul.children[0].offsetLeft));
        if (at >= count) ul.scrollTo({ left: 0, behavior: 'instant' });
        setIndex(at % count);
      }, 100);
    };
    ul.addEventListener('scroll', onScroll, { passive: true });
    const obs = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    obs.observe(ul);
    return () => { clearTimeout(settle); ul.removeEventListener('scroll', onScroll); obs.disconnect(); };
  }, []);

  // Waits while off screen or held; every change starts the count again
  useEffect(() => {
    if (!seen || held || still()) return undefined;
    const t = setTimeout(() => { setPicked(0); slide(index + 1); }, picked ? AFTER_PICK : TURN);
    return () => clearTimeout(t);
  }, [picked, seen, held, index]);

  return (
    <section className="stories sec bg-mist" id="testimonios">
      <div className="wrap">
        <h2 ref={headerRef} style={headerStyle} className="stories-title">Experiencias de nuestros pacientes</h2>
        <ul ref={track} onTouchStart={() => setHeld(true)} onTouchEnd={() => setHeld(false)} onTouchCancel={() => setHeld(false)}>
          {stories.map((s) => <Story key={s.name} story={s} />)}
          <Story story={stories[0]} data-copy aria-hidden="true" />
        </ul>
        <div
          className="story-dots"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setHeld(false)}
          onKeyUp={() => setHeld(true)} onBlur={() => setHeld(false)}
        >
          {stories.map((s, i) => (
            <button key={s.name} type="button" aria-label={`Historia ${i + 1} de ${count}`} aria-current={i === index || undefined} onClick={() => { setPicked(Date.now()); setHeld(false); setIndex(i); slide(i); }} />
          ))}
        </div>
      </div>
    </section>
  );
}
