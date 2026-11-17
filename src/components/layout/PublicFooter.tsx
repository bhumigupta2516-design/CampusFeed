import Link from 'next/link';
import { BrandMark } from '@/components/ui/BrandMark';

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <BrandMark href="/" />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              CampusFeed unifies college events, hackathons, workshops, student opportunities, and
              official announcements in one organized digital ecosystem. Launching first at Poornima
              College of Engineering, Jaipur.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Preview Architecture · Multi-College Ready · Designed for Supabase &amp; Row Level
              Security
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-950">Portals</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/student" className="hover:text-violet-700">
                  Student Portal
                </Link>
              </li>
              <li>
                <Link href="/organiser" className="hover:text-violet-700">
                  Organiser Portal
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-violet-700">
                  Admin Moderation
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-violet-700">
                  Preview Access
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-950">Discovery</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/student/explore" className="hover:text-violet-700">
                  Browse Campus Events
                </Link>
              </li>
              <li>
                <Link href="/student/opportunities" className="hover:text-violet-700">
                  Internships &amp; Scholarships
                </Link>
              </li>
              <li>
                <Link href="/organiser/create-event" className="hover:text-violet-700">
                  Submit an Event
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-violet-700">
                  Create Preview Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 CampusFeed · Poornima College of Engineering, Sitapura, Jaipur.</p>
          <p>Demo Preview Mode — Client-side sample dataset (no live backend persistence).</p>
        </div>
      </div>
    </footer>
  );
}
