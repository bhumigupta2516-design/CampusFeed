'use client';

import Link from 'next/link';
import { Bookmark } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { EventCard } from '@/components/ui/EventCard';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function StudentBookmarksPage() {
  const { bookmarks, publishedEvents, activeProfile } = useCampusFeed();

  const savedIds = new Set(
    bookmarks.filter((b) => b.student_id === activeProfile.id).map((b) => b.event_id)
  );
  const savedEvents = publishedEvents.filter((e) => savedIds.has(e.id));

  return (
    <PortalShell
      role="student"
      title="Saved Bookmarks"
      subtitle="Events and opportunities you saved for later review"
    >
      <PageTransition>
        {savedEvents.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <Bookmark className="mx-auto h-7 w-7 text-slate-400" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-950">
              No bookmarked events yet
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Tap the bookmark button on any campus event to keep track of deadlines.
            </p>
            <Link
              href="/student/explore"
              className="mt-4 inline-flex rounded-xl bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-800"
            >
              Explore Campus Feed
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {savedEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </PageTransition>
    </PortalShell>
  );
}
