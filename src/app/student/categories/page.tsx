'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function StudentCategoriesPage() {
  const { categories, publishedEvents, selectedCollegeId } = useCampusFeed();

  return (
    <PortalShell
      role="student"
      title="Event Categories"
      subtitle="Browse active campus topics managed by administrators"
    >
      <PageTransition>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories
            .filter((c) => c.is_active)
            .map((cat) => {
              const matching = publishedEvents.filter(
                (e) =>
                  e.category_id === cat.id &&
                  (selectedCollegeId === 'all' || e.college_id === selectedCollegeId)
              );
              return (
                <Link
                  key={cat.id}
                  href={`/student/explore?category=${cat.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-violet-300 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="h-2.5 w-10 rounded-full"
                        style={{ backgroundColor: cat.accent_hex }}
                      />
                      <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                        {matching.length} published
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-lg font-bold text-slate-950 group-hover:text-violet-700">
                      {cat.name}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700">
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
        </div>
      </PageTransition>
    </PortalShell>
  );
}
