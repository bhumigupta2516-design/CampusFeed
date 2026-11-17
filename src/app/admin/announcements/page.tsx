'use client';

import { useState } from 'react';
import { Megaphone } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate } from '@/lib/formatters';

export default function AdminAnnouncementsPage() {
  const { colleges, announcements, publishAnnouncementByAdmin } = useCampusFeed();
  const [collegeId, setCollegeId] = useState('pce-jaipur');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [priority, setPriority] = useState<'standard' | 'important'>('important');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    publishAnnouncementByAdmin({
      college_id: collegeId,
      title,
      body,
      priority,
    });
    setTitle('');
    setBody('');
  };

  return (
    <PortalShell
      role="admin"
      title="Official Campus Announcements"
      subtitle="Broadcast verified administrative notices directly to student feeds"
    >
      <PageTransition className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handlePublish}
          className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
        >
          <div className="flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-violet-700" />
            <h2 className="font-display text-base font-bold text-slate-950">
              Publish Official Notice
            </h2>
          </div>

          <div>
            <label htmlFor="ann-college" className="block text-xs font-semibold text-slate-700">
              Target Campus
            </label>
            <select
              id="ann-college"
              value={collegeId}
              onChange={(e) => setCollegeId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {colleges.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ann-priority" className="block text-xs font-semibold text-slate-700">
              Priority
            </label>
            <select
              id="ann-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as 'standard' | 'important')}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="important">Important Campus Notice</option>
              <option value="standard">Standard Update</option>
            </select>
          </div>

          <div>
            <label htmlFor="ann-title" className="block text-xs font-semibold text-slate-700">
              Headline
            </label>
            <input
              id="ann-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Annual Tech Fest Registrations Schedule"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="ann-body" className="block text-xs font-semibold text-slate-700">
              Notice Details
            </label>
            <textarea
              id="ann-body"
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Clear campus guidance, timings, and contact office..."
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
          >
            Broadcast Announcement
          </button>
        </form>

        <div className="space-y-4 lg:col-span-7">
          {announcements.map((ann) => {
            const college = colleges.find((c) => c.id === ann.college_id);
            return (
              <div
                key={ann.id}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span
                    className={
                      ann.priority === 'important'
                        ? 'font-semibold text-orange-700'
                        : 'font-semibold text-blue-700'
                    }
                  >
                    {ann.priority === 'important' ? 'Important Notice' : 'Standard Update'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{college?.shortName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatEventDate(ann.published_at)}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-950">{ann.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{ann.body}</p>
                <p className="mt-3 text-xs text-slate-500">Issued by {ann.author_name}</p>
              </div>
            );
          })}
        </div>
      </PageTransition>
    </PortalShell>
  );
}
