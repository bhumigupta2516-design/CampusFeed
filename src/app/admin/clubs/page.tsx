'use client';

import Link from 'next/link';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function AdminClubsPage() {
  const { organisations, colleges, events } = useCampusFeed();

  return (
    <PortalShell
      role="admin"
      title="Manage Campus Clubs"
      subtitle="Directory of student chapters, technical societies, and entrepreneurship cells"
      primaryAction={
        <Link
          href="/admin/organisers"
          className="rounded-lg bg-violet-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-800"
        >
          Verification Queue
        </Link>
      }
    >
      <PageTransition>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {organisations.map((org) => {
            const college = colleges.find((c) => c.id === org.college_id);
            const hostedCount = events.filter((e) => e.organisation_id === org.id).length;
            return (
              <div
                key={org.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-violet-700">{org.type}</span>
                    <span className="capitalize font-semibold text-slate-600">
                      {org.verification_status}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-slate-950">{org.name}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {org.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <p>{college?.name}</p>
                  <p className="mt-1 font-mono tabular-nums">
                    {org.member_count} members · {hostedCount} events hosted
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </PageTransition>
    </PortalShell>
  );
}
