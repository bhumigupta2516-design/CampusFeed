'use client';

import { useState } from 'react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function StudentSettingsPage() {
  const { resetDemoData, pushToast } = useCampusFeed();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [deadlineReminders, setDeadlineReminders] = useState(true);
  const [crossCampusFeed, setCrossCampusFeed] = useState(true);

  return (
    <PortalShell
      role="student"
      title="Student Settings"
      subtitle="Manage preview notification preferences and local workspace state"
    >
      <PageTransition className="max-w-2xl space-y-6">
        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-4 pb-4">
            <div>
              <p className="font-display text-sm font-bold text-slate-950">
                Event Schedule Change Alerts
              </p>
              <p className="text-xs text-slate-600">
                Receive notifications when an organiser updates time, venue, or status.
              </p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => {
                setEmailAlerts(e.target.checked);
                pushToast({ title: 'Preference updated (Preview)', variant: 'info' });
              }}
              className="h-4 w-4 accent-violet-700"
            />
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="font-display text-sm font-bold text-slate-950">
                Bookmark Deadline Reminders
              </p>
              <p className="text-xs text-slate-600">
                Remind 48 hours before a bookmarked registration deadline closes.
              </p>
            </div>
            <input
              type="checkbox"
              checked={deadlineReminders}
              onChange={(e) => {
                setDeadlineReminders(e.target.checked);
                pushToast({ title: 'Preference updated (Preview)', variant: 'info' });
              }}
              className="h-4 w-4 accent-violet-700"
            />
          </div>

          <div className="flex items-center justify-between gap-4 pt-4">
            <div>
              <p className="font-display text-sm font-bold text-slate-950">
                Include Inter-College Jaipur Events
              </p>
              <p className="text-xs text-slate-600">
                Show open competitions from partner colleges alongside PCE Jaipur.
              </p>
            </div>
            <input
              type="checkbox"
              checked={crossCampusFeed}
              onChange={(e) => {
                setCrossCampusFeed(e.target.checked);
                pushToast({ title: 'Preference updated (Preview)', variant: 'info' });
              }}
              className="h-4 w-4 accent-violet-700"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-base font-bold text-slate-950">
            Reset Local Preview Data
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Restore sample events, registrations, bookmarks, and notifications to initial defaults.
          </p>
          <button
            type="button"
            onClick={resetDemoData}
            className="mt-4 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            Reset Sample Workspace
          </button>
        </div>
      </PageTransition>
    </PortalShell>
  );
}
