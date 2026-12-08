'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Picture from './Picture';
import OrderButton from './OrderButton';
import { getItem, priceFrom } from '@/data/menu';
import { useReducedMotion } from '@/lib/useMediaQuery';

const SLIDES = [
  {
    food: 'butter-chicken-bowl',
    slug: 'butter-chicken',
    alt: 'Butter chicken in a white bowl, garnished with cream and coriander',
    name: 'Butter chicken',
    note: "Punjab's most iconic dish, loved for generations",
  },
  {
    food: 'chicken-biryani',
    slug: 'chicken-biryani',
    alt: 'Chicken biryani with raita',
    name: 'Chicken biryani',
    note: 'Layered with saffron, whole spices and love',
  },
  {
    food: 'veg-biryani',
    slug: 'veg-biryani',
    alt: 'Vegetable biryani in a clay bowl',
    name: 'Veg biryani',
    note: 'Fragrant rice with garden-fresh vegetables',
  },
  {
    food: 'dal-makhani',
    slug: 'dal-makhni',
    alt: 'Dal makhni finished with cream and butter',
    name: 'Dal makhni',
    note: 'Rich, creamy and full of Punjabi warmth',
  },
];

const INTERVAL = 6000;
const FOOD_SIZES = '(max-width: 740px) 72vw, (max-width: 1040px) 420px, 520px';

/**
 * Full-screen opening: the name of the restaurant set huge behind a turning
 * plate of its signature dishes, with two glass lenses drifting over a tandoor
 * glow. On larger screens the name flies up into the header logo as you scroll
 * (see Motion.jsx); the plates are a paused-on-hover, keyboard-friendly carousel.
 */
export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState(null);
  const [userPaused, setUserPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const reduceMotion = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [interacted, setInteracted] = useState(false);
  // Plates are fetched one step ahead of the one on screen, not all at once.
  const [loadedUpTo, setLoadedUpTo] = useState(0);
  const rootRef = useRef(null);

  // Load the other plates only after the page (and the first plate) is done.
  useEffect(() => {
    const start = () => {
      const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1200));
      idle(() => {
        setReady(true);
        setLoadedUpTo(1);
      });
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    if (rootRef.current) io.observe(rootRef.current);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
    };
  }, []);

  const goTo = useCallback(
    (index) => {
      const next = (index + SLIDES.length) % SLIDES.length;
      if (next === current) return;
      setPrevious(current);
      setCurrent(next);
      setInteracted(true);
      setLoadedUpTo((n) => Math.max(n, next + 1));
    },
    [current],
  );

  const playing = ready && !userPaused && !hold && inView && pageVisible && !reduceMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => goTo(current + 1), INTERVAL);
    return () => clearTimeout(timer);
  }, [playing, current, goTo]);

  const slide = SLIDES[current];

  return (
    <section
      ref={rootRef}
      className="hero"
      aria-roledescription="carousel"
      aria-label="Signature dishes"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}
    >
      <div className="hero-backdrop" aria-hidden="true">
        <span className="hero-lens hero-lens--a" />
        <span className="hero-lens hero-lens--b" />
      </div>

      <h1 className="hero-wordmark" data-dock>
        <span className="sr-only">Flavours of Punjab, an authentic Punjabi restaurant in Old Rajinder Nagar, New Delhi</span>
        <span className="wordmark" aria-hidden="true">
          <span className="wordmark-word">
            <span>Flavours</span>
          </span>{' '}
          <span className="wordmark-word wordmark-of">
            <span>of</span>
          </span>{' '}
          <span className="wordmark-word">
            <span>Punjab</span>
          </span>
        </span>
      </h1>

      <div className="hero-content">
        <div className="hero-top container">
          <p className="hero-label">
            Punjabi kitchen<span className="hero-label-long"> · Old Rajinder Nagar, New Delhi</span>
          </p>
          <p className="hero-label hero-label--pa" lang="pa">
            ਜੀ ਆਇਆਂ ਨੂੰ
          </p>
        </div>


        <div className="hero-dish">
          <div className="hero-glow" aria-hidden="true" />
          <svg className="hero-ring" viewBox="0 0 400 400" aria-hidden="true">
            <defs>
              <path id="hero-ring-path" d="M200,200 m-184,0 a184,184 0 1,1 368,0 a184,184 0 1,1 -368,0" />
            </defs>
            <circle cx="200" cy="200" r="198" />
            <text>
              <textPath href="#hero-ring-path" textLength="1150" lengthAdjust="spacing">
                FLAVOURS OF PUNJAB • AUTHENTIC PUNJABI KITCHEN • OLD RAJINDER NAGAR • NEW DELHI •
              </textPath>
            </text>
          </svg>
          <div className="hero-steam" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          {SLIDES.map((s, i) => {
            if (i > loadedUpTo) return null;
            const state = i === current ? (interacted ? 'is-entering' : 'is-active') : i === previous ? 'is-leaving' : '';
            return (
              <div key={s.food} className={`hero-plate ${state}`} aria-hidden={i !== current}>
                <Picture
                  name={s.food}
                  alt={i === current ? s.alt : ''}
                  sizes={FOOD_SIZES}
                  priority={i === 0}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                />
              </div>
            );
          })}
        </div>

        <div className="hero-bottom container">
          <div className="hero-now" aria-live={playing ? 'off' : 'polite'}>
            <span className="hero-now-label">Now serving</span>
            <span key={current} className={`hero-now-name${interacted ? ' is-changing' : ''}`}>
              {slide.name}
            </span>
            <span className="hero-now-note">
              {slide.note} · {priceFrom(getItem(slide.slug))}
            </span>
          </div>

          <div className="hero-actions">
            <OrderButton brand="swiggy" />
            <OrderButton brand="zomato" />
            <Link href="/menu" className="hero-menu-link">
              See the full menu
            </Link>
          </div>

          <div className="hero-controls">
            <button type="button" className="hero-arrow" onClick={() => goTo(current - 1)} aria-label="Previous dish">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <div className="hero-dots">
              {SLIDES.map((s, i) => (
                <button
                  key={s.food}
                  type="button"
                  className={`hero-dot${i === current ? ' is-active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Show ${s.name}`}
                  aria-current={i === current ? 'true' : undefined}
                />
              ))}
            </div>
            <button type="button" className="hero-arrow" onClick={() => goTo(current + 1)} aria-label="Next dish">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            {!reduceMotion && (
              <button
                type="button"
                className="hero-arrow"
                onClick={() => setUserPaused((v) => !v)}
                aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
              >
                {userPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
