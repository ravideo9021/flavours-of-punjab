import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { InstagramIcon, SwiggyIcon, WhatsAppIcon, ZomatoIcon } from './BrandIcons';
import { site, whatsappLink } from '@/data/site';
import { hoursSummary } from '@/lib/hours';

export default function Footer() {
  const { address } = site;
  return (
    <footer className="site-footer theme-red">
      <div className="container footer-cta">
        <div>
          <p className="script">Hungry?</p>
          <h2 data-split>
            Order now, or come and eat with us <em>on Shankar Road.</em>
          </h2>
        </div>
        <div className="footer-cta-actions">
          <button
            type="button"
            className="btn btn-gold btn-lg"
            data-order
            data-magnetic
            data-cursor="Order"
            aria-haspopup="dialog"
          >
            Order online <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <a className="btn btn-outline btn-lg" href={site.phone.href} data-magnetic>
            <Phone size={17} aria-hidden="true" /> {site.phone.display}
          </a>
        </div>
      </div>

      <div className="container footer-grid">
        <nav className="footer-col" aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            <li><Link href="/menu">Full menu</Link></li>
            <li><Link href="/#dishes">Signature dishes</Link></li>
            <li><Link href="/#meals">Ready-made meals</Link></li>
            <li><Link href="/#events">Events &amp; catering</Link></li>
            <li><Link href="/#reviews">Reviews</Link></li>
            <li><Link href="/#faq">FAQ</Link></li>
          </ul>
        </nav>

        <div className="footer-col">
          <h2>Visit</h2>
          <address>
            <p>
              <a href={site.maps.place} target="_blank" rel="noopener noreferrer">
                {address.street}
                <br />
                {address.locality}, {address.city} {address.postalCode}
              </a>
            </p>
            <p>{hoursSummary()}</p>
          </address>
        </div>

        <div className="footer-col">
          <h2>Contact</h2>
          <p>
            <a className="footer-phone" href={site.phone.href}>
              {site.phone.display}
            </a>
          </p>
          <p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {site.whatsapp.display}
            </a>
          </p>
        </div>

        <div className="footer-col">
          <h2>Offers &amp; festival specials</h2>
          <p>Hear about new dishes, festive feasts and offers first. No spam, just good food.</p>
          <div className="footer-socials">
            <a
              href={whatsappLink('Hi Flavours Of Punjab! Please add me to your offers and updates list.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get offers on WhatsApp"
            >
              <WhatsAppIcon size={20} />
            </a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href={site.order.swiggy} target="_blank" rel="noopener noreferrer" aria-label="Order on Swiggy">
              <SwiggyIcon size={20} />
            </a>
            <a href={site.order.zomato} target="_blank" rel="noopener noreferrer" aria-label="Order on Zomato">
              <ZomatoIcon size={30} />
            </a>
          </div>
        </div>
      </div>

      <p className="footer-wordmark" aria-hidden="true" data-letters>
        Flavours of Punjab
      </p>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p lang="pa" className="footer-pa">
          ਪੰਜਾਬ ਦੇ ਸੁਆਦ
        </p>
      </div>
    </footer>
  );
}
