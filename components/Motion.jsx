'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * The motion layer, loaded after the page is on screen so it never slows the
 * first paint. Everything here is an enhancement: the page is complete and
 * readable without it, and none of it runs for "reduce motion".
 *
 *   Lenis              smooth scrolling (wheel and trackpad only)
 *   [data-split]       headings reveal line by line
 *   [data-fill]        a paragraph fills in word by word as it scrolls past
 *   [data-reveal-img]  photos unveil from the bottom as they scroll in
 *   [data-parallax]    elements drift with the scroll (value = speed)
 *   .hero-wordmark     the name flies into the header logo; the first sheet
 *                      rises over the hero while it sinks back
 *   [data-hscroll]     signature dishes move sideways while pinned (desktop)
 *   [data-marquee]     marquees speed up and reverse with the scroll
 *   [data-letters]     the footer wordmark rises letter by letter
 *   [data-magnetic]    buttons lean towards the pointer (mouse only)
 *   cursor dot         follows the mouse, grows over links and shows a word
 *                      over [data-cursor] elements, e.g. "Add" (mouse only)
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let disposed = false;
    let teardown = () => {};

    async function init() {
      const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: Lenis }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('gsap/SplitText'),
        import('lenis'),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);

      const cleanups = [];
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      // Smooth scrolling, driven by GSAP's clock so ScrollTrigger stays in sync.
      const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -88 }, autoRaf: false });
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      const stop = () => lenis.stop();
      const start = () => lenis.start();
      window.addEventListener('fop:lock', stop);
      window.addEventListener('fop:unlock', start);
      cleanups.push(() => {
        window.removeEventListener('fop:lock', stop);
        window.removeEventListener('fop:unlock', start);
        gsap.ticker.remove(raf);
        lenis.destroy();
      });

      const ctx = gsap.context(() => {});
      teardown = () => {
        ctx.revert();
        cleanups.forEach((fn) => fn());
        root.classList.remove('motion-ready');
      };

      // Set things up one piece at a time and let the browser take a turn in
      // between, so the page keeps responding to taps while this starts.
      const steps = [
        () => hero(gsap),
        ...gsap.utils.toArray('[data-split]').map((el) => () => splitHeading(gsap, SplitText, el)),
        ...gsap.utils.toArray('[data-fill]').map((el) => () => fillWords(gsap, SplitText, el)),
        () => revealImages(gsap),
        () => parallax(gsap),
        () => signatureDishes(gsap),
        () => footerLetters(gsap, SplitText),
      ];
      for (const step of steps) {
        await yieldToMain();
        if (disposed) return;
        ctx.add(step);
      }
      cleanups.push(marquees(gsap, ScrollTrigger));
      if (finePointer) {
        cleanups.push(magnetic(gsap));
        cleanups.push(cursorDot(gsap));
      }

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      root.classList.add('motion-ready');
      document.fonts?.ready.then(() => !disposed && ScrollTrigger.refresh());
    }

    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(
      () =>
        init().catch(() => {
          root.classList.add('motion-failed');
        }),
      { timeout: 1200 },
    );

    return () => {
      disposed = true;
      cancel(id);
      teardown();
    };
  }, [pathname]);

  return null;
}

/** Give the browser a turn (to paint, or answer a tap) before carrying on. */
function yieldToMain() {
  if (globalThis.scheduler?.yield) return globalThis.scheduler.yield();
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/** True when an element is already on screen (leave it as it is). */
function onScreen(el, margin = 0.9) {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight * margin && r.bottom > 0;
}

function splitHeading(gsap, SplitText, el) {
  if (onScreen(el)) return;
  SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 108,
        duration: 1.15,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }),
  });
}

/** Words go from faint to full as the paragraph scrolls through the screen. */
function fillWords(gsap, SplitText, el) {
  // From the theme's secondary text colour (still easy to read) to its full
  // text colour, so the words never drop below a readable contrast.
  const full = getComputedStyle(el).color;
  SplitText.create(el, {
    type: 'words',
    wordsClass: 'fill-word',
    aria: 'none',
    autoSplit: true,
    onSplit: (self) =>
      gsap.to(self.words, {
        color: full,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 52%', scrub: true },
      }),
  });
}

function revealImages(gsap) {
  gsap.utils.toArray('[data-reveal-img]').forEach((el) => {
    if (onScreen(el)) return;
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out' });
    if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0);
  });
}

function parallax(gsap) {
  gsap.utils.toArray('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax) || 0.2;
    gsap.to(el, {
      yPercent: speed * 100,
      ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

function hero(gsap) {
  const heroEl = document.querySelector('.hero');
  if (!heroEl) return;
  const content = heroEl.querySelector('.hero-content');
  const word = heroEl.querySelector('.hero-wordmark .wordmark');
  const sheet = document.querySelector('.hero-stack > .sheet');
  const header = document.querySelector('.site-header');
  const logo = header?.querySelector('.logo');

  if (!sheet) return;
  // The page rises like a sheet: the hero sinks back as the next section covers it.
  gsap.to(content, {
    scale: 0.9,
    opacity: 0.25,
    ease: 'none',
    scrollTrigger: { trigger: sheet, start: 'top bottom', end: 'top top', scrub: true },
  });

  const mm = gsap.matchMedia();
  // Larger screens: the name flies into the header logo.
  mm.add('(min-width: 741px)', () => {
    if (!word || !logo || !header) return;
    const dock = () => {
      gsap.set(word, { x: 0, y: 0, scale: 1, transformOrigin: '0 0' });
      const h = heroEl.getBoundingClientRect();
      const w = word.getBoundingClientRect();
      const l = logo.getBoundingClientRect();
      // While the name moves the hero is stuck at the top of the screen, so
      // measure it from the hero's top, wherever the page happens to be.
      return { x: l.left - w.left, y: l.top - (w.top - h.top), scale: l.width / w.width };
    };
    let target = dock();
    gsap.set(header, { '--logo-o': 0 });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sheet,
        start: 'top bottom',
        end: () => `top ${window.innerHeight * 0.58}px`,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onRefreshInit: () => {
          target = dock();
        },
      },
    });
    tl.to(word, { x: () => target.x, y: () => target.y, scale: () => target.scale, ease: 'power1.inOut', duration: 1 }, 0)
      .to(header, { '--logo-o': 1, duration: 0.08, ease: 'none' }, 0.92)
      .to(word, { autoAlpha: 0, duration: 0.08, ease: 'none' }, 0.92);
    return () => gsap.set(header, { clearProps: '--logo-o' });
  });
  // Phones: the name sinks back with the rest of the hero.
  mm.add('(max-width: 740px)', () => {
    if (!word) return;
    gsap.to(word, {
      scale: 0.9,
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: { trigger: sheet, start: 'top bottom', end: 'top top', scrub: true },
    });
  });
}

function signatureDishes(gsap) {
  const section = document.querySelector('[data-hscroll]');
  const track = section?.querySelector('[data-hscroll-track]');
  if (!track) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (pointer: fine)', () => {
    section.classList.add('is-pinned');
    const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    const scrollTrigger = {
      trigger: section,
      start: 'top top',
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    };
    const move = gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger });
    // Each plate turns a little as it travels across the screen.
    track.querySelectorAll('.dish-media img').forEach((img) => {
      gsap.fromTo(
        img,
        { rotate: -10 },
        {
          rotate: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: img,
            containerAnimation: move,
            start: 'left right',
            end: 'right left',
            scrub: true,
          },
        },
      );
    });
    return () => section.classList.remove('is-pinned');
  });
}

function footerLetters(gsap, SplitText) {
  gsap.utils.toArray('[data-letters]').forEach((el) => {
    SplitText.create(el, {
      type: 'chars',
      charsClass: 'split-char',
      aria: 'none',
      mask: 'chars',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          yPercent: 100,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.035,
          scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        }),
    });
  });
}

function marquees(gsap, ScrollTrigger) {
  const animations = gsap.utils
    .toArray('[data-marquee] .marquee-track')
    .flatMap((track) => track.getAnimations?.() ?? []);
  if (!animations.length) return () => {};
  const state = { rate: 1 };
  let direction = 1;
  const apply = () => animations.forEach((a) => (a.playbackRate = state.rate));
  const trigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      direction = self.direction;
      const boost = Math.min(4, Math.abs(self.getVelocity()) / 600);
      gsap.to(state, {
        rate: direction * (1 + boost),
        duration: 0.2,
        overwrite: true,
        onUpdate: apply,
        onComplete: () => gsap.to(state, { rate: direction, duration: 1.2, ease: 'power2.out', onUpdate: apply }),
      });
    },
  });
  return () => {
    trigger.kill();
    gsap.killTweensOf(state);
    animations.forEach((a) => (a.playbackRate = 1));
  };
}

function magnetic(gsap) {
  const offs = gsap.utils.toArray('[data-magnetic]').map((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.set(el, { clearProps: 'transform' });
    };
  });
  return () => offs.forEach((off) => off());
}

function cursorDot(gsap) {
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  dot.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  label.className = 'cursor-label';
  dot.appendChild(label);
  document.body.appendChild(dot);
  const xTo = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3' });
  const move = (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
    dot.classList.add('is-visible');
  };
  const over = (e) => {
    const word = e.target.closest?.('[data-cursor]')?.dataset.cursor;
    if (word) label.textContent = word;
    dot.classList.toggle('has-label', !!word);
    dot.classList.toggle('is-link', !word && !!e.target.closest?.('a, button, summary, label, [role="button"]'));
  };
  const hide = () => dot.classList.remove('is-visible');
  window.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerover', over, { passive: true });
  document.documentElement.addEventListener('pointerleave', hide);
  return () => {
    window.removeEventListener('pointermove', move);
    document.removeEventListener('pointerover', over);
    document.documentElement.removeEventListener('pointerleave', hide);
    dot.remove();
  };
}
