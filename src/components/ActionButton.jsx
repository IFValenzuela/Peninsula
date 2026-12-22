import { createElement } from 'react';

const icons = {
  date: 'M4 6.5h16V20H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4',
  chat: 'M4 20l1.3-4.2A8 8 0 1 1 8.4 19z',
  call: 'M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A15.8 15.8 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z',
  send: 'M4 6h16v12.5H4zM4.5 6.5L12 13l7.5-6.5',
};

// Keeps the button down long enough to be seen on a quick tap
function press({ currentTarget: button }) {
  const stop = new AbortController();
  button.dataset.down = '';
  const lift = () => { stop.abort(); setTimeout(() => delete button.dataset.down, 170); };
  for (const end of ['pointerup', 'pointercancel']) window.addEventListener(end, lift, { signal: stop.signal });
}

// The site's one button: icon, what it does, and what happens next, on a solid edge that sinks when pressed.
// look: primary (on white), soft (second choice on white), light (on the photo, navy or grey), slate (second choice on navy).
// The detail line must be true of the link: a number for calls, WhatsApp for chats.
export default function ActionButton({ look = 'primary', icon, label, detail, href, className = '', ...rest }) {
  const outside = href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return createElement(
    href ? 'a' : 'button',
    { href, ...outside, onPointerDown: press, className: `btn btn-${look} ${className}`.trim(), ...rest },
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[icon]} />
    </svg>,
    <span>{label}{detail && <> <small>{detail}</small></>}</span>,
  );
}
