'use client';

import { useState } from 'react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { PLANNED_RLS_TABLES, SUPABASE_CONFIG } from '@/lib/supabase/config';

export default function AdminSettingsPage() {
  const { resetDemoData, pushToast } = useCampusFeed();
  const [requireReapprovalOnEdit, setRequireReapprovalOnEdit] = useState(true);
  const [strictCollegeDomain, setStrictCollegeDomain] = useState(true);

  return (
    <PortalShell
      role="admin"
      title="Platform Governance & Settings"
      subtitle="Moderation policies and Supabase Row Level Security readiness"
    >
      <PageTransition className="max-w-3xl space-y-6">
        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-4 pb-4">
            <div>
              <p className="font-display text-sm font-bold text-slate-950">
                Require Re-Approval on Published Event Edits
              </p>
              <p className="text-xs text-slate-600">
                Substantive updates to published titles, dates, or venues return to Pending Review.
              </p>
            </div>
            <input
              type="checkbox"
              checked={requireReapprovalOnEdit}
              onChange={(e) => {
                setRequireReapprovalOnEdit(e.target.checked);
                pushToast({ title: 'Governance policy updated (Preview)', variant: 'info' });
              }}
              className="h-4 w-4 accent-violet-700"
            />
          </div>

          <div className="flex items-center justify-between gap-4 pt-4">
            <div>
              <p className="font-display text-sm font-bold text-slate-950">
                Enforce Verified Institutional Domains
              </p>
              <p className="text-xs text-slate-600">
                Scope student and organiser registrations by college domain (e.g. poornima.org).
              </p>
            </div>
            <input
              type="checkbox"
              checked={strictCollegeDomain}
              onChange={(e) => {
                setStrictCollegeDomain(e.target.checked);
                pushToast({ title: 'Domain policy updated (Preview)', variant: 'info' });
              }}
              className="h-4 w-4 accent-violet-700"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-base font-bold text-slate-950">
            Supabase &amp; RLS Architecture Readiness
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Connection Status:{' '}
            <strong>
              {SUPABASE_CONFIG.isConfigured
                ? 'Configured via environment variables'
                : 'Not connected (Local Preview Mode active)'}
            </strong>
          </p>
          <p className="mt-3 text-xs font-semibold text-slate-700">Planned RLS-Protected Tables:</p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-600">
            {PLANNED_RLS_TABLES.map((t) => (
              <span key={t} className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-base font-bold text-slate-950">
            Restore Sample Dataset
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Reset all preview events, clubs, registrations, and moderation logs to default values.
          </p>
          <button
            type="button"
            onClick={resetDemoData}
            className="mt-4 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            Reset Preview Data
          </button>
        </div>
      </PageTransition>
    </PortalShell>
  );
}
