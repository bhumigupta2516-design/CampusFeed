'use client';

import { useMemo, useState } from 'react';
import { PortalShell } from '@/components/layout/PortalShell';
import { EventCard } from '@/components/ui/EventCard';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import type { EventType } from '@/types/database';

const OPPORTUNITY_TYPES: Array<{ value: 'all' | EventType; label: string }> = [
  { value: 'all', label: 'All Opportunities' },
  { value: 'hackathon', label: 'Hackathons' },
  { value: 'internship', label: 'Internships' },
  { value: 'scholarship', label: 'Scholarships' },
  { value: 'competition', label: 'Competitions' },
];

export default function StudentOpportunitiesPage() {
  const { publishedEvents, selectedCollegeId } = useCampusFeed();
  const [typeFilter, setTypeFilter] = useState<'all' | EventType>('all');

  const opportunities = useMemo(() => {
    const allowed = new Set<EventType>([
      'hackathon',
      'internship',
      'scholarship',
      'competition',
    ]);
    return publishedEvents.filter((evt) => {
      if (!allowed.has(evt.event_type)) return false;
      if (selectedCollegeId !== 'all' && evt.college_id !== selectedCollegeId) return false;
      if (typeFilter !== 'all' && evt.event_type !== typeFilter) return false;
      return true;
    });
  }, [publishedEvents, selectedCollegeId, typeFilter]);

  return (
    <PortalShell
      role="student"
      title="Opportunities Hub"
      subtitle="Discover hackathons, summer fellowships, scholarships, and inter-college competitions"
    >
      <PageTransition className="space-y-6">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          {OPPORTUNITY_TYPES.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setTypeFilter(tab.value)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                typeFilter === tab.value
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((opp) => (
            <EventCard key={opp.id} event={opp} />
          ))}
        </div>
      </PageTransition>
    </PortalShell>
  );
}
