/**
 * Marquee of dish names. The movement is a CSS animation (stopped for
 * reduced-motion users); Motion.jsx speeds it up and reverses it with the
 * scroll.
 */
const THEMES = { red: 'theme-red', sarson: 'theme-sarson', ink: 'theme-ink' };

export default function Ticker({ items, variant = 'sarson' }) {
  const row = (key) => (
    <span className="marquee-row" key={key}>
      {items.map((item) => (
        <span key={item} className="marquee-item" lang={/[਀-੿]/.test(item) ? 'pa' : undefined}>
          {item}
          <span className="marquee-dot" />
        </span>
      ))}
    </span>
  );
  return (
    <div className={`marquee marquee--${variant} ${THEMES[variant] ?? ''}`} aria-hidden="true" data-marquee>
      <div className="marquee-track">
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}
