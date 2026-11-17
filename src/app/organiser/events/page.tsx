'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Edit3, PlusCircle, Send, XCircle } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { ModalShell, PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate, getApprovalMeta, getScheduleMeta } from '@/lib/formatters';
import type { CampusEvent, EventApprovalStatus } from '@/types/database';

export default function OrganiserEventsPage() {
  const {
    events,
    selectedCollegeId,
    submitDraftForReview,
    updateOrganiserEvent,
    cancelOrganiserEvent,
  } = useCampusFeed();

  const [statusFilter, setStatusFilter] = useState<'all' | EventApprovalStatus>('all');
  const [editingEvent, setEditingEvent] = useState<CampusEvent | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editVenue, setEditVenue] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editCapacity, setEditCapacity] = useState(100);

  const filtered = events.filter((e) => {
    if (selectedCollegeId !== 'all' && e.college_id !== selectedCollegeId) return false;
    if (statusFilter !== 'all' && e.approval_status !== statusFilter) return false;
    return true;
  });

  const openEditModal = (evt: CampusEvent) => {
    setEditingEvent(evt);
    setEditTitle(evt.title);
    setEditVenue(evt.venue);
    setEditDate(evt.date);
    setEditSummary(evt.summary);
    setEditCapacity(evt.capacity);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;
    updateOrganiserEvent(editingEvent.id, {
      title: editTitle,
      venue: editVenue,
      date: editDate,
      summary: editSummary,
      capacity: editCapacity,
    });
    setEditingEvent(null);
  };

  return (
    <PortalShell
      role="organiser"
      title="My Events"
      subtitle="Track Draft, Pending, Approved/Published, and Rejected statuses"
      primaryAction={
        <Link
          href="/organiser/create-event"
          className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-orange-700"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span>New Event</span>
        </Link>
      }
    >
      <PageTransition className="space-y-6">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          {(['all', 'draft', 'pending', 'published', 'rejected'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold capitalize whitespace-nowrap transition-colors ${
                statusFilter === tab
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {tab === 'all' ? 'All Submissions' : tab}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((evt) => {
            const approval = getApprovalMeta(evt.approval_status);
            const schedule = getScheduleMeta(evt.schedule_status);
            return (
              <div
                key={evt.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-semibold ${approval.toneClass}`}
                      >
                        {approval.label}
                      </span>
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-semibold ${schedule.toneClass}`}
                      >
                        {schedule.label}
                      </span>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {formatEventDate(evt.date)} · {evt.start_time} IST
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-lg font-bold text-slate-950">
                      {evt.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">{evt.summary}</p>
                    <p className="mt-2 text-xs text-slate-500">
                      Venue: {evt.venue} · Registrations:{' '}
                      <strong className="font-mono tabular-nums">
                        {evt.registered_count}/{evt.capacity}
                      </strong>
                    </p>

                    {evt.approval_status === 'rejected' && evt.rejection_reason && (
                      <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900">
                        <strong>Admin Rejection Reason:</strong> {evt.rejection_reason}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(evt)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>

                    {(evt.approval_status === 'draft' || evt.approval_status === 'rejected') && (
                      <button
                        type="button"
                        onClick={() => submitDraftForReview(evt.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3 py-2 text-xs font-semibold text-white hover:bg-orange-700"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Submit for Approval</span>
                      </button>
                    )}

                    {evt.schedule_status !== 'cancelled' && (
                      <button
                        type="button"
                        onClick={() => cancelOrganiserEvent(evt.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Cancel Event</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </PageTransition>

      <ModalShell
        open={Boolean(editingEvent)}
        onClose={() => setEditingEvent(null)}
        title="Edit Event Details"
      >
        <h3 className="font-display text-lg font-bold text-slate-950">Edit Event Details</h3>
        {editingEvent &&
          (editingEvent.approval_status === 'published' ||
            editingEvent.approval_status === 'approved') && (
            <p className="mt-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              Review Policy: Changing title, date, or venue on an already published event will move
              it back to <strong>Pending Review</strong> for Admin re-approval.
            </p>
          )}
        <form onSubmit={handleSaveEdit} className="mt-4 space-y-3.5">
          <div>
            <label htmlFor="edit-title" className="block text-xs font-semibold text-slate-700">
              Title
            </label>
            <input
              id="edit-title"
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="edit-summary" className="block text-xs font-semibold text-slate-700">
              Summary
            </label>
            <input
              id="edit-summary"
              type="text"
              value={editSummary}
              onChange={(e) => setEditSummary(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="edit-date" className="block text-xs font-semibold text-slate-700">
                Date
              </label>
              <input
                id="edit-date"
                type="date"
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="edit-cap" className="block text-xs font-semibold text-slate-700">
                Capacity
              </label>
              <input
                id="edit-cap"
                type="number"
                min={1}
                value={editCapacity}
                onChange={(e) => setEditCapacity(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label htmlFor="edit-venue" className="block text-xs font-semibold text-slate-700">
              Venue
            </label>
            <input
              id="edit-venue"
              type="text"
              value={editVenue}
              onChange={(e) => setEditVenue(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditingEvent(null)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              Close
            </button>
            <button
              type="submit"
              className="rounded-lg bg-violet-700 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-800"
            >
              Save Changes
            </button>
          </div>
        </form>
      </ModalShell>
    </PortalShell>
  );
}
