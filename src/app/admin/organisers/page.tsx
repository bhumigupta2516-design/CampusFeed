'use client';

import { useState } from 'react';
import { CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { ModalShell, PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import type { Organisation } from '@/types/database';

export default function AdminOrganisersPage() {
  const { organisations, colleges, verifyOrganisationByAdmin, rejectOrganisationByAdmin } =
    useCampusFeed();
  const [decliningOrg, setDecliningOrg] = useState<Organisation | null>(null);
  const [reason, setReason] = useState('');

  return (
    <PortalShell
      role="admin"
      title="Organiser Verification"
      subtitle="Verify student clubs and chapters before granting full campus trust"
    >
      <PageTransition className="space-y-4">
        {organisations.map((org) => {
          const college = colleges.find((c) => c.id === org.college_id);
          return (
            <div
              key={org.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`font-semibold capitalize ${
                      org.verification_status === 'verified'
                        ? 'text-emerald-700'
                        : org.verification_status === 'rejected'
                          ? 'text-rose-700'
                          : 'text-amber-700'
                    }`}
                  >
                    {org.verification_status}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-500">{org.type}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-500">{college?.shortName}</span>
                </div>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-950">{org.name}</h2>
                <p className="mt-1 text-sm text-slate-600">{org.description}</p>
                <p className="mt-2 text-xs text-slate-500">
                  Faculty Advisor: {org.faculty_advisor} · Contact: {org.contact_email}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {org.verification_status !== 'verified' && (
                  <button
                    type="button"
                    onClick={() => verifyOrganisationByAdmin(org.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Verify Club</span>
                  </button>
                )}
                {org.verification_status === 'verified' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Verified</span>
                  </span>
                )}
                {org.verification_status !== 'rejected' && (
                  <button
                    type="button"
                    onClick={() => setDecliningOrg(org)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    <span>Decline</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </PageTransition>

      <ModalShell
        open={Boolean(decliningOrg)}
        onClose={() => setDecliningOrg(null)}
        title="Decline Organisation Verification"
      >
        <h3 className="font-display text-lg font-bold text-slate-950">
          Decline Verification: {decliningOrg?.name}
        </h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!decliningOrg) return;
            rejectOrganisationByAdmin(
              decliningOrg.id,
              reason || 'Missing faculty advisor confirmation.'
            );
            setDecliningOrg(null);
            setReason('');
          }}
          className="mt-4 space-y-3"
        >
          <textarea
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason for declining club verification..."
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDecliningOrg(null)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white"
            >
              Confirm Decline
            </button>
          </div>
        </form>
      </ModalShell>
    </PortalShell>
  );
}
