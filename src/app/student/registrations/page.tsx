'use client';

import Link from 'next/link';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate, getScheduleMeta } from '@/lib/formatters';

export default function StudentRegistrationsPage() {
  const { registrations, events, activeProfile, cancelStudentRegistration } = useCampusFeed();

  const myRegs = registrations.filter((r) => r.student_id === activeProfile.id);

  return (
    <PortalShell
      role="student"
      title="My Registrations"
      subtitle="Track upcoming, ongoing, and past preview registrations"
    >
      <PageTransition className="space-y-4">
        {myRegs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <Ticket className="mx-auto h-7 w-7 text-slate-400" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-950">
              No registrations recorded yet
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Explore approved campus events to test preview registration.
            </p>
            <Link
              href="/student/explore"
              className="mt-4 inline-flex rounded-xl bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-800"
            >
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {myRegs.map((reg) => {
              const event = events.find((e) => e.id === reg.event_id);
              if (!event) return null;
              const schedule = getScheduleMeta(event.schedule_status);
              return (
                <div
                  key={reg.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span
                        className={
                          reg.status === 'confirmed'
                            ? 'font-semibold text-emerald-700'
                            : 'font-semibold text-slate-500'
                        }
                      >
                        {reg.status === 'confirmed'
                          ? 'Confirmed (Preview)'
                          : 'Cancelled Registration'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{schedule.label}</span>
                      {reg.team_name && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Team: {reg.team_name}</span>
                        </>
                      )}
                    </div>
                    <Link
                      href={`/student/events/${event.id}`}
                      className="mt-1 block font-display text-lg font-bold text-slate-950 hover:text-violet-700"
                    >
                      {event.title}
                    </Link>
                    <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-blue-600" />
                        {formatEventDate(event.date)} · {event.start_time} IST
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-orange-600" />
                        {event.venue}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <Link
                      href={`/student/events/${event.id}`}
                      className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      Event Details
                    </Link>
                    {reg.status === 'confirmed' && (
                      <button
                        type="button"
                        onClick={() => cancelStudentRegistration(reg.id)}
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </PageTransition>
    </PortalShell>
  );
}
