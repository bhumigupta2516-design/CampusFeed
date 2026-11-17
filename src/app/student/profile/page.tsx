'use client';

import { useState } from 'react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function StudentProfilePage() {
  const { activeProfile, colleges, categories, updateActiveProfile } = useCampusFeed();

  const [fullName, setFullName] = useState(activeProfile.full_name);
  const [department, setDepartment] = useState(activeProfile.department);
  const [yearOfStudy, setYearOfStudy] = useState(activeProfile.year_of_study ?? '3rd Year (Sem V)');
  const [bio, setBio] = useState(activeProfile.bio);
  const [interests, setInterests] = useState<string[]>(activeProfile.interests);
  const [collegeId, setCollegeId] = useState(activeProfile.college_id);

  const toggleInterest = (name: string) => {
    setInterests((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateActiveProfile({
      full_name: fullName.trim() || activeProfile.full_name,
      department: department.trim() || activeProfile.department,
      year_of_study: yearOfStudy,
      bio: bio.trim(),
      interests,
      college_id: collegeId,
    });
  };

  return (
    <PortalShell
      role="student"
      title="My Profile & Interests"
      subtitle="Personalize your campus feed recommendations"
    >
      <PageTransition>
        <form
          onSubmit={handleSave}
          className="max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="stu-name" className="block text-sm font-medium text-slate-800">
                Full Name
              </label>
              <input
                id="stu-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="stu-college" className="block text-sm font-medium text-slate-800">
                College
              </label>
              <select
                id="stu-college"
                value={collegeId}
                onChange={(e) => setCollegeId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              >
                {colleges.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="stu-dept" className="block text-sm font-medium text-slate-800">
                Department
              </label>
              <input
                id="stu-dept"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="stu-year" className="block text-sm font-medium text-slate-800">
                Year of Study
              </label>
              <input
                id="stu-year"
                type="text"
                value={yearOfStudy}
                onChange={(e) => setYearOfStudy(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="stu-bio" className="block text-sm font-medium text-slate-800">
              Bio
            </label>
            <textarea
              id="stu-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-slate-800">Feed Interests</p>
            <p className="mt-0.5 text-xs text-slate-500">
              Select topics to prioritize matching events on your Student Home feed.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((cat) => {
                const selected = interests.includes(cat.name);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleInterest(cat.name)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      selected
                        ? 'border-violet-700 bg-violet-700 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="submit"
              className="rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
            >
              Save Profile (Preview)
            </button>
          </div>
        </form>
      </PageTransition>
    </PortalShell>
  );
}
