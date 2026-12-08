import Link from 'next/link';

/**
 * Wordmark. Each word is its own element: Safari only paints a gradient
 * `background-clip: text` on an element's own text, and a child with its own
 * layer inside a clipped parent renders as transparent text. The hero repeats
 * this markup at a much larger size so its title can fly into the logo.
 */
export default function Logo({ className = '', onClick }) {
  return (
    <Link href="/" className={`logo ${className}`} aria-label="Flavours Of Punjab — home" onClick={onClick}>
      <span className="logo-word">Flavours</span>{' '}
      <span className="logo-of">of</span>{' '}
      <span className="logo-word">Punjab</span>
    </Link>
  );
}
