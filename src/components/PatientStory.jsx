import { useRef, useState } from 'react';
import { PLACEHOLDER_STORIES, stories } from '../data/stories';
import './PatientStory.css';

const FIRST = stories.findIndex((s) => s.name === 'Alejandro Ruiz');
const sentences = (text) => text.split(/(?<=\.)(?<!Dra?\.)\s/);

// The whole story, there at once and scrolling like any other section
function Told({ story }) {
  const parts = sentences(story.full);
  return (
    <figure className="told">
      <blockquote>
        {parts.map((p, i) => (
          <p key={p}>{i === 0 && '“'}{p}{i === parts.length - 1 && '”'}</p>
        ))}
      </blockquote>
      <figcaption><b>{story.name}, {story.age} años</b>{story.treatment}{PLACEHOLDER_STORIES && <span className="pending">Testimonio de muestra</span>}</figcaption>
    </figure>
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
