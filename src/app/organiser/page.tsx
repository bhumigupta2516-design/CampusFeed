'use client';

import Link from 'next/link';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  PlusCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { AnimatedCounter, PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate, getApprovalMeta } from '@/lib/formatters';

export default function OrganiserDashboardPage() {
  const { events, organisations, selectedCollegeId } = useCampusFeed();

  const visibleEvents = events.filter(
    (e) => selectedCollegeId === 'all' || e.college_id === selectedCollegeId
  );

  const publishedCount = visibleEvents.filter(
    (e) => e.approval_status === 'published' || e.approval_status === 'approved'
  ).length;
  const pendingCount = visibleEvents.filter((e) => e.approval_status === 'pending').length;
  const draftCount = visibleEvents.filter((e) => e.approval_status === 'draft').length;
  const rejectedEvents = visibleEvents.filter((e) => e.approval_status === 'rejected');
  const totalParticipants = visibleEvents.reduce((acc, e) => acc + e.registered_count, 0);

  const primaryOrg = organisations[0];

  return (
    <PortalShell
      role="organiser"
      title="Organiser Dashboard"
      subtitle="Draft campus events, monitor moderation status, and track participant capacity"
      primaryAction={
        <Link
          href="/organiser/create-event"
          className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-orange-700"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span>Create Event</span>
        </Link>
      }
    >
      <PageTransition className="space-y-6">
        {/* Verification status banner */}
        {primaryOrg && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  primaryOrg.verification_status === 'verified'
                    ? 'text-emerald-600'
                    : 'text-amber-600'
                }`}
              />
              <div>
                <p className="font-display text-base font-bold text-slate-950">
                  {primaryOrg.name}
                </p>
                <p className="text-xs text-slate-600">
                  Verification Status:{' '}
                  <strong className="capitalize">{primaryOrg.verification_status}</strong> ·
                  Faculty Advisor: {primaryOrg.faculty_advisor}
                </p>
              </div>
            </div>
            <Link
              href="/organiser/profile"
              className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Manage Club Profile
            </Link>
          </div>
        )}

        {/* Metrics */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Published Events</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={publishedCount} />
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Pending Admin Review</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={pendingCount} />
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Saved Drafts</span>
              <CalendarDays className="h-4 w-4 text-slate-500" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={draftCount} />
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Total Participants</span>
              <Users className="h-4 w-4 text-blue-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={totalParticipants} />
            </p>
          </div>
        </section>

        {/* Rejection Alert if any */}
        {rejectedEvents.length > 0 && (
          <section className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" />
              <div className="flex-1">
                <h2 className="font-display text-base font-bold text-rose-950">
                  Submissions Requiring Revision ({rejectedEvents.length})
                </h2>
                <div className="mt-2 space-y-2">
                  {rejectedEvents.map((evt) => (
                    <div
                      key={evt.id}
                      className="rounded-xl border border-rose-200 bg-white p-3.5 text-sm"
                    >
                      <p className="font-semibold text-slate-950">{evt.title}</p>
                      <p className="mt-1 text-xs text-rose-800">
                        Admin Reason: {evt.rejection_reason}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/organiser/events"
                  className="mt-3 inline-block text-xs font-semibold text-rose-900 underline"
                >
                  Open My Events to Edit &amp; Resubmit →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Recent Event Pipeline Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="font-display text-base font-bold text-slate-950">
                Recent Submissions &amp; Lifecycle
              </h2>
              <p className="text-xs text-slate-500">
                Organisers cannot self-approve events; Admin sign-off is required before publishing.
              </p>
            </div>
            <Link
              href="/organiser/events"
              className="text-xs font-semibold text-violet-700 hover:underline"
            >
              Manage All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">Event</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Approval State</th>
                  <th className="px-6 py-3 text-right">Registrations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleEvents.slice(0, 6).map((evt) => {
                  const meta = getApprovalMeta(evt.approval_status);
                  return (
                    <tr key={evt.id} className="hover:bg-slate-50/60">
                      <td className="px-6 py-3.5">
                        <p className="font-semibold text-slate-950">{evt.title}</p>
                        <p className="text-xs text-slate-500">{evt.venue}</p>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-600 tabular-nums">
                        {formatEventDate(evt.date)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-semibold ${meta.toneClass}`}
                        >
                          {meta.label}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs font-semibold text-slate-800 tabular-nums">
                        {evt.registered_count}/{evt.capacity}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </PageTransition>
    </PortalShell>
  );
}
