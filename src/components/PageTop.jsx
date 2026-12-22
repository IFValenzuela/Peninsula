import ZoneImage from './ZoneImage';

/** Arranque de las páginas interiores: el mismo cuerpo de cristal de la portada, quieto. */
export default function PageTop({ title, lead, zone, children }) {
  return (
    <header className="page-top on-dark">
      <ZoneImage zone={zone} eager fetchPriority="high" />
      <div className="wrap page-top-copy">
        <h1 className="t-display" data-lines>{title}</h1>
        {lead && <p className="t-lead mt-5 text-ash" data-rise>{lead}</p>}
        {children && <div className="mt-8" data-rise>{children}</div>}
      </div>
    </header>
  );
}
