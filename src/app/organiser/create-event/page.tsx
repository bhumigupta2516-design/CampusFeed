'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Eye, MapPin, Send, Save, Upload } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { EventPoster } from '@/components/ui/EventPoster';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate } from '@/lib/formatters';
import type { CampusEvent } from '@/types/database';

const POSTER_PRESETS = [
  { label: 'Hackathon Light Sculpture', url: '/images/poster_tech_hackathon_1794931619648.jpg' },
  { label: 'Robotics Lab Session', url: '/images/poster_robotics_workshop_1794931620727.jpg' },
  { label: 'Auditorium Summit Stage', url: '/images/poster_design_summit_1794931620523.jpg' },
  { label: 'Campus Amphitheater Night', url: '/images/poster_cultural_fest_1794931621566.jpg' },
  { label: 'Innovation Hall Sprint', url: '/images/hero_campus_hackathon_1794931619886.jpg' },
];

export default function OrganiserCreateEventPage() {
  const router = useRouter();
  const { colleges, categories, organisations, createOrganiserEvent } = useCampusFeed();

  const [collegeId, setCollegeId] = useState('pce-jaipur');
  const [organisationId, setOrganisationId] = useState(organisations[0]?.id ?? 'org-acm-pce');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? 'cat-hackathons');
  const [eventType, setEventType] = useState<CampusEvent['event_type']>('hackathon');
  const [date, setDate] = useState('2026-12-18');
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('17:00');
  const [venue, setVenue] = useState('');
  const [mode, setMode] = useState<CampusEvent['mode']>('In-Person');
  const [eligibility, setEligibility] = useState('Open to all B.Tech / BCA students');
  const [deadline, setDeadline] = useState('2026-12-15');
  const [capacity, setCapacity] = useState(120);
  const [registrationMode, setRegistrationMode] =
    useState<CampusEvent['registration_mode']>('in_platform');
  const [registrationUrl, setRegistrationUrl] = useState('');
  const [posterUrl, setPosterUrl] = useState(POSTER_PRESETS[0].url);
  const [prizePool, setPrizePool] = useState('');
  const [tagsText, setTagsText] = useState('Campus, Tech, PCE Jaipur');
  const [showPreview, setShowPreview] = useState(true);
  const [error, setError] = useState('');

  const handlePosterUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid PNG, JPG, or WEBP poster image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPosterUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (submitImmediately: boolean) => {
    setError('');
    if (title.trim().length < 4) {
      setError('Event title must be at least 4 characters.');
      return;
    }
    if (summary.trim().length < 10) {
      setError('Please provide a short summary (at least 10 characters).');
      return;
    }
    if (description.trim().length < 20) {
      setError('Please enter full event details (at least 20 characters).');
      return;
    }
    if (!venue.trim()) {
      setError('Venue or online meeting location is required.');
      return;
    }
    if (deadline > date) {
      setError('Registration deadline cannot be after the event date.');
      return;
    }
    if (capacity < 1) {
      setError('Registration capacity must be at least 1.');
      return;
    }
    if (registrationMode === 'external' && !registrationUrl.trim().startsWith('http')) {
      setError('Please enter a valid external registration URL starting with https://');
      return;
    }

    const res = createOrganiserEvent({
      college_id: collegeId,
      organisation_id: organisationId,
      title,
      summary,
      description,
      category_id: categoryId,
      event_type: eventType,
      date,
      start_time: startTime,
      end_time: endTime,
      venue,
      mode,
      eligibility,
      registration_deadline: deadline,
      capacity,
      registration_mode: registrationMode,
      registration_url: registrationUrl,
      poster_url: posterUrl,
      prize_pool: prizePool,
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      submitImmediately,
    });

    if (!res.ok) {
      setError(res.error ?? 'Failed to save event.');
      return;
    }

    router.push('/organiser/events');
  };

  const selectedOrgName =
    organisations.find((o) => o.id === organisationId)?.name ?? 'Campus Club';
  const selectedCategoryName =
    categories.find((c) => c.id === categoryId)?.name ?? 'Campus Event';

  return (
    <PortalShell
      role="organiser"
      title="Create Event"
      subtitle="Save as draft or submit for Admin moderation — preview before submitting"
      primaryAction={
        <button
          type="button"
          onClick={() => setShowPreview((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>{showPreview ? 'Hide Preview' : 'Show Preview'}</span>
        </button>
      }
    >
      <PageTransition className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(true);
          }}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-7"
        >
          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="evt-college" className="block text-xs font-semibold text-slate-700">
                Campus
              </label>
              <select
                id="evt-college"
                value={collegeId}
                onChange={(e) => setCollegeId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                {colleges.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="evt-org" className="block text-xs font-semibold text-slate-700">
                Host Organisation
              </label>
              <select
                id="evt-org"
                value={organisationId}
                onChange={(e) => setOrganisationId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                {organisations.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name} ({o.verification_status})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="evt-title" className="block text-xs font-semibold text-slate-700">
              Event Title
            </label>
            <input
              id="evt-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Poornima Open-Source Sprint 2026"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="evt-summary" className="block text-xs font-semibold text-slate-700">
              One-Line Summary
            </label>
            <input
              id="evt-summary"
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Concise hook displayed on feed cards"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="evt-desc" className="block text-xs font-semibold text-slate-700">
              Full Description
            </label>
            <textarea
              id="evt-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Agenda, tracks, speaker info, and what students should bring..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="evt-cat" className="block text-xs font-semibold text-slate-700">
                Category
              </label>
              <select
                id="evt-cat"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="evt-type" className="block text-xs font-semibold text-slate-700">
                Event Type
              </label>
              <select
                id="evt-type"
                value={eventType}
                onChange={(e) => setEventType(e.target.value as CampusEvent['event_type'])}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                <option value="event">Campus Event</option>
                <option value="hackathon">Hackathon</option>
                <option value="workshop">Workshop</option>
                <option value="competition">Competition</option>
                <option value="internship">Internship</option>
                <option value="scholarship">Scholarship</option>
              </select>
            </div>

            <div>
              <label htmlFor="evt-mode" className="block text-xs font-semibold text-slate-700">
                Format
              </label>
              <select
                id="evt-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value as CampusEvent['mode'])}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                <option value="In-Person">In-Person</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Online">Online</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="evt-date" className="block text-xs font-semibold text-slate-700">
                Event Date
              </label>
              <input
                id="evt-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="evt-start" className="block text-xs font-semibold text-slate-700">
                Start Time
              </label>
              <input
                id="evt-start"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="evt-end" className="block text-xs font-semibold text-slate-700">
                End Time
              </label>
              <input
                id="evt-end"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="evt-venue" className="block text-xs font-semibold text-slate-700">
                Venue / Room
              </label>
              <input
                id="evt-venue"
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g., Seminar Hall 2, Block A, PCE Jaipur"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="evt-elig" className="block text-xs font-semibold text-slate-700">
                Eligibility
              </label>
              <input
                id="evt-elig"
                type="text"
                value={eligibility}
                onChange={(e) => setEligibility(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="evt-deadline" className="block text-xs font-semibold text-slate-700">
                Registration Deadline
              </label>
              <input
                id="evt-deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="evt-cap" className="block text-xs font-semibold text-slate-700">
                Capacity
              </label>
              <input
                id="evt-cap"
                type="number"
                min={1}
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="evt-regmode" className="block text-xs font-semibold text-slate-700">
                Registration Flow
              </label>
              <select
                id="evt-regmode"
                value={registrationMode}
                onChange={(e) =>
                  setRegistrationMode(e.target.value as CampusEvent['registration_mode'])
                }
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                <option value="in_platform">In-Platform Preview</option>
                <option value="external">External Link</option>
              </select>
            </div>
          </div>

          {registrationMode === 'external' && (
            <div>
              <label htmlFor="evt-url" className="block text-xs font-semibold text-slate-700">
                External Registration URL
              </label>
              <input
                id="evt-url"
                type="url"
                value={registrationUrl}
                onChange={(e) => setRegistrationUrl(e.target.value)}
                placeholder="https://forms.example/event-register"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="evt-prize" className="block text-xs font-semibold text-slate-700">
                Prize Pool / Stipend (optional)
              </label>
              <input
                id="evt-prize"
                type="text"
                value={prizePool}
                onChange={(e) => setPrizePool(e.target.value)}
                placeholder="e.g., ₹25,000 + Certificates"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="evt-tags" className="block text-xs font-semibold text-slate-700">
                Tags (comma-separated)
              </label>
              <input
                id="evt-tags"
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Poster selector & upload */}
          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-800">Event Poster</p>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50">
                <Upload className="h-3.5 w-3.5" />
                <span>Upload Local Poster</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePosterUpload}
                  className="sr-only"
                />
              </label>
            </div>
            <select
              value={POSTER_PRESETS.some((p) => p.url === posterUrl) ? posterUrl : ''}
              onChange={(e) => {
                if (e.target.value) setPosterUrl(e.target.value);
              }}
              aria-label="Choose poster preset"
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-violet-600 focus:outline-none"
            >
              <option value="">Custom Uploaded / URL Poster</option>
              {POSTER_PRESETS.map((preset) => (
                <option key={preset.url} value={preset.url}>
                  Preset: {preset.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => handleSubmit(false)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Save className="h-4 w-4" />
              <span>Save as Draft</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
            >
              <Send className="h-4 w-4" />
              <span>Submit for Admin Approval</span>
            </button>
          </div>
        </form>

        {showPreview && (
          <aside className="lg:col-span-5">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold text-slate-500">
                  Live Pre-Submission Preview
                </p>
                <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
                  <div className="aspect-4/3 w-full bg-slate-100">
                    <EventPoster
                      src={posterUrl}
                      alt={title || 'Event poster preview'}
                      title={title || 'Untitled Event'}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="text-violet-700">{selectedCategoryName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedOrgName}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-950">
                      {title.trim() || 'Your Event Title'}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      {summary.trim() || 'Your one-line hook will appear here on student feeds.'}
                    </p>
                    <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                      <div className="flex items-center gap-2 tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-blue-600" />
                        <span>
                          {formatEventDate(date)} · {startTime} IST
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-orange-600" />
                        <span>{venue.trim() || 'Campus venue pending'}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  Note: Submitting queues this event as <strong>Pending Review</strong>. It will not
                  appear in the Student Portal until approved by an Admin.
                </p>
              </div>
            </div>
          </aside>
        )}
      </PageTransition>
    </PortalShell>
  );
}
