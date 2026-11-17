'use client';

import { Bell, CheckCheck } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatShortDate } from '@/lib/formatters';

export default function OrganiserNotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useCampusFeed();

  const orgNotifs = notifications.filter(
    (n) => n.recipient_role === 'organiser' || n.recipient_role === 'all'
  );

  return (
    <PortalShell
      role="organiser"
      title="Organiser Notifications"
      subtitle="Moderation decisions, rejection feedback, and registration alerts"
      primaryAction={
        <button
          type="button"
          onClick={() => markAllNotificationsRead('organiser')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <CheckCheck className="h-3.5 w-3.5" />
          <span>Mark All Read</span>
        </button>
      }
    >
      <PageTransition>
        {orgNotifs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <Bell className="mx-auto h-7 w-7 text-slate-400" />
            <p className="mt-3 font-display text-lg font-bold text-slate-950">No alerts yet</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {orgNotifs.map((n) => (
              <div
                key={n.id}
                className={`flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center ${
                  n.is_read ? 'bg-white' : 'bg-orange-50/40'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold capitalize text-orange-700">{n.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatShortDate(n.created_at)}</span>
                  </div>
                  <p className="mt-1 font-display text-base font-bold text-slate-950">{n.title}</p>
                  <p className="mt-0.5 text-sm text-slate-600">{n.message}</p>
                </div>
                {!n.is_read && (
                  <button
                    type="button"
                    onClick={() => markNotificationRead(n.id)}
                    className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shrink-0 hover:bg-slate-800"
                  >
                    Mark Read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </PageTransition>
    </PortalShell>
  );
}
