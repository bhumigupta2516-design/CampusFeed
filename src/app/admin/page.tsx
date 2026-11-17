'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckSquare,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { AnimatedCounter, PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatShortDate } from '@/lib/formatters';

export default function AdminOverviewPage() {
  const { events, organisations, profiles, reviews, publishedEvents } = useCampusFeed();

  const pendingEvents = events.filter((e) => e.approval_status === 'pending');
  const pendingOrgs = organisations.filter((o) => o.verification_status === 'pending');
  const studentCount = profiles.filter((p) => p.role === 'student').length;

  return (
    <PortalShell
      role="admin"
      title="Admin Governance Overview"
      subtitle="Moderation queues, club verifications, and multi-college platform health"
      primaryAction={
        <Link
          href="/admin/approvals"
          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-violet-800"
        >
          <span>Review Queue ({pendingEvents.length})</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <PageTransition className="space-y-6">
        <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 text-xs text-violet-950">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
            <p>
              <strong>Authorisation Notice:</strong> Admin operations are strictly isolated to
              authorised administrator accounts. In production, Supabase Auth claims and PostgreSQL
              Row Level Security enforce these boundaries on the server.
            </p>
          </div>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Pending Event Approvals</span>
              <CheckSquare className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={pendingEvents.length} />
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Clubs Awaiting Verification</span>
              <Building2 className="h-4 w-4 text-orange-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={pendingOrgs.length} />
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Published Live Events</span>
              <CalendarCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={publishedEvents.length} />
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Student Accounts</span>
              <Users className="h-4 w-4 text-blue-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={studentCount} />
            </p>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-slate-950">
                Pending Event Queue
              </h2>
              <Link href="/admin/approvals" className="text-xs font-semibold text-violet-700">
                Open Queue →
              </Link>
            </div>
            {pendingEvents.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">All event submissions reviewed.</p>
            ) : (
              <div className="mt-4 divide-y divide-slate-100">
                {pendingEvents.map((evt) => (
                  <div key={evt.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-semibold text-slate-950">{evt.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {evt.organisation_name} · {evt.date} · {evt.venue}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-base font-bold text-slate-950">
              Recent Moderation Audit Log
            </h2>
            <div className="mt-4 divide-y divide-slate-100">
              {reviews.slice(0, 5).map((rev) => {
                const evt = events.find((e) => e.id === rev.event_id);
                return (
                  <div key={rev.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`font-semibold capitalize ${
                          rev.decision === 'approved' ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {rev.decision}
                      </span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {formatShortDate(rev.reviewed_at)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {evt?.title ?? rev.event_id}
                    </p>
                    {rev.reason && (
                      <p className="mt-0.5 text-xs text-slate-600">Reason: {rev.reason}</p>
                    )}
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
