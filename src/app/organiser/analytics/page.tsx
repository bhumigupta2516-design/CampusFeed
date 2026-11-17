'use client';

import { PortalShell } from '@/components/layout/PortalShell';
import { AnimatedCounter, PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function OrganiserAnalyticsPage() {
  const { events, publishedEvents } = useCampusFeed();

  const totalCapacity = publishedEvents.reduce((sum, e) => sum + e.capacity, 0);
  const totalRegistered = publishedEvents.reduce((sum, e) => sum + e.registered_count, 0);
  const avgFillRate = totalCapacity > 0 ? Math.round((totalRegistered / totalCapacity) * 100) : 0;

  return (
    <PortalShell
      role="organiser"
      title="Organiser Analytics"
      subtitle="Seat fill rates, event performance, and submission status breakdown"
    >
      <PageTransition className="space-y-6">
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Published Capacity</p>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={totalCapacity} />
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Registrations</p>
            <p className="mt-2 font-mono text-2xl font-bold text-blue-700">
              <AnimatedCounter value={totalRegistered} />
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Average Fill Rate</p>
            <p className="mt-2 font-mono text-2xl font-bold text-violet-700">
              <AnimatedCounter value={avgFillRate} suffix="%" />
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-base font-bold text-slate-950">
            Registration Fill Rate by Event
          </h2>
          <div className="mt-5 space-y-4">
            {publishedEvents.map((evt) => {
              const pct = Math.min(100, Math.round((evt.registered_count / evt.capacity) * 100));
              return (
                <div key={evt.id}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-900">{evt.title}</span>
                    <span className="font-mono text-slate-600 tabular-nums">
                      {evt.registered_count}/{evt.capacity} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-600"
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
            Submission Lifecycle Summary ({events.length} total)
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            {(['published', 'pending', 'draft', 'rejected'] as const).map((status) => {
              const count = events.filter((e) => e.approval_status === status).length;
              return (
                <div key={status} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <p className="text-xs font-medium capitalize text-slate-600">{status}</p>
                  <p className="mt-1 font-mono text-xl font-bold text-slate-950 tabular-nums">
                    {count}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </PageTransition>
    </PortalShell>
  );
}
