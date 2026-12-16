export default function DashboardLoading() {
  return (
    <div aria-busy="true" className="animate-pulse">
      <span role="status" className="sr-only">
        Loading…
      </span>
      <div className="h-8 w-56 rounded-lg bg-surface-2" />
      <div className="mt-2 h-4 w-80 max-w-full rounded bg-surface-2" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-24 rounded-2xl bg-surface-2" />
        ))}
      </div>
      <div className="mt-6 h-80 rounded-2xl bg-surface-2" />
    </div>
  );
}
