import { ArrowRight, Award, CheckCircle2, Factory, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MastertechBadgeLogo, MastertechHorizontalLogo } from '../components/brand/MastertechLogo';
import { STORE_CONFIG } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta({
    title: 'Our Story Since 1973 — Mastertech',
    description:
      'Learn about Mastertech and Siddiq Electric Industry—manufacturing original quality Cheetah consumer electrics in Pakistan since 1973.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      {/* Brand Story Header */}
      <section className="rounded-[var(--radius-card)] bg-gradient-to-br from-brand-green-dark via-brand-green to-[#2D9621] text-white p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <MastertechHorizontalLogo tone="white" />
            <p className="text-xs sm:text-sm font-medium text-white/85">
              {STORE_CONFIG.tagline} <span aria-hidden="true">·</span> Est. {STORE_CONFIG.foundedYear}
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
              Trusted by Pakistani Households Since {STORE_CONFIG.foundedYear}
            </h1>
            <p className="text-base text-white/90 leading-relaxed max-w-2xl">
              Mastertech represents the enduring manufacturing legacy of{' '}
              <strong>{STORE_CONFIG.manufacturer}</strong>. Through our Cheetah product line, we
              design practical, dependable everyday electrical essentials built specifically for
              Pakistani homes, shops, and families.
            </p>
            <p className="font-script text-2xl sm:text-3xl text-white/95 pt-1">
              {STORE_CONFIG.scriptTagline}
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <MastertechBadgeLogo className="w-32 h-32 sm:w-36 sm:h-36" />
          </div>
        </div>
      </section>

      {/* Quality Promise Pillars */}
      <section aria-labelledby="about-promise">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-brand-green">Our Quality Promise</p>
          <h2 id="about-promise" className="font-display font-bold text-2xl sm:text-3xl text-brand-ink mt-1">
            Customer Satisfaction Is Our Identity
          </h2>
          <p className="text-sm sm:text-base text-brand-muted mt-2 leading-relaxed">
            Every Cheetah Insect Killer and SMD Energy Saving LED Bulb carries our factory
            commitment to honest build quality, safe fitment, and transparent customer support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-6 shadow-[var(--shadow-card)] space-y-3">
            <span className="w-11 h-11 rounded-xl bg-brand-green-tint text-brand-green flex items-center justify-center">
              <Factory className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="font-display font-bold text-lg text-brand-ink">Made in Pakistan</h3>
            <p className="text-sm text-brand-muted leading-relaxed">
              Produced by {STORE_CONFIG.manufacturer} to suit local AC 220V, 50/60Hz household
              sockets and real everyday operating conditions across Pakistan.
            </p>
          </div>

          <div className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-6 shadow-[var(--shadow-card)] space-y-3">
            <span className="w-11 h-11 rounded-xl bg-brand-green-tint text-brand-green flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="font-display font-bold text-lg text-brand-ink">Original Quality Control</h3>
            <p className="text-sm text-brand-muted leading-relaxed">
              From durable bodies and solid brass 2-pin bases to protected electric grids and
              bright SMD diffusers, every batch is inspected before sealing.
            </p>
          </div>

          <div className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-6 shadow-[var(--shadow-card)] space-y-3">
            <span className="w-11 h-11 rounded-xl bg-brand-green-tint text-brand-green flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="font-display font-bold text-lg text-brand-ink">Direct Customer Care</h3>
            <p className="text-sm text-brand-muted leading-relaxed">
              Whether you are ordering a single home bulb or stocking a neighborhood electrical
              shop, you can reach our team directly by phone or WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Standards Summary */}
      <section className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-green">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>Stronger Together</span>
          </div>
          <h2 className="font-display font-bold text-2xl text-brand-ink">
            What You Can Expect From Every Mastertech Order
          </h2>
          <ul className="space-y-2.5 text-sm text-brand-ink">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
              <span>Authentic Cheetah branded packaging straight from Siddiq Electric Industry</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
              <span>Transparent specifications—no inflated claims or fabricated numbers</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
              <span>Nationwide Cash on Delivery with direct WhatsApp order tracking support</span>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
          <Link
            to="/shop"
            className="min-h-[46px] px-6 py-3 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>Explore Cheetah Products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="min-h-[46px] px-5 py-3 rounded-[var(--radius-control)] border border-brand-green text-brand-green-dark hover:bg-brand-green-tint font-display font-semibold text-sm inline-flex items-center transition-colors whitespace-nowrap"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
