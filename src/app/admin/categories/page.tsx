'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';

export default function AdminCategoriesPage() {
  const { categories, events, createCategoryByAdmin, toggleCategoryActive } = useCampusFeed();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [accentHex, setAccentHex] = useState('#6D28D9');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createCategoryByAdmin({ name, description, accent_hex: accentHex });
    setName('');
    setDescription('');
  };

  return (
    <PortalShell
      role="admin"
      title="Event Categories"
      subtitle="Create and toggle discovery categories across all partner campuses"
    >
      <PageTransition className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {categories.map((cat) => {
            const count = events.filter((e) => e.category_id === cat.id).length;
            return (
              <div
                key={cat.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: cat.accent_hex }}
                    />
                    <h2 className="font-display text-base font-bold text-slate-950">{cat.name}</h2>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      ({count} events)
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{cat.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleCategoryActive(cat.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold shrink-0 ${
                    cat.is_active
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-100 text-slate-600'
                  }`}
                >
                  {cat.is_active ? 'Active' : 'Hidden'}
                </button>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={handleAdd}
          className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
        >
          <h2 className="font-display text-base font-bold text-slate-950">Add Category</h2>
          <div>
            <label htmlFor="cat-name" className="block text-xs font-semibold text-slate-700">
              Category Name
            </label>
            <input
              id="cat-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Sports & Athletics"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="cat-desc" className="block text-xs font-semibold text-slate-700">
              Description
            </label>
            <textarea
              id="cat-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Inter-hostel tournaments, marathons, and esports..."
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="cat-color" className="block text-xs font-semibold text-slate-700">
              Accent Color
            </label>
            <select
              id="cat-color"
              value={accentHex}
              onChange={(e) => setAccentHex(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="#6D28D9">CampusFeed Purple</option>
              <option value="#2563EB">Electric Blue</option>
              <option value="#EA580C">Vibrant Orange</option>
              <option value="#D946EF">Coral Magenta</option>
              <option value="#0D9488">Teal</option>
            </select>
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
          >
            <Plus className="h-4 w-4" />
            <span>Create Category</span>
          </button>
        </form>
      </PageTransition>
    </PortalShell>
  );
}
