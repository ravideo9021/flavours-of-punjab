'use client';
import { useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu as MenuIcon, Phone, X } from 'lucide-react';
import Logo from './Logo';
import OpenStatus from './OpenStatus';
import { SwiggyIcon, ZomatoIcon, WhatsAppIcon } from './BrandIcons';
import { site, whatsappLink } from '@/data/site';
import { hoursSummary } from '@/lib/hours';

const NAV = [
  { href: '/menu', id: 'menu', label: 'Menu' },
  { href: '/#dishes', id: 'dishes', label: 'Dishes' },
  { href: '/#events', id: 'events', label: 'Events' },
  { href: '/#reviews', id: 'reviews', label: 'Reviews' },
  { href: '/#visit', id: 'visit', label: 'Visit' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [sectionInView, setSectionInView] = useState(null);
  const navId = useId();

  useEffect(() => {
    let ticking = false;
    const update = () => {
      // Over the home page hero the header stays clear (the hero's name flies
      // into it) and turns solid when the first sheet reaches the top. Pages
      // without the hero are light, so their header is solid from the start.
      const hero = document.querySelector('.hero-stack .hero');
      const headerH = document.querySelector('.site-header')?.offsetHeight || 80;
      setScrolled(hero ? window.scrollY > hero.offsetHeight - headerH : true);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // Highlight the section currently in the middle of the screen (home page).
  useEffect(() => {
    if (pathname !== '/') return;
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setSectionInView(NAV.find((n) => visible.has(n.id))?.id ?? null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  // Mobile drawer: lock page scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('nav-open');
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.classList.remove('nav-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const active = pathname === '/' ? sectionInView : pathname.startsWith('/menu') ? 'menu' : null;

  return (
    <header className={`site-header${scrolled || open ? ' is-solid' : ''}`}>
      <div className="header-inner">
        <Logo onClick={close} />

        <nav id={navId} className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
          <ul className="nav-links">
            {NAV.map((item, i) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={active === item.id ? 'is-active' : undefined}
                  aria-current={active === item.id && pathname !== '/' ? 'page' : undefined}
                  onClick={close}
                >
                  <span className="nav-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-drawer-extras">
            <p className="nav-drawer-label">Order online</p>
            <div className="nav-drawer-order">
              <a className="brand-btn brand-btn--swiggy" href={site.order.swiggy} target="_blank" rel="noopener noreferrer">
                <SwiggyIcon size={18} /> Swiggy
              </a>
              <a className="brand-btn brand-btn--zomato" href={site.order.zomato} target="_blank" rel="noopener noreferrer">
                <ZomatoIcon size={30} /> Zomato
              </a>
            </div>
            <div className="nav-drawer-contact">
              <a href={site.phone.href}>
                <Phone size={18} aria-hidden="true" /> {site.phone.display}
              </a>
              <a href={whatsappLink('Hi! I would like to book a table at Flavours Of Punjab.')} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> WhatsApp us
              </a>
            </div>
            <p className="nav-drawer-hours">{hoursSummary()}</p>
          </div>
        </nav>

        <div className="header-actions">
          <OpenStatus className="header-status" />
          <a className="header-call" href={site.phone.href} aria-label={`Call ${site.phone.display}`}>
            <Phone size={17} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="btn btn-red header-order"
            data-order
            data-magnetic
            data-cursor="Order"
            aria-haspopup="dialog"
          >
            Order now
          </button>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls={navId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} aria-hidden="true" /> : <MenuIcon size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
