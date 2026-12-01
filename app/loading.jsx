export default function Loading() {
  return (
    <div className="px-6 pb-12 pt-28 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-6 w-40 animate-pulse rounded-full bg-white/10" />
        <div className="space-y-3">
          <div className="h-12 max-w-2xl animate-pulse rounded-2xl bg-white/10" />
          <div className="h-6 max-w-3xl animate-pulse rounded-2xl bg-white/5" />
          <div className="h-6 max-w-2xl animate-pulse rounded-2xl bg-white/5" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-52 animate-pulse rounded-3xl border border-white/10 bg-white/5"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
