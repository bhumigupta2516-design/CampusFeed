'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Filter, Search, X } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { EventCard } from '@/components/ui/EventCard';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import type { EventScheduleStatus, EventType } from '@/types/database';

function ExploreEventsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') ?? 'all';

  const { publishedEvents, categories, selectedCollegeId } = useCampusFeed();

  const [query, setQuery] = useState(initialQuery);
  const [categoryId, setCategoryId] = useState(initialCategory);
  const [eventType, setEventType] = useState<'all' | EventType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | EventScheduleStatus>('all');
  const [dateFilter, setDateFilter] = useState<'all' | 'this-month' | 'next-month'>('all');

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedEvents.filter((evt) => {
      if (selectedCollegeId !== 'all' && evt.college_id !== selectedCollegeId) return false;
      if (categoryId !== 'all' && evt.category_id !== categoryId) return false;
      if (eventType !== 'all' && evt.event_type !== eventType) return false;
      if (statusFilter !== 'all' && evt.schedule_status !== statusFilter) return false;
      if (dateFilter === 'this-month' && !evt.date.startsWith('2026-11')) return false;
      if (dateFilter === 'next-month' && !evt.date.startsWith('2026-12')) return false;
      if (q) {
        const hay = `${evt.title} ${evt.summary} ${evt.organisation_name} ${evt.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [publishedEvents, selectedCollegeId, categoryId, eventType, statusFilter, dateFilter, query]);

  const clearFilters = () => {
    setQuery('');
    setCategoryId('all');
    setEventType('all');
    setStatusFilter('all');
    setDateFilter('all');
  };

  return (
    <PortalShell
      role="student"
      title="Explore Campus Events"
      subtitle="Only Admin-approved and published listings appear in student discovery"
    >
      <PageTransition className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, club, or keyword..."
                aria-label="Search events"
                className="w-full rounded-xl border border-slate-300 py-2.5 pr-4 pl-10 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                aria-label="Filter by category"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                <option value="all">All Categories</option>
                {categories
                  .filter((c) => c.is_active)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value as 'all' | EventType)}
                aria-label="Filter by event type"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                <option value="all">All Types</option>
                <option value="hackathon">Hackathon</option>
                <option value="workshop">Workshop</option>
                <option value="competition">Competition</option>
                <option value="event">Campus Event</option>
                <option value="internship">Internship</option>
                <option value="scholarship">Scholarship</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={dateFilter}
                onChange={(e) =>
                  setDateFilter(e.target.value as 'all' | 'this-month' | 'next-month')
                }
                aria-label="Filter by date window"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                <option value="all">Any Date</option>
                <option value="this-month">November 2026</option>
                <option value="next-month">December 2026</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1">
              {(['all', 'upcoming', 'ongoing', 'completed', 'cancelled'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize whitespace-nowrap transition-colors ${
                    statusFilter === status
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {status === 'all' ? 'All Statuses' : status}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-600">
              <span className="tabular-nums font-medium">
                {filteredEvents.length} matching results
              </span>
              {(query ||
                categoryId !== 'all' ||
                eventType !== 'all' ||
                statusFilter !== 'all' ||
                dateFilter !== 'all') && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 font-semibold text-violet-700 hover:underline"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <Filter className="mx-auto h-7 w-7 text-slate-400" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-950">
              No events match your filters
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Try broadening your keyword, category, or date selection.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-xl bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-800"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </PageTransition>
    </PortalShell>
  );
}

export default function StudentExplorePage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-600">Loading explore feed...</div>}>
      <ExploreEventsContent />
    </Suspense>
  );
}
