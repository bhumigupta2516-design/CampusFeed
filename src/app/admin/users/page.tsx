'use client';

import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function AdminUsersPage() {
  const { profiles, colleges, toggleStudentAccountStatus } = useCampusFeed();

  return (
    <PortalShell
      role="admin"
      title="Manage Student & Campus Accounts"
      subtitle="View student accounts across partner colleges and manage account standing"
    >
      <PageTransition>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">User</th>
                  <th className="px-4 py-3">College</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {profiles.map((p) => {
                  const college = colleges.find((c) => c.id === p.college_id);
                  return (
                    <tr key={p.id}>
                      <td className="px-6 py-3.5">
                        <p className="font-semibold text-slate-950">{p.full_name}</p>
                        <p className="text-xs text-slate-500">{p.email}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        {college?.shortName ?? p.college_id}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600">{p.department}</td>
                      <td className="px-4 py-3.5 text-xs font-semibold capitalize text-slate-800">
                        {p.role}
                      </td>
                      <td className="px-4 py-3.5 text-xs font-semibold">
                        <span className={p.is_active ? 'text-emerald-700' : 'text-rose-700'}>
                          {p.is_active ? 'Active' : 'Suspended'}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        {p.role !== 'admin' && (
                          <button
                            type="button"
                            onClick={() => toggleStudentAccountStatus(p.id)}
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                          >
                            {p.is_active ? 'Suspend' : 'Reactivate'}
                          </button>
                        )}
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
