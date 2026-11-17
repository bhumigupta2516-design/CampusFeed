export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="aspect-4/3 w-full animate-pulse bg-slate-200" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200" />
        <div className="h-5 w-5/6 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
        <div className="flex items-center justify-between pt-3">
          <div className="h-3 w-20 animate-pulse rounded bg-slate-200" />
          <div className="h-8 w-24 animate-pulse rounded-lg bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
