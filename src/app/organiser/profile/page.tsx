'use client';

import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function OrganiserProfilePage() {
  const { organisations, updateOrganisationProfile } = useCampusFeed();
  const [selectedOrgId, setSelectedOrgId] = useState(organisations[0]?.id ?? '');
  const currentOrg = organisations.find((o) => o.id === selectedOrgId) ?? organisations[0];

  const [description, setDescription] = useState(currentOrg?.description ?? '');
  const [contactEmail, setContactEmail] = useState(currentOrg?.contact_email ?? '');
  const [facultyAdvisor, setFacultyAdvisor] = useState(currentOrg?.faculty_advisor ?? '');

  const handleOrgSwitch = (orgId: string) => {
    setSelectedOrgId(orgId);
    const next = organisations.find((o) => o.id === orgId);
    if (next) {
      setDescription(next.description);
      setContactEmail(next.contact_email);
      setFacultyAdvisor(next.faculty_advisor);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentOrg) return;
    updateOrganisationProfile(currentOrg.id, {
      description,
      contact_email: contactEmail,
      faculty_advisor: facultyAdvisor,
    });
  };

  if (!currentOrg) return null;

  return (
    <PortalShell
      role="organiser"
      title="Organisation Profile & Verification"
      subtitle="Manage club metadata and view Admin verification standing"
    >
      <PageTransition className="max-w-3xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <label htmlFor="org-select" className="block text-xs font-semibold text-slate-600">
            Select Organisation
          </label>
          <select
            id="org-select"
            value={currentOrg.id}
            onChange={(e) => handleOrgSwitch(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold"
          >
            {organisations.map((org) => (
              <option key={org.id} value={org.id}>
                {org.name} ({org.verification_status})
              </option>
            ))}
          </select>

          <div className="mt-4 flex items-center gap-2 text-sm">
            <ShieldCheck
              className={`h-4 w-4 ${
                currentOrg.verification_status === 'verified'
                  ? 'text-emerald-600'
                  : 'text-amber-600'
              }`}
            />
            <span>
              Verification Workflow Status:{' '}
              <strong className="capitalize">{currentOrg.verification_status}</strong>
            </span>
          </div>
          {currentOrg.rejection_reason && (
            <p className="mt-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
              Admin Note: {currentOrg.rejection_reason}
            </p>
          )}
        </div>

        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <div>
            <label htmlFor="org-desc" className="block text-sm font-medium text-slate-800">
              Club Description
            </label>
            <textarea
              id="org-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="org-email" className="block text-sm font-medium text-slate-800">
                Official Contact Email
              </label>
              <input
                id="org-email"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="org-advisor" className="block text-sm font-medium text-slate-800">
                Faculty Advisor
              </label>
              <input
                id="org-advisor"
                type="text"
                value={facultyAdvisor}
                onChange={(e) => setFacultyAdvisor(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
            >
              Save Organisation Profile
            </button>
          </div>
        </form>
      </PageTransition>
    </PortalShell>
  );
}
