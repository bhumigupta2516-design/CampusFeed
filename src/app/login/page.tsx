'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Lock, ShieldAlert, UserCheck, Users } from 'lucide-react';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { ToastViewport } from '@/components/ui/ToastViewport';
import { useCampusFeed } from '@/context/CampusFeedContext';
import type { UserRole } from '@/types/database';

export default function LoginPage() {
  const router = useRouter();
  const { switchPreviewProfile } = useCampusFeed();

  const handlePreviewEnter = (role: UserRole) => {
    switchPreviewProfile(role);
    router.push(role === 'admin' ? '/admin' : role === 'organiser' ? '/organiser' : '/student');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <PublicHeader />
      <PageTransition className="mx-auto max-w-5xl px-6 py-12 lg:py-16">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <p className="font-display font-bold">
                Preview Access Mode — No Live Authentication Active
              </p>
              <p className="mt-1 leading-relaxed text-amber-900">
                CampusFeed is currently running in local frontend preview mode. Rather than
                simulating a fake password login, select any workspace below to inspect role-specific
                UI flows. In production, Supabase Auth and PostgreSQL Row Level Security (RLS) will
                enforce permissions server-side.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <UserCheck className="h-6 w-6 text-blue-600" />
              <h1 className="mt-4 font-display text-xl font-bold text-slate-950">
                Student Workspace
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Preview as <strong>Aarav Sharma</strong> (3rd Year CSE, PCE Jaipur). Browse
                approved events, bookmark opportunities, and test preview registrations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handlePreviewEnter('student')}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <span>Enter Student Preview</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <Users className="h-6 w-6 text-orange-600" />
              <h2 className="mt-4 font-display text-xl font-bold text-slate-950">
                Organiser Workspace
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Preview as <strong>Ananya Verma</strong> (PCE ACM Chapter). Create drafts, preview
                event cards, submit for approval, and view registration counts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handlePreviewEnter('organiser')}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
            >
              <span>Enter Organiser Preview</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <Lock className="h-6 w-6 text-violet-700" />
              <h2 className="mt-4 font-display text-xl font-bold text-slate-950">
                Admin Workspace
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Preview as <strong>Dr. Raghavendra Joshi</strong> (Office of Student Affairs).
                Approve or reject pending events, verify clubs, and publish notices.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handlePreviewEnter('admin')}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
            >
              <span>Enter Admin Preview</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5">
          <div>
            <p className="font-display text-base font-bold text-slate-950">
              Want to test onboarding a new student or club profile?
            </p>
            <p className="text-sm text-slate-600">
              Create a custom local preview profile with multi-college selection.
            </p>
          </div>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            <span>Open Preview Onboarding</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </PageTransition>
      <PublicFooter />
      <ToastViewport />
    </div>
  );
}
