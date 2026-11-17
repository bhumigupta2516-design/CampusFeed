'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Bell, Bookmark, Calendar, Megaphone, Ticket } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { EventCard } from '@/components/ui/EventCard';
import { SkeletonCard } from '@/components/ui/SkeletonCard';
import { AnimatedCounter, PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate } from '@/lib/formatters';

export default function StudentHomePage() {
  const {
    isHydrated,
    activeProfile,
    publishedEvents,
    selectedCollegeId,
    categories,
    bookmarks,
    registrations,
    announcements,
    notifications,
  } = useCampusFeed();

  const collegeFilteredEvents = useMemo(() => {
    if (selectedCollegeId === 'all') return publishedEvents;
    return publishedEvents.filter((e) => e.college_id === selectedCollegeId);
  }, [publishedEvents, selectedCollegeId]);

  const personalizedEvents = useMemo(() => {
    const matchedCatIds = new Set(
      categories
        .filter((c) => activeProfile.interests.includes(c.name))
        .map((c) => c.id)
    );
    const prioritized = [...collegeFilteredEvents].sort((a, b) => {
      const aMatch = matchedCatIds.has(a.category_id) ? 1 : 0;
      const bMatch = matchedCatIds.has(b.category_id) ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return a.date.localeCompare(b.date);
    });
    return prioritized.slice(0, 6);
  }, [collegeFilteredEvents, categories, activeProfile.interests]);

  const myBookmarksCount = bookmarks.filter((b) => b.student_id === activeProfile.id).length;
  const myRegsCount = registrations.filter(
    (r) => r.student_id === activeProfile.id && r.status === 'confirmed'
  ).length;
  const unreadNotifs = notifications.filter(
    (n) => !n.is_read && (n.recipient_role === 'student' || n.recipient_role === 'all')
  ).length;

  const visibleAnnouncements = announcements.filter(
    (a) => selectedCollegeId === 'all' || a.college_id === selectedCollegeId
  );

  return (
    <PortalShell
      role="student"
      title={`Welcome back, ${activeProfile.full_name.split(' ')[0]}`}
      subtitle={`${activeProfile.department} · ${activeProfile.year_of_study ?? 'Student'}`}
      primaryAction={
        <Link
          href="/student/explore"
          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-violet-800"
        >
          <span>Explore All Events</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <PageTransition className="space-y-8">
        {/* Metrics strip */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Live Campus Events</span>
              <Calendar className="h-4 w-4 text-violet-700" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={collegeFilteredEvents.length} />
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>My Registrations</span>
              <Ticket className="h-4 w-4 text-blue-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={myRegsCount} />
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Saved Bookmarks</span>
              <Bookmark className="h-4 w-4 text-orange-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={myBookmarksCount} />
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Unread Updates</span>
              <Bell className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-950">
              <AnimatedCounter value={unreadNotifs} />
            </p>
          </div>
        </section>

        {/* Official Campus Announcements */}
        {visibleAnnouncements.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Megaphone className="h-5 w-5 text-violet-700" />
                <h2 className="font-display text-lg font-bold text-slate-950">
                  Official Campus Announcements
                </h2>
              </div>
              <span className="text-xs text-slate-500">Published by Campus Admin</span>
            </div>
            <div className="mt-4 divide-y divide-slate-100">
              {visibleAnnouncements.slice(0, 3).map((ann) => (
                <div key={ann.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span
                      className={
                        ann.priority === 'important'
                          ? 'font-semibold text-orange-700'
                          : 'font-medium text-blue-700'
                      }
                    >
                      {ann.priority === 'important' ? 'Important Notice' : 'Campus Update'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ann.author_name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatEventDate(ann.published_at)}</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold text-slate-950">
                    {ann.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{ann.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Personalized Feed */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950">
                Personalized Campus Feed
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Ranked using your selected interests:{' '}
                {activeProfile.interests.length > 0
                  ? activeProfile.interests.join(', ')
                  : 'All campus categories'}
              </p>
            </div>
            <Link
              href="/student/profile"
              className="text-sm font-semibold text-violet-700 hover:underline"
            >
              Tune Interests →
            </Link>
          </div>

          {!isHydrated ? (
            <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : personalizedEvents.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="font-display text-lg font-bold text-slate-900">
                No approved events found for this campus filter
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Switch campus filter to All Partner Campuses or check back after Admin reviews.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {personalizedEvents.map((evt) => (
                <EventCard key={evt.id} event={evt} />
              ))}
            </div>
          )}
        </section>
      </PageTransition>
    </PortalShell>
  );
}
