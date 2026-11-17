'use client';

import { useState } from 'react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatShortDate } from '@/lib/formatters';

export default function OrganiserRegistrationsPage() {
  const { registrations, publishedEvents } = useCampusFeed();
  const [selectedEventId, setSelectedEventId] = useState('all');

  const filtered = registrations.filter(
    (r) => selectedEventId === 'all' || r.event_id === selectedEventId
  );

  return (
    <PortalShell
      role="organiser"
      title="Event Registrations"
      subtitle="Monitor participant rosters across your published campus events"
    >
      <PageTransition className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <label htmlFor="reg-event-filter" className="text-sm font-semibold text-slate-800">
            Filter by Event
          </label>
          <select
            id="reg-event-filter"
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-violet-600 focus:outline-none"
          >
            <option value="all">All Published Events</option>
            {publishedEvents.map((e) => (
              <option key={e.id} value={e.id}>
                {e.title} ({e.registered_count}/{e.capacity})
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">Participant</th>
                  <th className="px-4 py-3">Event</th>
                  <th className="px-4 py-3">Team / Notes</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Registered</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((reg) => {
                  const evt = publishedEvents.find((e) => e.id === reg.event_id);
                  return (
                    <tr key={reg.id}>
                      <td className="px-6 py-3.5">
                        <p className="font-semibold text-slate-950">{reg.student_name}</p>
                        <p className="text-xs text-slate-500">{reg.student_email}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs font-medium text-slate-800">
                        {evt?.title ?? reg.event_id}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        {reg.team_name || reg.notes || 'Individual'}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`text-xs font-semibold capitalize ${
                            reg.status === 'confirmed' ? 'text-emerald-700' : 'text-slate-500'
                          }`}
                        >
                          {reg.status}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-600 tabular-nums">
                        {formatShortDate(reg.registered_at)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </PageTransition>
    </PortalShell>
  );
}
