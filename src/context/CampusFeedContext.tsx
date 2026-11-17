'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_BOOKMARKS,
  INITIAL_CATEGORIES,
  INITIAL_COLLEGES,
  INITIAL_EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORGANISATIONS,
  INITIAL_PROFILES,
  INITIAL_REGISTRATIONS,
  INITIAL_REVIEWS,
} from '@/data/mock-data';
import type {
  Announcement,
  Bookmark,
  CampusEvent,
  College,
  EventCategory,
  EventRegistration,
  EventReview,
  Notification,
  Organisation,
  Profile,
  UserRole,
} from '@/types/database';

const STORAGE_KEY = 'campusfeed_preview_state_v1';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'info' | 'success' | 'warning' | 'error';
}

export interface CreateEventInput {
  college_id: string;
  organisation_id: string;
  title: string;
  summary: string;
  description: string;
  category_id: string;
  event_type: CampusEvent['event_type'];
  date: string;
  start_time: string;
  end_time: string;
  venue: string;
  mode: CampusEvent['mode'];
  eligibility: string;
  registration_deadline: string;
  capacity: number;
  registration_mode: CampusEvent['registration_mode'];
  registration_url?: string;
  poster_url: string;
  prize_pool?: string;
  tags: string[];
  submitImmediately?: boolean;
}

interface StoredState {
  colleges: College[];
  profiles: Profile[];
  organisations: Organisation[];
  categories: EventCategory[];
  events: CampusEvent[];
  registrations: EventRegistration[];
  bookmarks: Bookmark[];
  notifications: Notification[];
  reviews: EventReview[];
  announcements: Announcement[];
  activeProfileId: string;
  selectedCollegeId: string;
}

interface CampusFeedContextValue {
  isHydrated: boolean;
  colleges: College[];
  profiles: Profile[];
  organisations: Organisation[];
  categories: EventCategory[];
  events: CampusEvent[];
  publishedEvents: CampusEvent[];
  registrations: EventRegistration[];
  bookmarks: Bookmark[];
  notifications: Notification[];
  reviews: EventReview[];
  announcements: Announcement[];
  activeProfile: Profile;
  activeRole: UserRole;
  selectedCollegeId: string;
  toasts: ToastMessage[];
  setSelectedCollegeId: (collegeId: string) => void;
  switchPreviewProfile: (role: UserRole, customProfile?: Partial<Profile>) => void;
  registerPreviewStudentAccount: (input: {
    full_name: string;
    email: string;
    college_id: string;
    department: string;
    year_of_study: string;
    role: 'student' | 'organiser';
    organisation_name?: string;
  }) => { ok: boolean; error?: string };
  updateActiveProfile: (updates: Partial<Profile>) => void;
  toggleBookmark: (eventId: string) => void;
  isBookmarked: (eventId: string) => boolean;
  registerForEvent: (
    eventId: string,
    details?: { team_name?: string; notes?: string }
  ) => { ok: boolean; error?: string };
  cancelStudentRegistration: (registrationId: string) => void;
  isRegisteredForEvent: (eventId: string) => boolean;
  createOrganiserEvent: (input: CreateEventInput) => { ok: boolean; eventId?: string; error?: string };
  updateOrganiserEvent: (
    eventId: string,
    updates: Partial<CreateEventInput>
  ) => { ok: boolean; requiresReapproval?: boolean; error?: string };
  submitDraftForReview: (eventId: string) => { ok: boolean; error?: string };
  cancelOrganiserEvent: (eventId: string, reason?: string) => void;
  updateOrganisationProfile: (orgId: string, updates: Partial<Organisation>) => void;
  approveEventByAdmin: (eventId: string) => { ok: boolean; error?: string };
  rejectEventByAdmin: (eventId: string, reason: string) => { ok: boolean; error?: string };
  removeEventByAdmin: (eventId: string, reason: string) => void;
  verifyOrganisationByAdmin: (orgId: string) => void;
  rejectOrganisationByAdmin: (orgId: string, reason: string) => void;
  toggleStudentAccountStatus: (profileId: string) => void;
  createCategoryByAdmin: (input: { name: string; description: string; accent_hex: string }) => void;
  toggleCategoryActive: (categoryId: string) => void;
  publishAnnouncementByAdmin: (input: {
    college_id: string;
    title: string;
    body: string;
    priority: 'standard' | 'important';
  }) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: (role: UserRole) => void;
  dismissToast: (toastId: string) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  resetDemoData: () => void;
}

const CampusFeedContext = createContext<CampusFeedContextValue | null>(null);

function getDefaultState(): StoredState {
  return {
    colleges: INITIAL_COLLEGES,
    profiles: INITIAL_PROFILES,
    organisations: INITIAL_ORGANISATIONS,
    categories: INITIAL_CATEGORIES,
    events: INITIAL_EVENTS,
    registrations: INITIAL_REGISTRATIONS,
    bookmarks: INITIAL_BOOKMARKS,
    notifications: INITIAL_NOTIFICATIONS,
    reviews: INITIAL_REVIEWS,
    announcements: INITIAL_ANNOUNCEMENTS,
    activeProfileId: 'stu-aarav',
    selectedCollegeId: 'all',
  };
}

export function CampusFeedProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredState>(getDefaultState);
  const [isHydrated, setIsHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StoredState>;
        if (parsed.events && parsed.profiles && parsed.organisations) {
          setState((prev) => ({
            ...prev,
            ...parsed,
          }));
        }
      }
    } catch {
      // Fall back silently to default seed state if localStorage is unavailable
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in ephemeral preview environments
    }
  }, [state, isHydrated]);

  const pushToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((toastId: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== toastId));
  }, []);

  const activeProfile = useMemo(() => {
    return (
      state.profiles.find((p) => p.id === state.activeProfileId) ??
      state.profiles[0] ??
      INITIAL_PROFILES[0]
    );
  }, [state.profiles, state.activeProfileId]);

  const publishedEvents = useMemo(() => {
    return state.events.filter(
      (evt) => evt.approval_status === 'published' || evt.approval_status === 'approved'
    );
  }, [state.events]);

  const setSelectedCollegeId = useCallback((collegeId: string) => {
    setState((prev) => ({ ...prev, selectedCollegeId: collegeId }));
  }, []);

  const switchPreviewProfile = useCallback(
    (role: UserRole) => {
      setState((prev) => {
        const target = prev.profiles.find((p) => p.role === role);
        if (!target) return prev;
        return { ...prev, activeProfileId: target.id };
      });
      pushToast({
        title: `Switched to ${role.charAt(0).toUpperCase() + role.slice(1)} Preview`,
        description: 'Local preview workspace role updated. Not a live auth session.',
        variant: 'info',
      });
    },
    [pushToast]
  );

  const registerPreviewStudentAccount: CampusFeedContextValue['registerPreviewStudentAccount'] =
    useCallback(
      (input) => {
        if (!input.full_name.trim() || !input.email.includes('@')) {
          return { ok: false, error: 'Please enter a valid full name and institutional email.' };
        }
        const initials = input.full_name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase() ?? '')
          .join('');
        const newId = `${input.role === 'organiser' ? 'org' : 'stu'}-${Date.now()}`;
        const newProfile: Profile = {
          id: newId,
          college_id: input.college_id,
          full_name: input.full_name.trim(),
          email: input.email.trim().toLowerCase(),
          role: input.role,
          department: input.department.trim() || 'Computer Science & Engineering',
          year_of_study: input.year_of_study,
          interests: ['Hackathons & Coding', 'Technical Workshops'],
          bio:
            input.role === 'organiser'
              ? `Club coordinator for ${input.organisation_name || 'Campus Collective'}.`
              : 'Exploring campus hackathons, workshops, and opportunities.',
          avatar_initials: initials || 'CF',
          is_active: true,
          joined_at: new Date().toISOString().slice(0, 10),
        };

        setState((prev) => {
          const nextOrgs = [...prev.organisations];
          if (input.role === 'organiser' && input.organisation_name?.trim()) {
            nextOrgs.unshift({
              id: `org-${Date.now()}`,
              college_id: input.college_id,
              name: input.organisation_name.trim(),
              slug: input.organisation_name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              type: 'Technical Club',
              description: 'Pending organiser verification via CampusFeed preview onboarding.',
              verification_status: 'pending',
              contact_email: input.email.trim().toLowerCase(),
              faculty_advisor: 'Pending Faculty Sign-off',
              member_count: 1,
              founded_year: new Date().getFullYear(),
            });
          }
          return {
            ...prev,
            profiles: [...prev.profiles, newProfile],
            organisations: nextOrgs,
            activeProfileId: newId,
          };
        });

        pushToast({
          title: 'Preview workspace profile created',
          description:
            input.role === 'organiser'
              ? 'Club verification is marked Pending until reviewed by an Admin.'
              : 'Student preview workspace is ready.',
          variant: 'success',
        });

        return { ok: true };
      },
      [pushToast]
    );

  const updateActiveProfile = useCallback(
    (updates: Partial<Profile>) => {
      setState((prev) => ({
        ...prev,
        profiles: prev.profiles.map((p) =>
          p.id === prev.activeProfileId ? { ...p, ...updates, role: p.role } : p
        ),
      }));
      pushToast({
        title: 'Profile updated (Preview)',
        description: 'Changes saved locally to your browser preview.',
        variant: 'success',
      });
    },
    [pushToast]
  );

  const isBookmarked = useCallback(
    (eventId: string) => {
      return state.bookmarks.some(
        (b) => b.event_id === eventId && b.student_id === activeProfile.id
      );
    },
    [state.bookmarks, activeProfile.id]
  );

  const toggleBookmark = useCallback(
    (eventId: string) => {
      const exists = state.bookmarks.some(
        (b) => b.event_id === eventId && b.student_id === activeProfile.id
      );
      setState((prev) => ({
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter(
              (b) => !(b.event_id === eventId && b.student_id === activeProfile.id)
            )
          : [
              ...prev.bookmarks,
              {
                id: `bm-${Date.now()}`,
                event_id: eventId,
                student_id: activeProfile.id,
                created_at: new Date().toISOString(),
              },
            ],
      }));
      pushToast({
        title: exists ? 'Removed from bookmarks' : 'Saved to bookmarks',
        variant: 'info',
      });
    },
    [state.bookmarks, activeProfile.id, pushToast]
  );

  const isRegisteredForEvent = useCallback(
    (eventId: string) => {
      return state.registrations.some(
        (r) =>
          r.event_id === eventId &&
          r.student_id === activeProfile.id &&
          r.status === 'confirmed'
      );
    },
    [state.registrations, activeProfile.id]
  );

  const registerForEvent: CampusFeedContextValue['registerForEvent'] = useCallback(
    (eventId, details) => {
      const target = state.events.find((e) => e.id === eventId);
      if (!target) return { ok: false, error: 'Event not found.' };
      if (target.approval_status !== 'published' && target.approval_status !== 'approved') {
        return { ok: false, error: 'Unapproved events cannot accept registrations.' };
      }
      if (target.schedule_status === 'cancelled' || target.schedule_status === 'completed') {
        return { ok: false, error: 'Registration is closed for this event.' };
      }
      if (target.registered_count >= target.capacity) {
        return { ok: false, error: 'This event has reached maximum capacity.' };
      }
      const already = state.registrations.some(
        (r) =>
          r.event_id === eventId &&
          r.student_id === activeProfile.id &&
          r.status === 'confirmed'
      );
      if (already) {
        return { ok: false, error: 'You are already registered for this event in preview state.' };
      }

      const registration: EventRegistration = {
        id: `reg-${Date.now()}`,
        event_id: eventId,
        student_id: activeProfile.id,
        student_name: activeProfile.full_name,
        student_email: activeProfile.email,
        college_id: activeProfile.college_id,
        status: 'confirmed',
        registered_at: new Date().toISOString(),
        team_name: details?.team_name?.trim() || undefined,
        notes: details?.notes?.trim() || undefined,
      };

      setState((prev) => ({
        ...prev,
        registrations: [registration, ...prev.registrations],
        events: prev.events.map((evt) =>
          evt.id === eventId ? { ...evt, registered_count: evt.registered_count + 1 } : evt
        ),
        notifications: [
          {
            id: `notif-${Date.now()}`,
            recipient_role: 'organiser',
            college_id: target.college_id,
            title: `New preview registration: ${target.title}`,
            message: `${activeProfile.full_name} registered in local preview mode.`,
            type: 'registration',
            related_event_id: eventId,
            is_read: false,
            created_at: new Date().toISOString(),
          },
          ...prev.notifications,
        ],
      }));

      pushToast({
        title: 'Preview registration recorded',
        description: `Stored locally for ${target.title}. Connect Supabase for live seat booking.`,
        variant: 'success',
      });

      return { ok: true };
    },
    [state.events, state.registrations, activeProfile, pushToast]
  );

  const cancelStudentRegistration = useCallback(
    (registrationId: string) => {
      const reg = state.registrations.find((r) => r.id === registrationId);
      if (!reg || reg.status === 'cancelled') return;
      setState((prev) => ({
        ...prev,
        registrations: prev.registrations.map((r) =>
          r.id === registrationId ? { ...r, status: 'cancelled' } : r
        ),
        events: prev.events.map((evt) =>
          evt.id === reg.event_id
            ? { ...evt, registered_count: Math.max(0, evt.registered_count - 1) }
            : evt
        ),
      }));
      pushToast({
        title: 'Preview registration cancelled',
        variant: 'info',
      });
    },
    [state.registrations, pushToast]
  );

  const createOrganiserEvent: CampusFeedContextValue['createOrganiserEvent'] = useCallback(
    (input) => {
      if (!input.title.trim() || !input.venue.trim() || !input.date) {
        return { ok: false, error: 'Title, date, and venue are required.' };
      }
      const org = state.organisations.find((o) => o.id === input.organisation_id);
      const id = `evt-${Date.now()}`;
      const status = input.submitImmediately ? 'pending' : 'draft';
      const now = new Date().toISOString();

      const newEvent: CampusEvent = {
        id,
        college_id: input.college_id,
        organisation_id: input.organisation_id,
        organisation_name: org?.name ?? 'Campus Organisation',
        created_by: activeProfile.id,
        title: input.title.trim(),
        slug: input.title
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-'),
        summary: input.summary.trim(),
        description: input.description.trim(),
        category_id: input.category_id,
        event_type: input.event_type,
        date: input.date,
        start_time: input.start_time,
        end_time: input.end_time,
        venue: input.venue.trim(),
        mode: input.mode,
        eligibility: input.eligibility.trim(),
        registration_deadline: input.registration_deadline,
        capacity: Math.max(1, input.capacity),
        registered_count: 0,
        registration_mode: input.registration_mode,
        registration_url: input.registration_url?.trim() || undefined,
        poster_url: input.poster_url,
        approval_status: status,
        schedule_status: 'upcoming',
        is_featured: false,
        prize_pool: input.prize_pool?.trim() || undefined,
        tags: input.tags,
        created_at: now,
        updated_at: now,
      };

      setState((prev) => ({
        ...prev,
        events: [newEvent, ...prev.events],
        notifications: input.submitImmediately
          ? [
              {
                id: `notif-${Date.now()}`,
                recipient_role: 'admin',
                college_id: input.college_id,
                title: 'New Event Pending Approval',
                message: `${newEvent.organisation_name} submitted "${newEvent.title}" for review.`,
                type: 'approval',
                related_event_id: id,
                is_read: false,
                created_at: now,
              },
              ...prev.notifications,
            ]
          : prev.notifications,
      }));

      pushToast({
        title: input.submitImmediately
          ? 'Submitted for Admin Review (Preview)'
          : 'Saved as Draft (Preview)',
        description: input.submitImmediately
          ? 'Event will remain hidden from students until an Admin approves it.'
          : 'You can edit and submit this draft anytime.',
        variant: 'success',
      });

      return { ok: true, eventId: id };
    },
    [state.organisations, activeProfile.id, pushToast]
  );

  const updateOrganiserEvent: CampusFeedContextValue['updateOrganiserEvent'] = useCallback(
    (eventId, updates) => {
      const existing = state.events.find((e) => e.id === eventId);
      if (!existing) return { ok: false, error: 'Event not found.' };

      const wasPublished =
        existing.approval_status === 'published' || existing.approval_status === 'approved';
      const substantiveChange = Boolean(
        (updates.title && updates.title !== existing.title) ||
          (updates.date && updates.date !== existing.date) ||
          (updates.venue && updates.venue !== existing.venue) ||
          (updates.description && updates.description !== existing.description)
      );

      // Security & moderation policy: substantive edits to published events require re-approval
      const nextApprovalStatus =
        wasPublished && substantiveChange ? 'pending' : existing.approval_status;

      setState((prev) => ({
        ...prev,
        events: prev.events.map((evt) =>
          evt.id === eventId
            ? {
                ...evt,
                ...updates,
                approval_status: nextApprovalStatus,
                updated_after_approval: wasPublished && substantiveChange,
                updated_at: new Date().toISOString(),
              }
            : evt
        ),
        notifications:
          wasPublished && substantiveChange
            ? [
                {
                  id: `notif-${Date.now()}`,
                  recipient_role: 'admin',
                  college_id: existing.college_id,
                  title: 'Edited Published Event Requires Re-Review',
                  message: `"${updates.title ?? existing.title}" was modified after approval and queued for review.`,
                  type: 'event_update',
                  related_event_id: eventId,
                  is_read: false,
                  created_at: new Date().toISOString(),
                },
                ...prev.notifications,
              ]
            : prev.notifications,
      }));

      pushToast({
        title:
          wasPublished && substantiveChange
            ? 'Updated & Queued for Re-Approval'
            : 'Event changes saved',
        description:
          wasPublished && substantiveChange
            ? 'Per moderation policy, edits to published events require Admin re-approval.'
            : undefined,
        variant: wasPublished && substantiveChange ? 'warning' : 'success',
      });

      return { ok: true, requiresReapproval: wasPublished && substantiveChange };
    },
    [state.events, pushToast]
  );

  const submitDraftForReview = useCallback(
    (eventId: string) => {
      const evt = state.events.find((e) => e.id === eventId);
      if (!evt) return { ok: false, error: 'Event not found.' };
      setState((prev) => ({
        ...prev,
        events: prev.events.map((e) =>
          e.id === eventId
            ? {
                ...e,
                approval_status: 'pending',
                rejection_reason: undefined,
                updated_at: new Date().toISOString(),
              }
            : e
        ),
        notifications: [
          {
            id: `notif-${Date.now()}`,
            recipient_role: 'admin',
            college_id: evt.college_id,
            title: 'Event Submitted for Review',
            message: `"${evt.title}" is ready for Admin moderation.`,
            type: 'approval',
            related_event_id: eventId,
            is_read: false,
            created_at: new Date().toISOString(),
          },
          ...prev.notifications,
        ],
      }));
      pushToast({
        title: 'Submitted for Admin review',
        description: 'Organisers cannot self-approve; awaiting Admin sign-off.',
        variant: 'info',
      });
      return { ok: true };
    },
    [state.events, pushToast]
  );

  const cancelOrganiserEvent = useCallback(
    (eventId: string, reason?: string) => {
      const target = state.events.find((e) => e.id === eventId);
      if (!target) return;
      setState((prev) => ({
        ...prev,
        events: prev.events.map((e) =>
          e.id === eventId
            ? { ...e, schedule_status: 'cancelled', updated_at: new Date().toISOString() }
            : e
        ),
        notifications: [
          {
            id: `notif-${Date.now()}`,
            recipient_role: 'student',
            college_id: target.college_id,
            title: `Event Cancelled: ${target.title}`,
            message:
              reason?.trim() ||
              `${target.organisation_name} has cancelled this event. Registered participants have been notified.`,
            type: 'event_update',
            related_event_id: eventId,
            is_read: false,
            created_at: new Date().toISOString(),
          },
          ...prev.notifications,
        ],
      }));
      pushToast({
        title: 'Event marked as Cancelled',
        description: 'Registered students notified in local preview feed.',
        variant: 'warning',
      });
    },
    [state.events, pushToast]
  );

  const updateOrganisationProfile = useCallback(
    (orgId: string, updates: Partial<Organisation>) => {
      setState((prev) => ({
        ...prev,
        organisations: prev.organisations.map((org) =>
          org.id === orgId
            ? { ...org, ...updates, verification_status: org.verification_status }
            : org
        ),
      }));
      pushToast({
        title: 'Organisation profile updated',
        variant: 'success',
      });
    },
    [pushToast]
  );

  const approveEventByAdmin = useCallback(
    (eventId: string) => {
      if (activeProfile.role !== 'admin') {
        return { ok: false, error: 'Only authorised Admin accounts can approve events.' };
      }
      const target = state.events.find((e) => e.id === eventId);
      if (!target) return { ok: false, error: 'Event not found.' };
      if (target.created_by === activeProfile.id) {
        return { ok: false, error: 'Organisers cannot approve their own submissions.' };
      }
      const now = new Date().toISOString();

      setState((prev) => ({
        ...prev,
        events: prev.events.map((e) =>
          e.id === eventId
            ? {
                ...e,
                approval_status: 'published',
                rejection_reason: undefined,
                updated_after_approval: false,
                updated_at: now,
              }
            : e
        ),
        reviews: [
          {
            id: `rev-${Date.now()}`,
            event_id: eventId,
            reviewer_id: activeProfile.id,
            reviewer_name: activeProfile.full_name,
            decision: 'approved',
            reviewed_at: now,
          },
          ...prev.reviews,
        ],
        notifications: [
          {
            id: `notif-${Date.now()}-org`,
            recipient_role: 'organiser',
            college_id: target.college_id,
            title: `Approved & Published: ${target.title}`,
            message: 'Your event passed Admin moderation and is now live on the student feed.',
            type: 'approval',
            related_event_id: eventId,
            is_read: false,
            created_at: now,
          },
          {
            id: `notif-${Date.now()}-stu`,
            recipient_role: 'student',
            college_id: target.college_id,
            title: `New on CampusFeed: ${target.title}`,
            message: `${target.organisation_name} published a new ${target.event_type} for ${target.date}.`,
            type: 'announcement',
            related_event_id: eventId,
            is_read: false,
            created_at: now,
          },
          ...prev.notifications,
        ],
      }));

      pushToast({
        title: 'Event approved & published (Preview)',
        description: `"${target.title}" is now visible in the Student Portal.`,
        variant: 'success',
      });
      return { ok: true };
    },
    [activeProfile, state.events, pushToast]
  );

  const rejectEventByAdmin = useCallback(
    (eventId: string, reason: string) => {
      if (activeProfile.role !== 'admin') {
        return { ok: false, error: 'Only Admin accounts can reject submissions.' };
      }
      if (!reason.trim()) {
        return { ok: false, error: 'A rejection reason is required for organiser transparency.' };
      }
      const target = state.events.find((e) => e.id === eventId);
      if (!target) return { ok: false, error: 'Event not found.' };
      const now = new Date().toISOString();

      setState((prev) => ({
        ...prev,
        events: prev.events.map((e) =>
          e.id === eventId
            ? {
                ...e,
                approval_status: 'rejected',
                rejection_reason: reason.trim(),
                updated_at: now,
              }
            : e
        ),
        reviews: [
          {
            id: `rev-${Date.now()}`,
            event_id: eventId,
            reviewer_id: activeProfile.id,
            reviewer_name: activeProfile.full_name,
            decision: 'rejected',
            reason: reason.trim(),
            reviewed_at: now,
          },
          ...prev.reviews,
        ],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            recipient_role: 'organiser',
            college_id: target.college_id,
            title: `Submission Rejected: ${target.title}`,
            message: `Reason: ${reason.trim()}`,
            type: 'rejection',
            related_event_id: eventId,
            is_read: false,
            created_at: now,
          },
          ...prev.notifications,
        ],
      }));

      pushToast({
        title: 'Submission rejected with feedback',
        description: 'The organiser can view your feedback and resubmit.',
        variant: 'warning',
      });
      return { ok: true };
    },
    [activeProfile, state.events, pushToast]
  );

  const removeEventByAdmin = useCallback(
    (eventId: string, reason: string) => {
      if (activeProfile.role !== 'admin') return;
      const target = state.events.find((e) => e.id === eventId);
      if (!target) return;
      setState((prev) => ({
        ...prev,
        events: prev.events.filter((e) => e.id !== eventId),
        notifications: [
          {
            id: `notif-${Date.now()}`,
            recipient_role: 'organiser',
            college_id: target.college_id,
            title: `Event Removed by Moderation: ${target.title}`,
            message: reason || 'Removed as duplicate or policy violation.',
            type: 'rejection',
            is_read: false,
            created_at: new Date().toISOString(),
          },
          ...prev.notifications,
        ],
      }));
      pushToast({
        title: 'Event removed from platform',
        variant: 'warning',
      });
    },
    [activeProfile.role, state.events, pushToast]
  );

  const verifyOrganisationByAdmin = useCallback(
    (orgId: string) => {
      if (activeProfile.role !== 'admin') return;
      setState((prev) => ({
        ...prev,
        organisations: prev.organisations.map((org) =>
          org.id === orgId
            ? { ...org, verification_status: 'verified', rejection_reason: undefined }
            : org
        ),
      }));
      pushToast({
        title: 'Organisation verified',
        variant: 'success',
      });
    },
    [activeProfile.role, pushToast]
  );

  const rejectOrganisationByAdmin = useCallback(
    (orgId: string, reason: string) => {
      if (activeProfile.role !== 'admin') return;
      setState((prev) => ({
        ...prev,
        organisations: prev.organisations.map((org) =>
          org.id === orgId
            ? { ...org, verification_status: 'rejected', rejection_reason: reason.trim() }
            : org
        ),
      }));
      pushToast({
        title: 'Organisation verification declined',
        variant: 'warning',
      });
    },
    [activeProfile.role, pushToast]
  );

  const toggleStudentAccountStatus = useCallback(
    (profileId: string) => {
      if (activeProfile.role !== 'admin') return;
      setState((prev) => ({
        ...prev,
        profiles: prev.profiles.map((p) =>
          p.id === profileId ? { ...p, is_active: !p.is_active } : p
        ),
      }));
      pushToast({
        title: 'Account status updated',
        variant: 'info',
      });
    },
    [activeProfile.role, pushToast]
  );

  const createCategoryByAdmin = useCallback(
    (input: { name: string; description: string; accent_hex: string }) => {
      if (activeProfile.role !== 'admin' || !input.name.trim()) return;
      const newCat: EventCategory = {
        id: `cat-${Date.now()}`,
        name: input.name.trim(),
        slug: input.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        description: input.description.trim() || 'Campus activity category.',
        accent_hex: input.accent_hex,
        is_active: true,
      };
      setState((prev) => ({
        ...prev,
        categories: [...prev.categories, newCat],
      }));
      pushToast({
        title: `Category "${newCat.name}" added`,
        variant: 'success',
      });
    },
    [activeProfile.role, pushToast]
  );

  const toggleCategoryActive = useCallback(
    (categoryId: string) => {
      if (activeProfile.role !== 'admin') return;
      setState((prev) => ({
        ...prev,
        categories: prev.categories.map((c) =>
          c.id === categoryId ? { ...c, is_active: !c.is_active } : c
        ),
      }));
    },
    [activeProfile.role]
  );

  const publishAnnouncementByAdmin = useCallback(
    (input: {
      college_id: string;
      title: string;
      body: string;
      priority: 'standard' | 'important';
    }) => {
      if (activeProfile.role !== 'admin' || !input.title.trim()) return;
      const now = new Date().toISOString();
      const announcement: Announcement = {
        id: `ann-${Date.now()}`,
        college_id: input.college_id,
        title: input.title.trim(),
        body: input.body.trim(),
        priority: input.priority,
        author_name: activeProfile.full_name,
        published_at: now.slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        announcements: [announcement, ...prev.announcements],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            recipient_role: 'all',
            college_id: input.college_id,
            title: `Official Notice: ${announcement.title}`,
            message: announcement.body,
            type: 'announcement',
            is_read: false,
            created_at: now,
          },
          ...prev.notifications,
        ],
      }));
      pushToast({
        title: 'Official announcement published',
        variant: 'success',
      });
    },
    [activeProfile.role, activeProfile.full_name, pushToast]
  );

  const markNotificationRead = useCallback((notificationId: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notificationId ? { ...n, is_read: true } : n
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback((role: UserRole) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.recipient_role === role || n.recipient_role === 'all' ? { ...n, is_read: true } : n
      ),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = getDefaultState();
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    pushToast({
      title: 'Preview data restored to defaults',
      variant: 'info',
    });
  }, [pushToast]);

  return (
    <CampusFeedContext.Provider
      value={{
        isHydrated,
        colleges: state.colleges,
        profiles: state.profiles,
        organisations: state.organisations,
        categories: state.categories,
        events: state.events,
        publishedEvents,
        registrations: state.registrations,
        bookmarks: state.bookmarks,
        notifications: state.notifications,
        reviews: state.reviews,
        announcements: state.announcements,
        activeProfile,
        activeRole: activeProfile.role,
        selectedCollegeId: state.selectedCollegeId,
        toasts,
        setSelectedCollegeId,
        switchPreviewProfile,
        registerPreviewStudentAccount,
        updateActiveProfile,
        toggleBookmark,
        isBookmarked,
        registerForEvent,
        cancelStudentRegistration,
        isRegisteredForEvent,
        createOrganiserEvent,
        updateOrganiserEvent,
        submitDraftForReview,
        cancelOrganiserEvent,
        updateOrganisationProfile,
        approveEventByAdmin,
        rejectEventByAdmin,
        removeEventByAdmin,
        verifyOrganisationByAdmin,
        rejectOrganisationByAdmin,
        toggleStudentAccountStatus,
        createCategoryByAdmin,
        toggleCategoryActive,
        publishAnnouncementByAdmin,
        markNotificationRead,
        markAllNotificationsRead,
        dismissToast,
        pushToast,
        resetDemoData,
      }}
    >
      {children}
    </CampusFeedContext.Provider>
  );
}

export function useCampusFeed() {
  const ctx = useContext(CampusFeedContext);
  if (!ctx) {
    throw new Error('useCampusFeed must be used inside CampusFeedProvider');
  }
  return ctx;
}
