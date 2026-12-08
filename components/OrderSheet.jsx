'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone, X } from 'lucide-react';
import OpenStatus from './OpenStatus';
import { lockScroll } from './OrderCart';
import { SwiggyIcon, WhatsAppIcon, ZomatoIcon } from './BrandIcons';
import { site, whatsappLink } from '@/data/site';

/**
 * "How would you like to order?" — one place for every way to order, opened
 * by any element with a `data-order` attribute (header, hero, action bar…).
 */
export default function OrderSheet() {
  const dialogRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest?.('[data-order]')) return;
      e.preventDefault();
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
        lockScroll(true);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="sheet-dialog theme-paper"
      aria-labelledby="order-sheet-title"
      onClose={() => lockScroll(false)}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="sheet-panel">
        <header className="sheet-head">
          <div>
            <p className="script">Order online</p>
            <h2 id="order-sheet-title">How would you like to order?</h2>
            <OpenStatus className="sheet-status" />
          </div>
          <button type="button" className="sheet-close" onClick={close} aria-label="Close">
            <X size={22} aria-hidden="true" />
          </button>
        </header>

        <ul className="order-options">
          <li>
            <a
              className="order-option order-option--whatsapp"
              href={whatsappLink('Hi Flavours Of Punjab! I would like to place an order.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="order-option-icon">
                <WhatsAppIcon size={24} />
              </span>
              <span className="order-option-text">
                <strong>WhatsApp us</strong>
                <span>Straight from our kitchen, for delivery or pickup</span>
              </span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a className="order-option order-option--swiggy" href={site.order.swiggy} target="_blank" rel="noopener noreferrer">
              <span className="order-option-icon">
                <SwiggyIcon size={22} />
              </span>
              <span className="order-option-text">
                <strong>Swiggy</strong>
                <span>Live tracking and your Swiggy offers</span>
              </span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a className="order-option order-option--zomato" href={site.order.zomato} target="_blank" rel="noopener noreferrer">
              <span className="order-option-icon">
                <ZomatoIcon size={40} />
              </span>
              <span className="order-option-text">
                <strong>Zomato</strong>
                <span>Photos, reviews and your Zomato offers</span>
              </span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a className="order-option order-option--call" href={site.phone.href}>
              <span className="order-option-icon">
                <Phone size={22} aria-hidden="true" />
              </span>
              <span className="order-option-text">
                <strong>Call {site.phone.display}</strong>
                <span>Takeaway, delivery and table bookings</span>
              </span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </li>
        </ul>

        <div className="sheet-more">
          <Link href="/menu" onClick={close}>
            Build your own order from the menu <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/#meals" onClick={close}>
            Ready-made meals for two or four <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </dialog>
  );
}
