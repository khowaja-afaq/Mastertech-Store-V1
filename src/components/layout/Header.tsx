import { Menu, Phone, Search, ShoppingBag, X } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { STORE_CONFIG } from '../../data/products';
import { useCart } from '../../hooks/useCart';
import { MastertechHorizontalLogo, MastertechMonogram } from '../brand/MastertechLogo';

const NAV_ITEMS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Insect Killers', to: '/category/insect-killers' },
  { label: 'LED Bulbs', to: '/category/led-bulbs' },
  { label: 'About', to: '/about' },
  { label: 'Track Order', to: '/track-order' },
];

export function Header() {
  const { totals, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchValue.trim();
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-brand-surface/95 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Mobile menu button + Brand Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 -ml-2 rounded-xl flex items-center justify-center text-brand-ink hover:bg-brand-subtle transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link
            to="/"
            aria-label="Mastertech Home"
            className="inline-flex items-center focus-visible:rounded-lg"
          >
            {/* Mobile: Monogram per Brand Identity Board */}
            <span className="inline-flex sm:hidden items-center gap-2">
              <MastertechMonogram className="h-7 w-auto" />
              <span className="font-display font-bold text-lg tracking-tight leading-none">
                <span className="text-brand-red">Master</span>
                <span className="text-brand-green">tech</span>
              </span>
            </span>
            {/* Tablet & Desktop: Horizontal Icon + Wordmark */}
            <span className="hidden sm:inline-flex">
              <MastertechHorizontalLogo />
            </span>
          </Link>
        </div>

        {/* Center: Primary Navigation Links (Desktop) */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-brand-green border-brand-green font-semibold'
                    : 'text-brand-muted border-transparent hover:text-brand-ink hover:border-brand-border'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Search + Cart Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="Search products"
            className="hidden lg:flex items-center relative"
          >
            <Search
              className="w-4 h-4 text-brand-muted absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search Cheetah products..."
              aria-label="Search Cheetah products"
              className="w-52 xl:w-60 h-10 pl-9 pr-3 rounded-[var(--radius-control)] bg-brand-canvas border border-brand-border text-sm text-brand-ink placeholder:text-brand-muted/80 focus:border-brand-green focus:bg-brand-surface focus:outline-none transition-colors"
            />
          </form>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart with ${totals.itemCount} item${totals.itemCount === 1 ? '' : 's'}`}
            className="relative h-10 px-3 sm:px-3.5 rounded-[var(--radius-control)] border border-brand-border bg-brand-canvas hover:border-brand-green hover:bg-brand-green-tint/60 text-brand-ink inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-[18px] h-[18px] text-brand-green" aria-hidden="true" />
            <span className="hidden sm:inline text-sm font-semibold">Cart</span>
            <span
              data-testid="header-cart-count"
              className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold tabular-nums inline-flex items-center justify-center ${
                totals.itemCount > 0
                  ? 'bg-brand-red text-white'
                  : 'bg-brand-subtle text-brand-muted'
              }`}
            >
              {totals.itemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-brand-ink/45 cursor-pointer"
          />

          <div className="relative z-10 w-[85%] max-w-xs bg-brand-surface h-full shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-4 h-14 border-b border-brand-border">
              <MastertechHorizontalLogo compact />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-brand-muted hover:text-brand-ink hover:bg-brand-subtle cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-brand-border">
              <form onSubmit={handleSearchSubmit} role="search" className="relative">
                <Search
                  className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search insect killer, LED bulb..."
                  aria-label="Search products"
                  className="w-full h-11 pl-9 pr-3 rounded-[var(--radius-control)] bg-brand-canvas border border-brand-border text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-green focus:outline-none"
                />
              </form>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
              {[
                { label: 'Home', to: '/' },
                ...NAV_ITEMS,
                { label: 'Contact & WhatsApp', to: '/contact' },
                { label: 'Shopping Cart', to: '/cart' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] px-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-green-tint text-brand-green-dark font-semibold'
                        : 'text-brand-ink hover:bg-brand-subtle'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="p-4 border-t border-brand-border bg-brand-canvas space-y-2 text-xs text-brand-muted">
              <div className="font-semibold text-brand-ink flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-brand-green" aria-hidden="true" />
                <span>Order Support</span>
              </div>
              <a
                href={`tel:${STORE_CONFIG.primaryPhoneRaw}`}
                className="block font-semibold text-brand-green-dark hover:underline"
              >
                {STORE_CONFIG.primaryPhoneDisplay}
              </a>
              <a
                href={`tel:${STORE_CONFIG.secondaryPhoneRaw}`}
                className="block font-medium text-brand-muted hover:text-brand-ink"
              >
                {STORE_CONFIG.secondaryPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
