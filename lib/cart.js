'use client';
import { useMemo, useSyncExternalStore } from 'react';
import { formatRupees, getItem, priceList } from '@/data/menu';

/**
 * The guest's order, built from the menu and sent to the restaurant on
 * WhatsApp. Kept in localStorage so it survives a refresh or a visit to the
 * menu page. Prices are always re-read from data/menu.js, so a price change
 * in the menu also updates orders that were started before it.
 */

const KEY = 'fop-order-v1';
const EMPTY = { lines: [] };
let state = EMPTY;
let loaded = false;
const listeners = new Set();
let storageBound = false;

const lineKey = (slug, portion) => `${slug}|${portion ?? ''}`;

/** Price for one portion of a menu item, or undefined if it has none. */
export function portionPrice(item, portion) {
  const list = priceList(item);
  if (!list.length) return undefined;
  if (!portion) return list.length === 1 ? list[0].value : undefined;
  return list.find((p) => p.label === portion)?.value;
}

function fresh(lines) {
  // Drop anything that is no longer on the menu and refresh names and prices.
  return lines.flatMap((line) => {
    try {
      const item = getItem(line.slug);
      const price = portionPrice(item, line.portion);
      const qty = Math.max(1, Math.min(50, Math.round(Number(line.qty) || 1)));
      return price ? [{ slug: item.slug, name: item.name, portion: line.portion || null, price, qty }] : [];
    } catch {
      return [];
    }
  });
}

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) || 'null');
    if (saved?.lines?.length) state = { lines: fresh(saved.lines) };
  } catch {
    // Storage blocked or corrupt: start with an empty order.
  }
}

function commit(lines) {
  state = { lines };
  try {
    if (lines.length) window.localStorage.setItem(KEY, JSON.stringify(state));
    else window.localStorage.removeItem(KEY);
  } catch {
    // The order still works for this visit.
  }
  listeners.forEach((fn) => fn());
}

export const cart = {
  subscribe(fn) {
    load();
    // One listener for changes made in another tab, shared by every subscriber.
    if (!storageBound) {
      storageBound = true;
      window.addEventListener('storage', (e) => {
        if (e.key !== KEY) return;
        loaded = false;
        state = EMPTY;
        load();
        listeners.forEach((listener) => listener());
      });
    }
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  get() {
    load();
    return state;
  },
  add(slug, portion = null) {
    load();
    const item = getItem(slug);
    const price = portionPrice(item, portion);
    if (!price) return null;
    const key = lineKey(slug, portion);
    const existing = state.lines.find((l) => lineKey(l.slug, l.portion) === key);
    const lines = existing
      ? state.lines.map((l) => (l === existing ? { ...l, qty: Math.min(50, l.qty + 1) } : l))
      : [...state.lines, { slug: item.slug, name: item.name, portion, price, qty: 1 }];
    commit(lines);
    return lines.find((l) => lineKey(l.slug, l.portion) === key);
  },
  setQty(slug, portion, qty) {
    const key = lineKey(slug, portion);
    const lines =
      qty <= 0
        ? state.lines.filter((l) => lineKey(l.slug, l.portion) !== key)
        : state.lines.map((l) => (lineKey(l.slug, l.portion) === key ? { ...l, qty: Math.min(50, qty) } : l));
    commit(lines);
  },
  clear() {
    commit([]);
  },
};

export function useCart() {
  return useSyncExternalStore(cart.subscribe, cart.get, () => EMPTY);
}

/** "portion=qty;…" for one dish: a plain string, so it only changes when that dish does. */
function dishKey(slug) {
  load();
  return state.lines
    .filter((l) => l.slug === slug)
    .map((l) => `${l.portion ?? ''}=${l.qty}`)
    .join(';');
}

/**
 * How many of each portion of one dish are in the order (portion label, or
 * '' for a dish with one price, mapped to a quantity). A price button only
 * re-renders when its own dish changes, not on every change to the order.
 */
export function useDishInOrder(slug) {
  const key = useSyncExternalStore(cart.subscribe, () => dishKey(slug), () => '');
  return useMemo(
    () =>
      new Map(
        key
          ? key.split(';').map((part) => {
              const at = part.lastIndexOf('=');
              return [part.slice(0, at), Number(part.slice(at + 1))];
            })
          : [],
      ),
    [key],
  );
}

export const cartCount = (lines) => lines.reduce((n, l) => n + l.qty, 0);
export const cartTotal = (lines) => lines.reduce((n, l) => n + l.qty * l.price, 0);

/** The WhatsApp message for the order. */
export function cartMessage(lines, note = '') {
  const list = lines
    .map((l) => `• ${l.qty} × ${l.name}${l.portion ? ` (${l.portion})` : ''} – ${formatRupees(l.qty * l.price)}`)
    .join('\n');
  const extra = note.trim() ? `\nNote: ${note.trim()}` : '';
  return `Hi Flavours Of Punjab! I'd like to order:\n${list}\nMenu total: ${formatRupees(cartTotal(lines))}${extra}\n\nDelivery address (or "pickup"): `;
}
