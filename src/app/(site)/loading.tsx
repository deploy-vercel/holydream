/** Page skeleton shown while a page streams in (matches the reference site). */
export default function Loading() {
  return (
    <div aria-busy="true">
      <span role="status" className="sr-only">
        Loading page…
      </span>
      <div className="relative overflow-hidden bg-navy-900">
        <div className="container max-w-7xl py-12 md:py-16 lg:py-20 2xl:max-w-screen-2xl">
          <span className="block h-10 w-2/3 max-w-md animate-pulse rounded-lg bg-white/10 md:h-12" />
          <span className="mt-4 block h-4 w-1/2 max-w-sm animate-pulse rounded bg-white/10" />
          <span className="mt-6 block h-3.5 w-40 animate-pulse rounded bg-white/10" />
        </div>
        <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500" />
      </div>
      <div className="container max-w-7xl py-14 2xl:max-w-screen-2xl">
        <span className="skeleton-shimmer mx-auto block h-6 w-28 rounded-full" />
        <span className="skeleton-shimmer mx-auto mt-4 block h-8 w-72 max-w-full rounded-lg" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <span className="skeleton-shimmer block aspect-[16/10]" />
              <div className="space-y-3 p-6">
                <span className="skeleton-shimmer block h-5 w-2/3 rounded" />
                <span className="skeleton-shimmer block h-3.5 w-full rounded" />
                <span className="skeleton-shimmer block h-3.5 w-4/5 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
