import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — Mastertech Store',
    description: 'The page you requested could not be found on the Mastertech Store.',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-4">
      <p className="font-display font-bold text-5xl text-brand-green tabular-nums">404</p>
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-brand-muted max-w-md mx-auto">
        The link you followed may be outdated or moved. Return to our homepage or browse all
        Cheetah products.
      </p>
      <div className="pt-3 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] border border-brand-border hover:border-brand-green text-brand-ink font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/shop"
          className="min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span>Shop Products</span>
        </Link>
      </div>
    </div>
  );
}
