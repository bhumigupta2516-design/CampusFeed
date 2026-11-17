'use client';

import { useState } from 'react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function OrganiserSettingsPage() {
  const { pushToast } = useCampusFeed();
  const [autoNotifyUpdates, setAutoNotifyUpdates] = useState(true);
  const [requireTeamName, setRequireTeamName] = useState(false);

  return (
    <PortalShell
      role="organiser"
      title="Organiser Settings"
      subtitle="Default registration and moderation workflow preferences"
    >
      <PageTransition className="max-w-2xl">
        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-4 pb-4">
            <div>
              <p className="font-display text-sm font-bold text-slate-950">
                Notify Participants on Schedule Updates
              </p>
              <p className="text-xs text-slate-600">
                Automatically queue student alerts when an approved event changes time or venue.
              </p>
            </div>
            <input
              type="checkbox"
              checked={autoNotifyUpdates}
              onChange={(e) => {
                setAutoNotifyUpdates(e.target.checked);
                pushToast({ title: 'Organiser setting updated (Preview)', variant: 'info' });
              }}
              className="h-4 w-4 accent-orange-600"
            />
          </div>

          <div className="flex items-center justify-between gap-4 pt-4">
            <div>
              <p className="font-display text-sm font-bold text-slate-950">
                Collect Team Names by Default
              </p>
              <p className="text-xs text-slate-600">
                Prompt hackathon/competition registrants for an optional squad name.
              </p>
            </div>
            <input
              type="checkbox"
              checked={requireTeamName}
              onChange={(e) => {
                setRequireTeamName(e.target.checked);
                pushToast({ title: 'Organiser setting updated (Preview)', variant: 'info' });
              }}
              className="h-4 w-4 accent-orange-600"
            />
          </div>
        </div>
      </PageTransition>
    </PortalShell>
  );
}
