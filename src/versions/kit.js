import { useRef, useState } from 'react';

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

/** Tab list behaviour: arrows, Home and End move between options */
export function useTabs(count, start = 0) {
  const [i, setI] = useState(start);
  const refs = useRef([]);
  const move = (n) => { const k = (n + count) % count; setI(k); refs.current[k]?.focus(); };
  const tab = (k, id) => ({
    role: 'tab', id: `${id}-tab-${k}`, 'aria-selected': k === i, 'aria-controls': `${id}-panel`, tabIndex: k === i ? 0 : -1, type: 'button',
    ref: (el) => { refs.current[k] = el; },
    onClick: () => setI(k),
    onKeyDown: (e) => {
      const to = { ArrowRight: k + 1, ArrowDown: k + 1, ArrowLeft: k - 1, ArrowUp: k - 1, Home: 0, End: count - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault(); move(to);
    },
  });
  return [i, tab, setI];
}
