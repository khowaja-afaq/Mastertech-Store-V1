import { ArrowRight, CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MastertechHorizontalLogo } from '../components/brand/MastertechLogo';
import { FeatureCircleIcon } from '../components/product/FeatureCircleIcon';
import { ProductCard } from '../components/product/ProductCard';
import { ProductSkeleton } from '../components/product/ProductSkeleton';
import { ProductVisual } from '../components/product/ProductVisual';
import { STORE_CONFIG } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import { getCategories, getProducts } from '../lib/api';
import { buildWhatsAppUrl } from '../lib/format';
import type { CategoryInfo, Product } from '../types/product';

const WHY_MASTERTECH = [
  {
    title: 'Original Quality',
    description:
      'Manufactured directly by Siddiq Electric Industry with strict quality checks before dispatch.',
    icon: 'quality' as const,
    ringColor: 'green' as const,
  },
  {
    title: 'Durable Body',
    description:
      'Sturdy housings and solid brass 2-pin base fits designed for daily Pakistani household conditions.',
    icon: 'durable' as const,
    ringColor: 'red' as const,
  },
  {
    title: 'Energy Efficient',
    description:
      'Low-consumption SMD LED and UV lamp engineering built to save electricity every day.',
    icon: 'energy' as const,
    ringColor: 'green' as const,
  },
  {
    title: 'Easy to Use',
    description:
      'Simple plug-in fit, removable easy-clean trays, and dependable nationwide Cash on Delivery.',
    icon: 'easy' as const,
    ringColor: 'red' as const,
  },
];

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryInfo[]>([]);
  const [loading, setLoading] = useState(true);

  usePageMeta({
    title: 'Mastertech — Original Quality Consumer Electrics Since 1973',
    description:
      'Shop original Cheetah Insect Killers and SMD Energy Saving LED Bulbs manufactured by Siddiq Electric Industry in Pakistan. Cash on Delivery nationwide.',
  });

  useEffect(() => {
    let active = true;
    Promise.all([getProducts(), getCategories()]).then(([prods, cats]) => {
      if (active) {
        setProducts(prods);
        setCategories(cats);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Mastertech! I would like to order Cheetah products.'
  );

  return (
    <div>
      {/* 1. HERO SECTION — Brand-green gradient, white wordmark, headline, dual CTAs, product imagery right */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-green-dark via-brand-green to-[#2D9621] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/8 blur-3xl"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <MastertechHorizontalLogo tone="white" />
                <span className="font-script text-2xl sm:text-[28px] text-white/95 leading-none">
                  {STORE_CONFIG.scriptTagline}
                </span>
              </div>

              <p className="text-xs sm:text-sm font-medium tracking-wide text-white/85">
                {STORE_CONFIG.tagline} <span aria-hidden="true">·</span> Trusted Since {STORE_CONFIG.foundedYear}
              </p>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] tracking-tight text-white">
                {STORE_CONFIG.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-white/88 leading-relaxed max-w-xl">
                Original Cheetah electric insect killers and energy-saving SMD LED bulbs,
                crafted in Pakistan by {STORE_CONFIG.manufacturer} for reliable everyday performance.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/shop"
                  className="min-h-[48px] px-6 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm sm:text-base inline-flex items-center gap-2 shadow-md transition-colors whitespace-nowrap"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 py-3 rounded-[var(--radius-control)] border-2 border-white/85 text-white hover:bg-white hover:text-brand-green-dark font-display font-semibold text-sm sm:text-base inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Call / WhatsApp</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm text-white/85">
                <span>Cash on Delivery Nationwide</span>
                <span aria-hidden="true">·</span>
                <span>Made in Pakistan</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{STORE_CONFIG.primaryPhoneDisplay}</span>
              </div>
            </div>

            {/* Right Product Imagery Showcase */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                <Link
                  to="/product/cheetah-insect-killer"
                  className="group bg-brand-surface rounded-[var(--radius-card)] p-3 sm:p-4 shadow-xl transition-transform duration-200 hover:-translate-y-1 flex flex-col"
                >
                  <div className="aspect-[4/4.2] w-full rounded-xl overflow-hidden bg-brand-subtle">
                    <ProductVisual
                      src="/products/cheetah-insect-killer/plug-in-main.jpg"
                      alt="Cheetah Insect Killer Lamp"
                      productName="Cheetah Insect Killer"
                      variantLabel="Plug-in & Standing"
                      fallbackKind="insect-plugin"
                    />
                  </div>
                  <div className="mt-3 px-1">
                    <p className="text-[11px] font-medium text-brand-green">Cheetah · AC 220V</p>
                    <p className="font-display font-semibold text-sm sm:text-base text-brand-ink group-hover:text-brand-green transition-colors">
                      Insect Killer Lamp
                    </p>
                  </div>
                </Link>

                <Link
                  to="/product/cheetah-smd-energy-saving-bulb"
                  className="group bg-brand-surface rounded-[var(--radius-card)] p-3 sm:p-4 shadow-xl transition-transform duration-200 hover:-translate-y-1 flex flex-col sm:mt-6"
                >
                  <div className="aspect-[4/4.2] w-full rounded-xl overflow-hidden bg-brand-subtle">
                    <ProductVisual
                      src="/products/cheetah-smd-energy-saving-bulb/bulb-golden.jpg"
                      alt="Cheetah SMD Energy Saving LED Bulb"
                      productName="Cheetah SMD LED Bulb"
                      variantLabel="5 Vivid Colors"
                      fallbackKind="bulb-color"
                      swatchHex="#E5A817"
                    />
                  </div>
                  <div className="mt-3 px-1">
                    <p className="text-[11px] font-medium text-brand-green">Cheetah · 5 Colors</p>
                    <p className="font-display font-semibold text-sm sm:text-base text-brand-ink group-hover:text-brand-green transition-colors">
                      SMD Energy Saving Bulb
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY TILES (2): Insect Killers & LED Bulbs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-semibold text-brand-green tracking-wide">
              Shop by Category
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink mt-1">
              Essential Home Electrics
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold text-brand-green hover:text-brand-green-dark inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>View all products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-200 hover:-translate-y-0.5 overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
            >
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-brand-subtle overflow-hidden">
                <img
                  src={cat.posterSrc}
                  alt={`${cat.name} official Cheetah product poster`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_36%] transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-brand-green font-medium">{cat.tagline}</p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-ink mt-1 group-hover:text-brand-green transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-brand-muted mt-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red group-hover:gap-2.5 transition-all">
                  <span>Explore {cat.shortName}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS GRID (4-up desktop / 2-up mobile) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-semibold text-brand-green tracking-wide">
              Cheetah Collection
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink mt-1">
              Featured Products
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold text-brand-green hover:text-brand-green-dark inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Open full catalog</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {loading ? (
            <>
              <ProductSkeleton />
              <ProductSkeleton />
            </>
          ) : (
            <>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}

              {/* Balanced companion card on desktop while catalog starts with 2 hero SKUs */}
              <div className="col-span-2 bg-brand-surface rounded-[var(--radius-card)] border border-brand-border shadow-[var(--shadow-card)] p-6 sm:p-7 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="text-xs font-semibold text-brand-green">
                    Direct Factory Supply · {STORE_CONFIG.manufacturer}
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-ink leading-snug">
                    Retail &amp; Wholesale Orders Across Pakistan
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Every Cheetah appliance is engineered and packed in Pakistan. Order single units
                    with Cash on Delivery, or reach our sales desk on WhatsApp for shopkeeper carton
                    pricing and upcoming Mastertech product releases.
                  </p>

                  <ul className="space-y-2 text-sm text-brand-ink pt-1">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                      <span>Original factory-sealed Cheetah packaging</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                      <span>Nationwide Cash on Delivery ({STORE_CONFIG.expectedDeliveryWindow})</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                      <span>Dedicated WhatsApp support before &amp; after purchase</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-brand-border flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="min-h-[42px] px-4 py-2 rounded-[var(--radius-control)] bg-brand-green hover:bg-brand-green-dark text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>Dealer &amp; Bulk Inquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/about"
                    className="min-h-[42px] px-4 py-2 rounded-[var(--radius-control)] border border-brand-border hover:border-brand-green text-brand-ink text-sm font-semibold inline-flex items-center transition-colors whitespace-nowrap"
                  >
                    Our 1973 Heritage
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 4. "WHY MASTERTECH" TRUST STRIP (4 icon cards mirroring poster icon-in-circle style) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <p className="text-xs font-semibold text-brand-green tracking-wide">
            Why Mastertech
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink mt-1">
            Built for Everyday Pakistani Homes
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_MASTERTECH.map((item) => (
            <div
              key={item.title}
              className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-6 text-center flex flex-col items-center shadow-[var(--shadow-card)]"
            >
              <FeatureCircleIcon icon={item.icon} ringColor={item.ringColor} size="lg" />
              <h3 className="font-display font-bold text-base text-brand-ink mt-4">
                {item.title}
              </h3>
              <p className="text-sm text-brand-muted mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SOCIAL PROOF BAND — "Trusted by customers since 1973" */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="bg-brand-green-tint rounded-[var(--radius-card)] border border-brand-green/15 px-6 py-10 sm:px-10 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-green-dark">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{STORE_CONFIG.manufacturer} · Made in Pakistan</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
                Trusted by Customers Since {STORE_CONFIG.foundedYear}
              </h2>
              <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-2xl">
                For more than five decades, families and electrical retailers across Pakistan have
                chosen Mastertech and Cheetah for practical, durable electrical products that stand
                the test of daily use—backed by honest service and original quality.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-brand-green/15 pt-6 lg:pt-0 lg:pl-8">
              <div>
                <p className="font-display font-bold text-2xl sm:text-3xl text-brand-green tabular-nums">
                  1973
                </p>
                <p className="text-xs text-brand-muted mt-1">Year Founded</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl sm:text-3xl text-brand-green">
                  COD
                </p>
                <p className="text-xs text-brand-muted mt-1">Cash on Delivery</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl sm:text-3xl text-brand-green">
                  100%
                </p>
                <p className="text-xs text-brand-muted mt-1">Original Factory</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHATSAPP ORDER CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="rounded-[var(--radius-card)] bg-brand-ink text-white px-6 py-9 sm:px-10 sm:py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-brand-green-light tracking-wide">
              Fast Direct Ordering
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Prefer Ordering Directly on WhatsApp?
            </h2>
            <p className="text-sm sm:text-base text-white/80">
              Send us the product name, variant, and delivery city. Our team confirms your Cash on
              Delivery order quickly on{' '}
              <span className="font-semibold text-white tabular-nums">
                {STORE_CONFIG.primaryPhoneDisplay}
              </span>{' '}
              or{' '}
              <span className="font-semibold text-white tabular-nums">
                {STORE_CONFIG.secondaryPhoneDisplay}
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] px-5 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
            <a
              href={`tel:+${STORE_CONFIG.primaryPhoneRaw}`}
              className="min-h-[46px] px-5 py-3 rounded-[var(--radius-control)] border border-white/30 hover:bg-white/10 text-white font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {STORE_CONFIG.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
