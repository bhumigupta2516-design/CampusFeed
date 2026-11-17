'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { EventPoster } from '@/components/ui/EventPoster';
import { ModalShell, PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate, formatEventTypeLabel, getScheduleMeta } from '@/lib/formatters';

export default function StudentEventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const {
    publishedEvents,
    categories,
    colleges,
    organisations,
    isBookmarked,
    toggleBookmark,
    isRegisteredForEvent,
    registerForEvent,
  } = useCampusFeed();

  const [modalOpen, setModalOpen] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  const event = publishedEvents.find((e) => e.id === id);

  if (!event) {
    return (
      <PortalShell role="student" title="Event Unavailable">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <h2 className="font-display text-xl font-bold text-slate-950">
            This event is not published or could not be found
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Draft, pending, and rejected submissions are never visible in the Student Portal.
          </p>
          <Link
            href="/student/explore"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Explore Events</span>
          </Link>
        </div>
      </PortalShell>
    );
  }

  const category = categories.find((c) => c.id === event.category_id);
  const college = colleges.find((c) => c.id === event.college_id);
  const organisation = organisations.find((o) => o.id === event.organisation_id);
  const bookmarked = isBookmarked(event.id);
  const registered = isRegisteredForEvent(event.id);
  const schedule = getScheduleMeta(event.schedule_status);
  const capacityPct = Math.min(100, Math.round((event.registered_count / event.capacity) * 100));
  const isClosed =
    event.schedule_status === 'cancelled' ||
    event.schedule_status === 'completed' ||
    event.registered_count >= event.capacity;

  const handleConfirmPreviewRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const res = registerForEvent(event.id, { team_name: teamName, notes });
    if (!res.ok) {
      setFormError(res.error ?? 'Could not complete preview registration.');
      return;
    }
    setModalOpen(false);
    setTeamName('');
    setNotes('');
  };

  return (
    <PortalShell
      role="student"
      title={event.title}
      subtitle={`${event.organisation_name} · ${college?.name ?? 'Partner Campus'}`}
      primaryAction={
        <Link
          href="/student/explore"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Events</span>
        </Link>
      }
    >
      <PageTransition className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="aspect-16/9 w-full overflow-hidden bg-slate-100">
              <EventPoster
                src={event.poster_url}
                alt={event.title}
                title={event.title}
                className="h-full w-full"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
                <span className="text-violet-700">
                  {category?.name ?? formatEventTypeLabel(event.event_type)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{event.mode}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-800">{schedule.label}</span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-950 sm:text-3xl">
                {event.title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-700">{event.description}</p>

              <div className="mt-6 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Eligibility</p>
                  <p className="mt-1 text-sm font-medium text-slate-900">{event.eligibility}</p>
                </div>
                {event.prize_pool && (
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Awards / Stipend</p>
                    <p className="mt-1 text-sm font-semibold text-orange-700">{event.prize_pool}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {organisation && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Hosted By</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-950">
                    {organisation.name}
                  </h3>
                </div>
                {organisation.verification_status === 'verified' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Verified Campus Club</span>
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {organisation.description}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                Faculty Advisor: {organisation.faculty_advisor} · Contact:{' '}
                {organisation.contact_email}
              </p>
            </div>
          )}
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-display text-base font-bold text-slate-950">Schedule &amp; Venue</h3>

            <dl className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
                <div>
                  <dt className="text-xs text-slate-500">Event Date</dt>
                  <dd className="font-medium text-slate-900 tabular-nums">
                    {formatEventDate(event.date)}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <div>
                  <dt className="text-xs text-slate-500">Timing</dt>
                  <dd className="font-medium text-slate-900 tabular-nums">
                    {event.start_time} – {event.end_time} IST
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                <div>
                  <dt className="text-xs text-slate-500">Venue</dt>
                  <dd className="font-medium text-slate-900">{event.venue}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <div className="w-full">
                  <dt className="flex items-center justify-between text-xs text-slate-500">
                    <span>Capacity</span>
                    <span className="font-mono font-semibold text-slate-800 tabular-nums">
                      {event.registered_count}/{event.capacity}
                    </span>
                  </dt>
                  <dd className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-violet-700"
                      style={{ width: `${capacityPct}%` }}
                    />
                  </dd>
                </div>
              </div>
            </dl>

            <p className="mt-4 text-xs text-slate-500 tabular-nums">
              Registration Deadline: <strong>{formatEventDate(event.registration_deadline)}</strong>
            </p>

            <div className="mt-6 space-y-2.5">
              {registered ? (
                <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Registered in Preview Mode</span>
                </div>
              ) : event.registration_mode === 'external' && event.registration_url ? (
                <a
                  href={event.registration_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <span>Open Registration Link</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled={isClosed}
                  onClick={() => setModalOpen(true)}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-violet-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {event.schedule_status === 'cancelled'
                    ? 'Event Cancelled'
                    : event.registered_count >= event.capacity
                      ? 'Capacity Full'
                      : 'Register (Preview Mode)'}
                </button>
              )}

              <button
                type="button"
                onClick={() => toggleBookmark(event.id)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                <Bookmark
                  className={`h-4 w-4 ${bookmarked ? 'fill-violet-700 text-violet-700' : ''}`}
                />
                <span>{bookmarked ? 'Bookmarked' : 'Save Bookmark'}</span>
              </button>
            </div>
          </div>
        </aside>
      </PageTransition>

      <ModalShell
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Preview Registration"
      >
        <h3 className="font-display text-lg font-bold text-slate-950">
          Preview Registration: {event.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          This records your registration locally in preview state. Real seat reservations will be
          enforced by Supabase PostgreSQL once connected.
        </p>

        <form onSubmit={handleConfirmPreviewRegistration} className="mt-4 space-y-4">
          {formError && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
              {formError}
            </div>
          )}

          <div>
            <label htmlFor="team-name" className="block text-xs font-semibold text-slate-700">
              Team Name (optional)
            </label>
            <input
              id="team-name"
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="e.g., Team Sitapura Builders"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="reg-notes" className="block text-xs font-semibold text-slate-700">
              Notes for Organisers (optional)
            </label>
            <textarea
              id="reg-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Dietary requirements, track preference, or hardware needs..."
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-800"
            >
              Save Preview Registration
            </button>
          </div>
        </form>
      </ModalShell>
    </PortalShell>
  );
}
