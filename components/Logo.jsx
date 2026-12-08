import Link from 'next/link';

/**
 * Wordmark: "FLAVOURS of PUNJAB" in Anek's condensed capitals with a small
 * raised "of". The hero repeats this markup at a much larger size so its
 * title can fly into the logo (Motion.jsx).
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
