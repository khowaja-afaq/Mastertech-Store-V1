import { Award, Handshake, HeartHandshake, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STORE_CONFIG } from '../../data/products';
import { buildWhatsAppUrl } from '../../lib/format';
import { MastertechBadgeLogo } from '../brand/MastertechLogo';

export function Footer() {
  const waHref = buildWhatsAppUrl(
    'Assalam-o-Alaikum Mastertech! I need assistance with your products.'
  );

  return (
    <footer className="bg-brand-green-dark text-white mt-16">
      {/* Trust Row mirroring the bottom strip of the official posters */}
      <div className="border-b border-white/12 bg-brand-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-white" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display font-semibold text-sm tracking-tight text-white">
                  Original Quality Products
                </p>
                <p className="text-xs text-white/80">Direct from {STORE_CONFIG.manufacturer}</p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3">
              <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <Handshake className="w-5 h-5 text-white" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display font-semibold text-sm tracking-tight text-white">
                  Trusted by Customers Since {STORE_CONFIG.foundedYear}
                </p>
                <p className="text-xs text-white/80">Over five decades of Pakistani reliability</p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3">
              <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-5 h-5 text-white" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display font-semibold text-sm tracking-tight text-white">
                  Your Satisfaction, Our Priority
                </p>
                <p className="text-xs text-white/80">Nationwide Cash on Delivery &amp; WhatsApp support</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Badge Column */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" aria-label="Mastertech Home" className="inline-block">
              <MastertechBadgeLogo className="w-24 h-24" />
            </Link>
            <div>
              <p className="font-display text-sm font-semibold text-white tracking-wide">
                {STORE_CONFIG.tagline}
              </p>
              <p className="font-script text-2xl text-white/95 mt-1">
                {STORE_CONFIG.scriptTagline}
              </p>
              <p className="text-sm text-white/75 mt-2 max-w-xs leading-relaxed">
                Official consumer electrics storefront for Cheetah products manufactured in Pakistan by{' '}
                {STORE_CONFIG.manufacturer}.
              </p>
            </div>
          </div>

          {/* Shop Links */}
          <div className="md:col-span-2">
            <h2 className="font-display font-semibold text-sm text-white mb-4">Products</h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/category/insect-killers" className="hover:text-white transition-colors">
                  Insect Killers
                </Link>
              </li>
              <li>
                <Link to="/category/led-bulbs" className="hover:text-white transition-colors">
                  SMD LED Bulbs
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-3">
            <h2 className="font-display font-semibold text-sm text-white mb-4">Customer Care</h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/track-order" className="hover:text-white transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Our Story Since 1973
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Wholesale Inquiry
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-white transition-colors">
                  Cash on Delivery Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Numbers */}
          <div className="md:col-span-3">
            <h2 className="font-display font-semibold text-sm text-white mb-4">Call or WhatsApp</h2>
            <div className="space-y-3 text-sm">
              <a
                href={`tel:+${STORE_CONFIG.primaryPhoneRaw}`}
                className="flex items-center gap-2.5 text-white hover:text-white/85 transition-colors font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4 text-brand-green-light shrink-0" aria-hidden="true" />
                <span>{STORE_CONFIG.primaryPhoneDisplay}</span>
              </a>
              <a
                href={`tel:+${STORE_CONFIG.secondaryPhoneRaw}`}
                className="flex items-center gap-2.5 text-white/90 hover:text-white transition-colors font-medium tabular-nums"
              >
                <Phone className="w-4 h-4 text-brand-green-light shrink-0" aria-hidden="true" />
                <span>{STORE_CONFIG.secondaryPhoneDisplay}</span>
              </a>
              <div className="pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[var(--radius-control)] bg-white text-brand-green-dark hover:bg-brand-green-tint text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.brandName} · {STORE_CONFIG.manufacturer}. All rights reserved.
          </p>
          <p>Made in Pakistan · Cash on Delivery Nationwide</p>
        </div>
      </div>
    </footer>
  );
}
