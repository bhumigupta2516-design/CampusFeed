'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { ToastViewport } from '@/components/ui/ToastViewport';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function SignupPage() {
  const router = useRouter();
  const { colleges, registerPreviewStudentAccount } = useCampusFeed();

  const [role, setRole] = useState<'student' | 'organiser'>('student');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeId, setCollegeId] = useState('pce-jaipur');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [yearOfStudy, setYearOfStudy] = useState('2nd Year (Sem III)');
  const [organisationName, setOrganisationName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid institutional email address.');
      return;
    }
    if (role === 'organiser' && organisationName.trim().length < 3) {
      setError('Please enter your club or organisation name.');
      return;
    }

    const res = registerPreviewStudentAccount({
      full_name: fullName,
      email,
      college_id: collegeId,
      department,
      year_of_study: yearOfStudy,
      role,
      organisation_name: organisationName,
    });

    if (!res.ok) {
      setError(res.error ?? 'Could not create preview profile.');
      return;
    }

    router.push(role === 'organiser' ? '/organiser' : '/student');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <PublicHeader />
      <PageTransition className="mx-auto max-w-2xl px-6 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold text-violet-700">
            Local Preview Onboarding · Multi-College Schema
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-950">
            Create a Preview Profile
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Test student discovery or submit a new club for Admin verification in local preview
            state. Admin accounts are restricted and cannot be self-registered.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                role === 'student'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Student Account
            </button>
            <button
              type="button"
              onClick={() => setRole('organiser')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                role === 'organiser'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Club / Organiser
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="full-name" className="block text-sm font-medium text-slate-800">
                Full Name
              </label>
              <input
                id="full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Ishita Agarwal"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-800">
                College Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ishita.agarwal@poornima.org"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="college" className="block text-sm font-medium text-slate-800">
                  College / Campus
                </label>
                <select
                  id="college"
                  value={collegeId}
                  onChange={(e) => setCollegeId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
                >
                  {colleges.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="year" className="block text-sm font-medium text-slate-800">
                  Academic Year
                </label>
                <select
                  id="year"
                  value={yearOfStudy}
                  onChange={(e) => setYearOfStudy(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
                >
                  <option>1st Year (Sem I–II)</option>
                  <option>2nd Year (Sem III–IV)</option>
                  <option>3rd Year (Sem V–VI)</option>
                  <option>4th Year (Sem VII–VIII)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="department" className="block text-sm font-medium text-slate-800">
                Department
              </label>
              <input
                id="department"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>

            {role === 'organiser' && (
              <div>
                <label htmlFor="org-name" className="block text-sm font-medium text-slate-800">
                  Club or Organisation Name
                </label>
                <input
                  id="org-name"
                  type="text"
                  value={organisationName}
                  onChange={(e) => setOrganisationName(e.target.value)}
                  placeholder="e.g., PCE Open Source Collective"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
                />
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-violet-700" />
                  <span>
                    New clubs start in Pending Verification until reviewed by a Campus Admin.
                  </span>
                </p>
              </div>
            )}

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
            >
              <span>Create Preview Workspace</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            Already exploring?{' '}
            <Link href="/login" className="font-semibold text-violet-700 hover:underline">
              Switch between Student, Organiser, and Admin previews
            </Link>
          </p>
        </div>
      </PageTransition>
      <PublicFooter />
      <ToastViewport />
    </div>
  );
}
