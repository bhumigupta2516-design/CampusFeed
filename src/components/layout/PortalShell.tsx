'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Award,
  BarChart3,
  Bell,
  Bookmark,
  Building2,
  CalendarDays,
  CheckSquare,
  Compass,
  FolderKanban,
  Home,
  LayoutDashboard,
  Megaphone,
  Menu,
  PlusCircle,
  Settings,
  ShieldCheck,
  Ticket,
  User,
  Users,
  X,
} from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { ToastViewport } from '@/components/ui/ToastViewport';
import { useCampusFeed } from '@/context/CampusFeedContext';
import type { UserRole } from '@/types/database';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export function PortalShell({
  role,
  title,
  subtitle,
  primaryAction,
  children,
}: {
  role: UserRole;
  title: string;
  subtitle?: string;
  primaryAction?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    colleges,
    selectedCollegeId,
    setSelectedCollegeId,
    activeProfile,
    activeRole,
    switchPreviewProfile,
    notifications,
    events,
    organisations,
  } = useCampusFeed();

  const unreadCount = notifications.filter(
    (n) => !n.is_read && (n.recipient_role === role || n.recipient_role === 'all')
  ).length;

  const pendingApprovalsCount = events.filter((e) => e.approval_status === 'pending').length;
  const pendingOrgsCount = organisations.filter(
    (o) => o.verification_status === 'pending'
  ).length;

  const studentNav: NavItem[] = [
    { label: 'Home', href: '/student', icon: Home },
    { label: 'Explore Events', href: '/student/explore', icon: Compass },
    { label: 'Categories', href: '/student/categories', icon: FolderKanban },
    { label: 'Opportunities', href: '/student/opportunities', icon: Award },
    { label: 'My Registrations', href: '/student/registrations', icon: Ticket },
    { label: 'Bookmarks', href: '/student/bookmarks', icon: Bookmark },
    { label: 'Notifications', href: '/student/notifications', icon: Bell, badge: unreadCount },
    { label: 'My Profile', href: '/student/profile', icon: User },
    { label: 'Settings', href: '/student/settings', icon: Settings },
  ];

  const organiserNav: NavItem[] = [
    { label: 'Dashboard', href: '/organiser', icon: LayoutDashboard },
    { label: 'Create Event', href: '/organiser/create-event', icon: PlusCircle },
    { label: 'My Events', href: '/organiser/events', icon: CalendarDays },
    { label: 'Registrations', href: '/organiser/registrations', icon: Ticket },
    { label: 'Analytics', href: '/organiser/analytics', icon: BarChart3 },
    { label: 'Notifications', href: '/organiser/notifications', icon: Bell, badge: unreadCount },
    { label: 'Organisation Profile', href: '/organiser/profile', icon: Building2 },
    { label: 'Settings', href: '/organiser/settings', icon: Settings },
  ];

  const adminNav: NavItem[] = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard },
    {
      label: 'Event Approvals',
      href: '/admin/approvals',
      icon: CheckSquare,
      badge: pendingApprovalsCount,
    },
    {
      label: 'Organiser Verification',
      href: '/admin/organisers',
      icon: ShieldCheck,
      badge: pendingOrgsCount,
    },
    { label: 'Manage Events', href: '/admin/events', icon: CalendarDays },
    { label: 'Manage Students', href: '/admin/users', icon: Users },
    { label: 'Manage Clubs', href: '/admin/clubs', icon: Building2 },
    { label: 'Categories', href: '/admin/categories', icon: FolderKanban },
    { label: 'Announcements', href: '/admin/announcements', icon: Megaphone },
    { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    { label: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  const navItems = role === 'admin' ? adminNav : role === 'organiser' ? organiserNav : studentNav;
  const roleLabel =
    role === 'admin' ? 'Admin Portal' : role === 'organiser' ? 'Organiser Portal' : 'Student Portal';

  const roleMismatch = activeRole !== role;

  const handleSwitchPortal = (targetRole: UserRole) => {
    switchPreviewProfile(targetRole);
    router.push(
      targetRole === 'admin' ? '/admin' : targetRole === 'organiser' ? '/organiser' : '/student'
    );
  };

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-5">
      <div>
        <div className="flex items-center justify-between px-2">
          <BrandMark href="/" />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 px-2 text-xs font-semibold tracking-wide text-slate-500">{roleLabel}</p>

        <nav className="mt-3 space-y-1" aria-label={`${roleLabel} navigation`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === `/${role}`
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-violet-50 text-violet-800 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-violet-700' : 'text-slate-400'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="rounded-md bg-orange-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-orange-800 tabular-nums">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold text-slate-900">Preview Role Switcher</p>
          <p className="mt-0.5 text-xs text-slate-500">
            Prototype mode only — server RLS enforces real roles in Supabase.
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-lg bg-slate-200/70 p-1">
            {(['student', 'organiser', 'admin'] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleSwitchPortal(r)}
                className={`rounded-md px-2 py-1 text-xs font-medium capitalize transition-colors ${
                  role === r
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-700 text-xs font-bold text-white">
            {activeProfile.avatar_initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              {activeProfile.full_name}
            </p>
            <p className="truncate text-xs text-slate-500">{activeProfile.email}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <aside className="hidden w-68 shrink-0 border-r border-slate-200 bg-white lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{SidebarContent}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 border-r border-slate-200 bg-white shadow-xl">
            {SidebarContent}
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate font-display text-lg font-bold text-slate-950 sm:text-xl">
                  {title}
                </h1>
                {subtitle && <p className="truncate text-xs text-slate-500">{subtitle}</p>}
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <label className="sr-only" htmlFor="campus-scope-select">
                Filter campus
              </label>
              <select
                id="campus-scope-select"
                value={selectedCollegeId}
                onChange={(e) => setSelectedCollegeId(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-violet-600 focus:outline-none"
              >
                <option value="all">All Partner Campuses</option>
                {colleges.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortName} — {c.city}
                  </option>
                ))}
              </select>
              {primaryAction}
            </div>
          </div>

          {roleMismatch && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-amber-200 bg-amber-50 px-5 py-2 text-xs text-amber-900 lg:px-8">
              <span>
                You are browsing <strong>{roleLabel}</strong> while your preview session is set to{' '}
                <strong className="capitalize">{activeRole}</strong>. Some mutations require the
                matching role.
              </span>
              <button
                type="button"
                onClick={() => switchPreviewProfile(role)}
                className="rounded-md bg-amber-900 px-2.5 py-1 font-semibold text-white hover:bg-amber-950"
              >
                Switch Preview Role to {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            </div>
          )}
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-6 lg:px-8 lg:py-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200/80 bg-blue-50/70 px-4 py-2.5 text-xs text-blue-950">
            <span>
              <strong>Local Preview Mode:</strong> Interactive sample data stored in your browser.
              No live Supabase authentication or database writes are active yet.
            </span>
            <Link href="/login" className="font-semibold text-blue-700 hover:underline">
              Role &amp; Security Notes
            </Link>
          </div>
          {children}
        </main>
      </div>
      <ToastViewport />
    </div>
  );
}
