'use client';

import { useState } from 'react';
import { Calendar, CheckCircle2, MapPin, XCircle } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { EventPoster } from '@/components/ui/EventPoster';
import { ModalShell, PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate } from '@/lib/formatters';
import type { CampusEvent } from '@/types/database';

export default function AdminApprovalsPage() {
  const { events, colleges, approveEventByAdmin, rejectEventByAdmin, activeRole } =
    useCampusFeed();

  const [rejectingEvent, setRejectingEvent] = useState<CampusEvent | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [error, setError] = useState('');

  const pendingEvents = events.filter((e) => e.approval_status === 'pending');

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingEvent) return;
    if (rejectionReason.trim().length < 10) {
      setError('Please enter a clear rejection reason (at least 10 characters).');
      return;
    }
    const res = rejectEventByAdmin(rejectingEvent.id, rejectionReason);
    if (!res.ok) {
      setError(res.error ?? 'Unable to reject submission.');
      return;
    }
    setRejectingEvent(null);
    setRejectionReason('');
    setError('');
  };

  return (
    <PortalShell
      role="admin"
      title="Event Approval Queue"
      subtitle="Review organiser submissions before publishing them to student feeds"
    >
      <PageTransition className="space-y-5">
        {pendingEvents.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-600" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-950">
              Approval queue is clear
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              No pending organiser submissions require review right now.
            </p>
          </div>
        ) : (
          pendingEvents.map((evt) => {
            const college = colleges.find((c) => c.id === evt.college_id);
            return (
              <div
                key={evt.id}
                className="grid gap-6 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-12"
              >
                <div className="aspect-4/3 overflow-hidden rounded-xl bg-slate-100 lg:col-span-4">
                  <EventPoster
                    src={evt.poster_url}
                    alt={evt.title}
                    title={evt.title}
                    className="h-full w-full"
                  />
                </div>

                <div className="flex flex-col justify-between lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-semibold text-amber-700">
                        {evt.updated_after_approval
                          ? 'Re-Approval Required After Edit'
                          : 'Pending Review'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{evt.organisation_name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{college?.shortName ?? 'Campus'}</span>
                    </div>

                    <h2 className="mt-2 font-display text-xl font-bold text-slate-950">
                      {evt.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{evt.description}</p>

                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-blue-600" />
                        {formatEventDate(evt.date)} · {evt.start_time}–{evt.end_time} IST
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-orange-600" />
                        {evt.venue}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      disabled={activeRole !== 'admin'}
                      onClick={() => {
                        setRejectingEvent(evt);
                        setError('');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 disabled:opacity-50"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>Reject with Reason</span>
                    </button>
                    <button
                      type="button"
                      disabled={activeRole !== 'admin'}
                      onClick={() => approveEventByAdmin(evt.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Approve &amp; Publish</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </PageTransition>

      <ModalShell
        open={Boolean(rejectingEvent)}
        onClose={() => setRejectingEvent(null)}
        title="Reject Submission"
      >
        <h3 className="font-display text-lg font-bold text-slate-950">
          Reject Submission: {rejectingEvent?.title}
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          Organisers will see this reason directly in their portal so they can revise and resubmit.
        </p>

        <form onSubmit={handleRejectSubmit} className="mt-4 space-y-3">
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
              {error}
            </div>
          )}

          <textarea
            rows={4}
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Explain policy issue, missing faculty sign-off, or duplicate listing..."
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-violet-600 focus:outline-none"
          />

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setRejectingEvent(null)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Confirm Rejection
            </button>
          </div>
        </form>
      </ModalShell>
    </PortalShell>
  );
}
