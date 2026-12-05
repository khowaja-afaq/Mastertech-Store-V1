export function ProductSkeleton() {
  return (
    <div
      className="bg-brand-surface rounded-[var(--radius-card)] border border-brand-border overflow-hidden animate-pulse flex flex-col"
      aria-hidden="true"
    >
      <div className="aspect-[4/3] w-full bg-brand-subtle" />
      <div className="p-4 sm:p-5 space-y-3">
        <div className="h-3 w-28 bg-brand-subtle rounded" />
        <div className="h-5 w-3/4 bg-brand-subtle rounded" />
        <div className="h-3.5 w-full bg-brand-subtle rounded" />
        <div className="h-3.5 w-2/3 bg-brand-subtle rounded" />
        <div className="pt-3 space-y-2">
          <div className="h-6 w-24 bg-brand-subtle rounded" />
          <div className="h-10 w-full bg-brand-subtle rounded-[var(--radius-control)]" />
        </div>
      </div>
    </div>
  );
}
