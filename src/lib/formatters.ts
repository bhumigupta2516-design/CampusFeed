import type { EventApprovalStatus, EventScheduleStatus, EventType } from '@/types/database';

export function formatEventDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatShortDate(isoOrDate: string): string {
  const parsed = new Date(isoOrDate);
  if (Number.isNaN(parsed.getTime())) return isoOrDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

export function formatEventTypeLabel(type: EventType): string {
  switch (type) {
    case 'hackathon':
      return 'Hackathon';
    case 'workshop':
      return 'Workshop';
    case 'competition':
      return 'Competition';
    case 'internship':
      return 'Internship';
    case 'scholarship':
      return 'Scholarship';
    default:
      return 'Campus Event';
  }
}

export function getApprovalMeta(status: EventApprovalStatus): {
  label: string;
  toneClass: string;
} {
  switch (status) {
    case 'published':
      return { label: 'Published', toneClass: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    case 'approved':
      return { label: 'Approved', toneClass: 'text-blue-700 bg-blue-50 border-blue-200' };
    case 'pending':
      return { label: 'Pending Review', toneClass: 'text-amber-700 bg-amber-50 border-amber-200' };
    case 'rejected':
      return { label: 'Rejected', toneClass: 'text-rose-700 bg-rose-50 border-rose-200' };
    default:
      return { label: 'Draft', toneClass: 'text-slate-700 bg-slate-100 border-slate-200' };
  }
}

export function getScheduleMeta(status: EventScheduleStatus): {
  label: string;
  toneClass: string;
} {
  switch (status) {
    case 'ongoing':
      return { label: 'Ongoing Today', toneClass: 'text-violet-700 bg-violet-50 border-violet-200' };
    case 'completed':
      return { label: 'Completed', toneClass: 'text-slate-600 bg-slate-100 border-slate-200' };
    case 'cancelled':
      return { label: 'Cancelled', toneClass: 'text-rose-700 bg-rose-50 border-rose-200' };
    default:
      return { label: 'Upcoming', toneClass: 'text-blue-700 bg-blue-50 border-blue-200' };
  }
}
