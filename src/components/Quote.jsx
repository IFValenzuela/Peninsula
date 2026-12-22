export default function Quote({ item, className = 't-quote' }) {
  return (
    <figure>
      <blockquote className={className}>“{item.text}”</blockquote>
      <figcaption className="mt-6">
        <span className="font-medium">{item.name}, {item.age} años.</span>{' '}
        <span className="muted">{item.outcome}</span>
      </figcaption>
    </figure>
  );
}
