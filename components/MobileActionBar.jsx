import { Navigation, Phone, ShoppingBag } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { site, whatsappLink } from '@/data/site';

/** Thumb-reach actions on phones: call, WhatsApp, order, directions. */
export default function MobileActionBar() {
  return (
    <nav className="action-bar" aria-label="Shortcuts">
      <a href={site.phone.href}>
        <Phone size={20} aria-hidden="true" />
        <span>Call</span>
      </a>
      <a href={whatsappLink('Hi Flavours Of Punjab!')} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon size={20} />
        <span>WhatsApp</span>
      </a>
      <button type="button" className="action-bar-primary" data-order aria-haspopup="dialog">
        <ShoppingBag size={20} aria-hidden="true" />
        <span>Order</span>
      </button>
      <a href={site.maps.directions} target="_blank" rel="noopener noreferrer">
        <Navigation size={20} aria-hidden="true" />
        <span>Directions</span>
      </a>
    </nav>
  );
}
