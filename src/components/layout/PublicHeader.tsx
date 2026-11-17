'use client';

import Link from 'next/link';
import { BrandMark } from '@/components/ui/BrandMark';

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
        <BrandMark href="/" />

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <Link
            href="/student/explore"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-950"
          >
            Explore Events
          </Link>
          <Link
            href="/student/opportunities"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-950"
          >
            Opportunities
          </Link>
          <a
            href="#categories"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-950"
          >
            Categories
          </a>
          <a
            href="#how-it-works"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-950"
          >
            How It Works
          </a>
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-lg bg-violet-700 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
          >
            Open Portals
          </Link>
        </div>
      </div>
    </header>
  );
}
