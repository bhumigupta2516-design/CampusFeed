'use client';

import { PortalShell } from '@/components/layout/PortalShell';
import { AnimatedCounter, PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function AdminAnalyticsPage() {
  const { colleges, events, categories, registrations, profiles } = useCampusFeed();

  const totalConfirmed = registrations.filter((r) => r.status === 'confirmed').length;

  return (
    <PortalShell
      role="admin"
      title="Platform Analytics"
      subtitle="Multi-college distribution, category demand, and moderation volume"
    >
      <PageTransition className="space-y-6">
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Users</p>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={profiles.length} />
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Tracked Events</p>
            <p className="mt-2 font-mono text-2xl font-bold text-violet-700">
              <AnimatedCounter value={events.length} />
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Preview Registrations</p>
            <p className="mt-2 font-mono text-2xl font-bold text-blue-700">
              <AnimatedCounter value={totalConfirmed} />
            </p>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-base font-bold text-slate-950">
              Multi-College Event Distribution
            </h2>
            <div className="mt-4 space-y-4">
              {colleges.map((col) => {
                const count = events.filter((e) => e.college_id === col.id).length;
                const pct = events.length > 0 ? Math.round((count / events.length) * 100) : 0;
                return (
                  <div key={col.id}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">
                        {col.name} {col.isFlagship ? '(Launch Campus)' : ''}
                      </span>
                      <span className="font-mono text-slate-600 tabular-nums">
                        {count} events ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-violet-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-base font-bold text-slate-950">
              Listings by Category
            </h2>
            <div className="mt-4 space-y-4">
              {categories.map((cat) => {
                const count = events.filter((e) => e.category_id === cat.id).length;
                const pct = events.length > 0 ? Math.round((count / events.length) * 100) : 0;
                return (
                  <div key={cat.id}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">{cat.name}</span>
                      <span className="font-mono text-slate-600 tabular-nums">{count}</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: cat.accent_hex }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </PageTransition>
    </PortalShell>
  );
}
