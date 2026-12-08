import Link from 'next/link';
import { ArrowUpRight, BookOpen, CalendarCheck, MapPin, ShoppingBag } from 'lucide-react';
import OpenStatus from './OpenStatus';
import { site, whatsappLink } from '@/data/site';
import { dishCount } from '@/data/menu';

/** The four things most guests come for, one tap each. */
export default function QuickActions() {
  return (
    <nav className="quick container" aria-label="Quick actions">
      <button type="button" className="quick-tile quick-tile--primary" data-order data-cursor="Order" aria-haspopup="dialog">
        <ShoppingBag size={24} aria-hidden="true" />
        <strong>Order online</strong>
        <span>WhatsApp, Swiggy, Zomato or a call</span>
        <ArrowUpRight className="quick-arrow" size={20} aria-hidden="true" />
      </button>
      <Link href="/menu" className="quick-tile" data-cursor="Menu">
        <BookOpen size={24} aria-hidden="true" />
        <strong>See the menu</strong>
        <span>{dishCount} dishes · tap a price to add it</span>
        <ArrowUpRight className="quick-arrow" size={20} aria-hidden="true" />
      </Link>
      <a
        className="quick-tile"
        href={whatsappLink('Hi Flavours Of Punjab! I would like to book a table for ___ people on ___ at ___.')}
        target="_blank"
        rel="noopener noreferrer"
      >
        <CalendarCheck size={24} aria-hidden="true" />
        <strong>Book a table</strong>
        <span>Send us the day, time and guests</span>
        <ArrowUpRight className="quick-arrow" size={20} aria-hidden="true" />
      </a>
      <a className="quick-tile" href={site.maps.directions} target="_blank" rel="noopener noreferrer">
        <MapPin size={24} aria-hidden="true" />
        <strong>Get directions</strong>
        <OpenStatus />
        <ArrowUpRight className="quick-arrow" size={20} aria-hidden="true" />
      </a>
    </nav>
  );
}
