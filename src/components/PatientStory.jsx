import { useEffect, useRef, useState } from 'react';
import { stories } from '../data/stories';
import './PatientStory.css';

const FIRST = stories.findIndex((s) => s.name === 'Alejandro Ruiz');
const sentences = (text) => text.split(/(?<=\.)(?<!Dra?\.)\s/);

// The patient's words stay on screen while you scroll, and each sentence comes into focus in turn.
// Every sentence is readable from the start; where nothing is pinned they are all in focus at once.
function Told({ story }) {
  const track = useRef(null);
  const parts = sentences(story.full);
  const [read, setRead] = useState(1);
  useEffect(() => {
    const onScroll = () => {
      const box = track.current.getBoundingClientRect();
      const room = box.height - track.current.firstElementChild.offsetHeight;
      const top = parseFloat(getComputedStyle(track.current.firstElementChild).top) || 0;
      const at = room < 40 ? parts.length : 1 + Math.floor(((top - box.top) / room) * parts.length);
      setRead((r) => Math.min(parts.length, Math.max(r, at)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [parts.length]);

  return (
    <div ref={track} className="told">
      <figure>
        <blockquote>
          {parts.map((p, i) => (
            <p key={p} className={i < read ? 'on' : undefined}>{i === 0 && '“'}{p}{i === parts.length - 1 && '”'}</p>
          ))}
        </blockquote>
        <figcaption><b>{story.name}, {story.age} años</b>{story.treatment}</figcaption>
      </figure>
    </div>
  );
}

// /testimonios: one patient, from what happened to being well again. Then the next one.
export default function PatientStory() {
  const [index, setIndex] = useState(FIRST);
  const heading = useRef(null);
  const story = stories[index];
  const next = (index + 1) % stories.length;
  const go = () => {
    setIndex(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current.focus({ preventScroll: true });
  };
  return (
    <article>
      <header className="page-top bg-white">
        <div className="wrap text-center"><h1 ref={heading} tabIndex={-1} className="t-statement max-w-[24ch] mx-auto outline-none">{story.title}</h1></div>
      </header>
      {story.photo && <img className="story-photo" src={story.photo} alt={story.photoAlt} />}
      <Told key={story.name} story={story} />
      <div className="story-next">
        <p>Siguiente historia</p>
        <button type="button" onClick={go}>{stories[next].title}</button>
      </div>
    </article>
  );
}
