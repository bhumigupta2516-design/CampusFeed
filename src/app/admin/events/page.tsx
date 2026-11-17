'use client';

import { useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate, getApprovalMeta } from '@/lib/formatters';

export default function AdminManageEventsPage() {
  const { events, removeEventByAdmin } = useCampusFeed();
  const [query, setQuery] = useState('');

  const filtered = events.filter((e) =>
    `${e.title} ${e.organisation_name}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PortalShell
      role="admin"
      title="Manage & Moderate Events"
      subtitle="Audit all campus events and remove duplicate or misleading submissions"
    >
      <PageTransition className="space-y-5">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by event title or club..."
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm focus:border-violet-600 focus:outline-none"
          />
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">Event</th>
                  <th className="px-4 py-3">Organiser</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((evt) => {
                  const meta = getApprovalMeta(evt.approval_status);
                  return (
                    <tr key={evt.id}>
                      <td className="px-6 py-3.5 font-semibold text-slate-950">{evt.title}</td>
                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        {evt.organisation_name}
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
                      <td className="px-6 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            removeEventByAdmin(
                              evt.id,
                              'Removed by moderation as duplicate or misleading listing.'
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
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
