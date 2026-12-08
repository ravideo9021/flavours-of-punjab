'use client';
import { memo } from 'react';
import { cart, useDishInOrder } from '@/lib/cart';
import { formatRupees, getItem, priceList } from '@/data/menu';

export function announce(message) {
  window.dispatchEvent(new CustomEvent('fop:announce', { detail: message }));
}

/**
 * The prices of a dish as buttons: tapping one adds that portion to the
 * guest's WhatsApp order. Shows how many are already in the order.
 */
function AddToOrder({ slug, className = '' }) {
  const item = getItem(slug);
  const list = priceList(item);
  const inOrder = useDishInOrder(item.slug);

  if (!list.length) {
    return (
      <span className={`add-prices ${className}`}>
        <span className="add-price add-price--none">Ask us</span>
      </span>
    );
  }

  return (
    <span className={`add-prices ${className}`}>
      {list.map((p) => {
        const portion = list.length > 1 ? p.label : null;
        const qty = inOrder.get(portion ?? '') ?? 0;
        const what = `${item.name}${portion ? `, ${portion}` : ''}`;
        return (
          <button
            key={p.label ?? 'one'}
            type="button"
            className="add-price"
            data-qty={qty || undefined}
            data-cursor="Add"
            onClick={() => {
              const line = cart.add(item.slug, portion);
              if (line) announce(`Added ${what}. ${line.qty} in your order.`);
            }}
            aria-label={`Add ${what}, ${formatRupees(p.value)}, to your order${qty ? `, ${qty} already added` : ''}`}
          >
            {/* The badge after the price (a plus, or how many are in the order) is drawn in CSS */}
            {p.label && <small>{p.label}</small>}
            {formatRupees(p.value)}
          </button>
        );
      })}
    </span>
  );
}

export default memo(AddToOrder);
