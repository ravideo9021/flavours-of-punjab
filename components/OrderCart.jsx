'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { cart, cartCount, cartMessage, cartTotal, useCart } from '@/lib/cart';
import { formatRupees } from '@/data/menu';
import { whatsappLink } from '@/data/site';

/** Tells the smooth-scroll layer to pause while a dialog is open. */
export function lockScroll(locked) {
  window.dispatchEvent(new CustomEvent(locked ? 'fop:lock' : 'fop:unlock'));
}

/**
 * The guest's order: a bar with the running total (shown once something is
 * added) and a dialog to adjust quantities and send the order on WhatsApp.
 * Also hosts the polite live region that announces "Added …".
 */
export default function OrderCart() {
  const { lines } = useCart();
  const dialogRef = useRef(null);
  const [note, setNote] = useState('');
  const [message, setMessage] = useState('');
  const count = cartCount(lines);
  const total = cartTotal(lines);

  useEffect(() => {
    const onAnnounce = (e) => {
      setMessage('');
      requestAnimationFrame(() => setMessage(e.detail));
    };
    const onClick = (e) => {
      if (!e.target.closest?.('[data-open-cart]')) return;
      e.preventDefault();
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
        lockScroll(true);
      }
    };
    window.addEventListener('fop:announce', onAnnounce);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('fop:announce', onAnnounce);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <p className="sr-only" role="status" aria-live="polite">
        {message}
      </p>

      {count > 0 && (
        <button type="button" className="cart-bar" data-open-cart aria-haspopup="dialog">
          <span className="cart-bar-icon" aria-hidden="true">
            <ShoppingBag size={18} />
            <span className="cart-bar-count">{count}</span>
          </span>
          <span className="cart-bar-label">Your order</span>
          <strong className="cart-bar-total">{formatRupees(total)}</strong>
          <span className="cart-bar-cta">Review &amp; send</span>
        </button>
      )}

      <dialog
        ref={dialogRef}
        className="sheet-dialog theme-paper"
        aria-labelledby="cart-title"
        onClose={() => lockScroll(false)}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="sheet-panel">
          <header className="sheet-head">
            <div>
              <p className="script">Your order</p>
              <h2 id="cart-title">{count ? `${count} ${count === 1 ? 'item' : 'items'} · ${formatRupees(total)}` : 'Nothing added yet'}</h2>
            </div>
            <button type="button" className="sheet-close" onClick={close} aria-label="Close your order">
              <X size={22} aria-hidden="true" />
            </button>
          </header>

          {count === 0 ? (
            <div className="cart-empty">
              <p>Tap any price on the menu to add that dish here, then send the whole order to us on WhatsApp.</p>
              <Link href="/menu" className="btn btn-gold" onClick={close}>
                Open the menu
              </Link>
            </div>
          ) : (
            <>
              <ul className="cart-lines">
                {lines.map((l) => {
                  const name = `${l.name}${l.portion ? `, ${l.portion}` : ''}`;
                  return (
                    <li key={`${l.slug}|${l.portion ?? ''}`}>
                      <span className="cart-line-name">
                        <strong>{l.name}</strong>
                        <span>
                          {l.portion ? `${l.portion} · ` : ''}
                          {formatRupees(l.price)} each
                        </span>
                      </span>
                      <span className="cart-qty" role="group" aria-label={`Quantity of ${name}`}>
                        <button
                          type="button"
                          onClick={() => cart.setQty(l.slug, l.portion, l.qty - 1)}
                          aria-label={l.qty === 1 ? `Remove ${name}` : `One less ${name}`}
                        >
                          {l.qty === 1 ? <Trash2 size={15} aria-hidden="true" /> : <Minus size={15} aria-hidden="true" />}
                        </button>
                        <output>{l.qty}</output>
                        <button
                          type="button"
                          onClick={() => cart.setQty(l.slug, l.portion, l.qty + 1)}
                          aria-label={`One more ${name}`}
                        >
                          <Plus size={15} aria-hidden="true" />
                        </button>
                      </span>
                      <span className="cart-line-total">{formatRupees(l.qty * l.price)}</span>
                    </li>
                  );
                })}
              </ul>

              <p className="cart-total">
                <span>Menu total</span>
                <strong>{formatRupees(total)}</strong>
              </p>

              <label className="cart-note">
                <span>Anything we should know? (optional)</span>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Spice level, a time to pick up, the delivery address…"
                  maxLength={400}
                />
              </label>

              <a
                className="btn btn-whatsapp cart-send"
                href={whatsappLink(cartMessage(lines, note))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={18} /> Send order on WhatsApp
              </a>
              <p className="cart-fine">
                Opens WhatsApp with your order written out. We confirm it, the delivery and the final bill there.
              </p>

              <div className="cart-actions">
                <Link href="/menu" onClick={close}>
                  Add more dishes
                </Link>
                <button type="button" onClick={() => cart.clear()}>
                  Clear the order
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
