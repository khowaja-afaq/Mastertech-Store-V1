import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/product/ProductCard';
import { ProductSkeleton } from '../components/product/ProductSkeleton';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import { getCategoryBySlug, getProducts } from '../lib/api';
import { getAvailableBulbColors, getCatalogPriceBounds } from '../lib/catalog';
import { formatPKR } from '../lib/format';
import type { CategoryInfo, Product, ProductCategorySlug, ProductSortOption } from '../types/product';

export function ShopPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const routeCategory =
    slug === 'insect-killers' || slug === 'led-bulbs' ? (slug as ProductCategorySlug) : undefined;
  const searchQuery = searchParams.get('q') ?? '';

  const priceBounds = useMemo(() => getCatalogPriceBounds(PRODUCTS), []);
  const availableColors = useMemo(() => getAvailableBulbColors(PRODUCTS), []);

  const [categoryFilter, setCategoryFilter] = useState<ProductCategorySlug | 'all'>(
    routeCategory ?? 'all'
  );
  const [maxPrice, setMaxPrice] = useState<number>(priceBounds.max);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<ProductSortOption>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [categoryInfo, setCategoryInfo] = useState<CategoryInfo | undefined>(undefined);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCategoryFilter(routeCategory ?? 'all');
  }, [routeCategory]);

  useEffect(() => {
    let active = true;
    if (routeCategory) {
      getCategoryBySlug(routeCategory).then((info) => {
        if (active) setCategoryInfo(info);
      });
    } else {
      setCategoryInfo(undefined);
    }
    return () => {
      active = false;
    };
  }, [routeCategory]);

  usePageMeta({
    title: categoryInfo
      ? `${categoryInfo.name} — Mastertech Store`
      : searchQuery
        ? `Search "${searchQuery}" — Mastertech Store`
        : 'Shop All Products — Mastertech Store',
    description:
      categoryInfo?.description ??
      'Browse original Mastertech & Cheetah electric insect killers and SMD energy saving LED bulbs with Cash on Delivery across Pakistan.',
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    // Tiny async tick lets skeletons render smoothly when transitioning routes/filters
    const timer = window.setTimeout(() => {
      getProducts({
        category: categoryFilter,
        searchQuery,
        maxPrice,
        color: selectedColor,
        inStockOnly,
        sortBy,
      }).then((list) => {
        if (active) {
          setProducts(list);
          setLoading(false);
        }
      });
    }, 120);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [categoryFilter, searchQuery, maxPrice, selectedColor, inStockOnly, sortBy]);

  const hasActiveFilters =
    (!routeCategory && categoryFilter !== 'all') ||
    maxPrice < priceBounds.max ||
    Boolean(selectedColor) ||
    inStockOnly ||
    Boolean(searchQuery);

  const clearAllFilters = () => {
    if (!routeCategory) setCategoryFilter('all');
    setMaxPrice(priceBounds.max);
    setSelectedColor('');
    setInStockOnly(false);
    if (searchQuery) {
      searchParams.delete('q');
      setSearchParams(searchParams);
    }
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-display font-semibold text-sm text-brand-ink mb-3">Category</h3>
        <div className="space-y-1.5">
          {[
            { slug: 'all' as const, label: 'All Products' },
            ...CATEGORIES.map((c) => ({ slug: c.slug, label: c.name })),
          ].map((opt) => {
            const active = categoryFilter === opt.slug;
            return (
              <button
                key={opt.slug}
                type="button"
                onClick={() => setCategoryFilter(opt.slug)}
                aria-pressed={active}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand-green-tint text-brand-green-dark font-semibold'
                    : 'text-brand-muted hover:bg-brand-subtle hover:text-brand-ink'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-5 border-t border-brand-border">
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="price-range-slider" className="font-display font-semibold text-sm text-brand-ink">
            Max Price
          </label>
          <span className="text-xs font-semibold text-brand-green tabular-nums">
            Up to {formatPKR(maxPrice)}
          </span>
        </div>
        <input
          id="price-range-slider"
          type="range"
          min={priceBounds.min}
          max={priceBounds.max}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-brand-green cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-brand-muted tabular-nums mt-1">
          <span>{formatPKR(priceBounds.min)}</span>
          <span>{formatPKR(priceBounds.max)}</span>
        </div>
      </div>

      {/* Bulb Color Filter */}
      <div className="pt-5 border-t border-brand-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-semibold text-sm text-brand-ink">LED Bulb Color</h3>
          {selectedColor && (
            <button
              type="button"
              onClick={() => setSelectedColor('')}
              className="text-xs text-brand-red hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
        <div className="space-y-1.5">
          {availableColors.map((col) => {
            const active = selectedColor === col.label;
            const dotStyle = col.secondarySwatchHex
              ? {
                  background: `linear-gradient(135deg, ${col.swatchHex} 50%, ${col.secondarySwatchHex} 50%)`,
                }
              : { backgroundColor: col.swatchHex };
            return (
              <button
                key={col.label}
                type="button"
                onClick={() => setSelectedColor(active ? '' : col.label)}
                aria-pressed={active}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand-green-tint text-brand-green-dark font-semibold'
                    : 'text-brand-muted hover:bg-brand-subtle hover:text-brand-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-4 h-4 rounded-full border border-brand-ink/25 shrink-0"
                  style={dotStyle}
                />
                <span>{col.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="pt-5 border-t border-brand-border">
        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="font-display font-semibold text-sm text-brand-ink">In Stock Only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 rounded accent-brand-green cursor-pointer"
          />
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full min-h-[40px] px-4 py-2 rounded-[var(--radius-control)] border border-brand-border hover:border-brand-red text-sm font-semibold text-brand-red transition-colors cursor-pointer"
        >
          Reset All Filters
        </button>
      )}
    </div>
  );

  // Invalid category slug fallback message
  if (slug && !routeCategory) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
          Category Not Found
        </h1>
        <p className="text-brand-muted mt-2">
          We could not find a category matching &ldquo;{slug}&rdquo;.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-[var(--radius-control)] bg-brand-red text-white font-semibold text-sm hover:bg-brand-red-dark transition-colors"
        >
          View All Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumb & Header */}
      <nav aria-label="Breadcrumb" className="text-xs text-brand-muted mb-4 flex items-center gap-2">
        <Link to="/" className="hover:text-brand-green">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/shop" className="hover:text-brand-green">
          Shop
        </Link>
        {categoryInfo && (
          <>
            <span aria-hidden="true">/</span>
            <span className="text-brand-ink font-medium">{categoryInfo.name}</span>
          </>
        )}
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-brand-border">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
            {categoryInfo ? categoryInfo.name : 'All Cheetah Products'}
          </h1>
          <p className="text-sm text-brand-muted mt-1.5 max-w-2xl">
            {categoryInfo
              ? categoryInfo.description
              : 'Original Mastertech & Cheetah electrical products manufactured in Pakistan by Siddiq Electric Industry.'}
          </p>
          {searchQuery && (
            <p className="text-sm text-brand-green-dark font-medium mt-2">
              Showing results for &ldquo;{searchQuery}&rdquo;{' '}
              <button
                type="button"
                onClick={clearAllFilters}
                className="underline text-brand-red ml-2 cursor-pointer"
              >
                Clear search
              </button>
            </p>
          )}
        </div>

        {/* Sort & Mobile Filter Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden min-h-[42px] px-4 py-2 rounded-[var(--radius-control)] border border-brand-border bg-brand-surface text-sm font-semibold text-brand-ink inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <SlidersHorizontal className="w-4 h-4 text-brand-green" aria-hidden="true" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="shop-sort" className="text-xs font-medium text-brand-muted whitespace-nowrap">
              Sort by
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ProductSortOption)}
              className="min-h-[42px] px-3 py-2 rounded-[var(--radius-control)] border border-brand-border bg-brand-surface text-sm font-medium text-brand-ink focus:border-brand-green focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid: Sidebar + Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Desktop Filter Sidebar */}
        <aside
          aria-label="Product filters"
          className="hidden lg:block lg:col-span-3 bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-5 h-fit sticky top-24"
        >
          {renderFilterControls()}
        </aside>

        {/* Product Results */}
        <div className="lg:col-span-9">
          <div className="flex items-center justify-between text-xs text-brand-muted mb-4">
            <span className="tabular-nums">
              {loading ? 'Loading products...' : `${products.length} product${products.length === 1 ? '' : 's'} shown`}
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              <ProductSkeleton />
              <ProductSkeleton />
              <ProductSkeleton />
            </div>
          ) : products.length === 0 ? (
            <div className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border p-10 text-center">
              <h2 className="font-display font-bold text-lg text-brand-ink">
                No matching products found
              </h2>
              <p className="text-sm text-brand-muted mt-1.5 max-w-md mx-auto">
                Try adjusting your price range, color filter, or search term to view available
                Cheetah products.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 min-h-[42px] px-5 py-2.5 rounded-[var(--radius-control)] bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 bg-brand-ink/45 cursor-pointer"
          />

          <div className="relative z-10 bg-brand-surface rounded-t-2xl max-h-[82vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-brand-border">
              <h2 className="font-display font-bold text-base text-brand-ink">Filter Products</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filter drawer"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-brand-muted hover:text-brand-ink hover:bg-brand-subtle cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5">{renderFilterControls()}</div>

            <div className="p-4 border-t border-brand-border bg-brand-canvas">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full min-h-[46px] rounded-[var(--radius-control)] bg-brand-green hover:bg-brand-green-dark text-white font-display font-semibold text-sm cursor-pointer"
              >
                Show {products.length} Result{products.length === 1 ? '' : 's'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
