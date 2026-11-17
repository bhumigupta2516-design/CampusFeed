'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bookmark, Calendar, MapPin, Users } from 'lucide-react';
import type { CampusEvent } from '@/types/database';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate, formatEventTypeLabel, getScheduleMeta } from '@/lib/formatters';
import { EventPoster } from './EventPoster';

export function EventCard({
  event,
  href,
}: {
  event: CampusEvent;
  href?: string;
}) {
  const { categories, colleges, isBookmarked, toggleBookmark, isRegisteredForEvent } =
    useCampusFeed();

  const category = categories.find((c) => c.id === event.category_id);
  const college = colleges.find((c) => c.id === event.college_id);
  const bookmarked = isBookmarked(event.id);
  const registered = isRegisteredForEvent(event.id);
  const schedule = getScheduleMeta(event.schedule_status);
  const targetHref = href ?? `/student/events/${event.id}`;

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
        <Link href={targetHref} className="block h-full w-full">
          <EventPoster
            src={event.poster_url}
            alt={event.title}
            title={event.title}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleBookmark(event.id)}
          aria-label={bookmarked ? `Remove ${event.title} from bookmarks` : `Bookmark ${event.title}`}
          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
            bookmarked
              ? 'border-violet-600 bg-violet-600 text-white'
              : 'border-white/40 bg-slate-950/65 text-white hover:bg-slate-950/85'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
          <span className="text-violet-700">{category?.name ?? formatEventTypeLabel(event.event_type)}</span>
          <span aria-hidden="true">·</span>
          <span>{college?.shortName ?? 'Campus'}</span>
          <span aria-hidden="true">·</span>
          <span
            className={
              event.schedule_status === 'cancelled'
                ? 'font-semibold text-rose-700'
                : event.schedule_status === 'ongoing'
                  ? 'font-semibold text-violet-700'
                  : 'text-slate-600'
            }
          >
            {schedule.label}
          </span>
        </div>

        <Link
          href={targetHref}
          className="mt-2 font-display text-lg font-bold leading-snug text-slate-950 transition-colors group-hover:text-violet-700"
        >
          {event.title}
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {event.summary}
        </p>

        <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-blue-600" />
            <span className="tabular-nums">
              {formatEventDate(event.date)} · {event.start_time} IST
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-600" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 tabular-nums">
            <Users className="h-3.5 w-3.5 text-slate-400" />
            <span>
              {event.registered_count}/{event.capacity} spots
            </span>
          </div>
          <Link
            href={targetHref}
            className={`inline-flex items-center justify-center rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              registered
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'bg-slate-950 text-white hover:bg-violet-700'
            }`}
          >
            {registered ? 'Registered (Preview)' : 'View Details'}
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
