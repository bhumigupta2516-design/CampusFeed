'use client';

import Link from 'next/link';
import { Bell, CheckCheck } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatShortDate } from '@/lib/formatters';

export default function StudentNotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useCampusFeed();

  const studentNotifs = notifications.filter(
    (n) => n.recipient_role === 'student' || n.recipient_role === 'all'
  );

  return (
    <PortalShell
      role="student"
      title="Notifications"
      subtitle="Event updates, schedule alerts, and official campus notices"
      primaryAction={
        <button
          type="button"
          onClick={() => markAllNotificationsRead('student')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <CheckCheck className="h-3.5 w-3.5" />
          <span>Mark All Read</span>
        </button>
      }
    >
      <PageTransition>
        {studentNotifs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <Bell className="mx-auto h-7 w-7 text-slate-400" />
            <p className="mt-3 font-display text-lg font-bold text-slate-950">All caught up</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {studentNotifs.map((n) => (
              <div
                key={n.id}
                className={`flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center ${
                  n.is_read ? 'bg-white' : 'bg-violet-50/40'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold capitalize text-violet-700">
                      {n.type.replace('_', ' ')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatShortDate(n.created_at)}</span>
                    {!n.is_read && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-orange-700">Unread</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 font-display text-base font-bold text-slate-950">{n.title}</p>
                  <p className="mt-0.5 text-sm text-slate-600">{n.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {n.related_event_id && (
                    <Link
                      href={`/student/events/${n.related_event_id}`}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      View Event
                    </Link>
                  )}
                  {!n.is_read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      Mark Read
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </PageTransition>
    </PortalShell>
  );
}
