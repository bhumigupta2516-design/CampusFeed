/**
 * Supabase Integration Scaffolding
 *
 * CampusFeed currently runs in Local Preview Mode using client-side state.
 * When connecting a live Supabase project:
 * 1. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment.
 * 2. Install @supabase/supabase-js and @supabase/ssr.
 * 3. Enforce all role permissions and college scoping via PostgreSQL Row Level Security (RLS).
 * 4. Never expose SUPABASE_SERVICE_ROLE_KEY in client components or NEXT_PUBLIC_* variables.
 */

export const SUPABASE_CONFIG = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
  isConfigured: Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ),
} as const;

export const PLANNED_RLS_TABLES = [
  'colleges',
  'profiles',
  'organisations',
  'organisation_members',
  'events',
  'event_categories',
  'event_registrations',
  'bookmarks',
  'notifications',
  'event_reviews',
] as const;
