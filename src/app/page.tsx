'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { EventCard } from '@/components/ui/EventCard';
import { EventPoster } from '@/components/ui/EventPoster';
import { ToastViewport } from '@/components/ui/ToastViewport';
import { AnimatedCounter, ScrollReveal } from '@/components/motion/MotionPrimitives';
import { useCampusFeed } from '@/context/CampusFeedContext';
import { formatEventDate, formatEventTypeLabel } from '@/lib/formatters';

export default function LandingPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const { publishedEvents, categories, organisations, colleges, switchPreviewProfile } =
    useCampusFeed();

  const featuredEvents = useMemo(() => {
    const featured = publishedEvents.filter((e) => e.is_featured);
    return (featured.length >= 3 ? featured : publishedEvents).slice(0, 3);
  }, [publishedEvents]);

  const upcomingOpportunities = useMemo(() => {
    return publishedEvents
      .filter((e) => e.event_type === 'internship' || e.event_type === 'scholarship')
      .slice(0, 3);
  }, [publishedEvents]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    router.push(trimmed ? `/student/explore?q=${encodeURIComponent(trimmed)}` : '/student/explore');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-950">
      <PublicHeader />

      <main>
        {/* Hero Section */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-6 py-12 lg:grid-cols-12 lg:py-16">
            <div className="flex flex-col justify-center lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs font-semibold tracking-wide text-violet-700"
              >
                Launching at Poornima College of Engineering, Jaipur · Multi-College Ready
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 max-w-2xl font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl [text-wrap:balance]"
              >
                Every campus event, hackathon, and opportunity in one feed.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
              >
                Leave scattered WhatsApp forwards and missed notice boards behind. CampusFeed
                connects students, verified clubs, and campus administrators in a single curated
                discovery ecosystem.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSearchSubmit}
                className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search hackathons, robotics labs, scholarships..."
                    aria-label="Search campus events and opportunities"
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
                >
                  <span>Explore Events</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.form>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                <Link
                  href="/student"
                  onClick={() => switchPreviewProfile('student')}
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800"
                >
                  <span>Enter Student Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-slate-300" aria-hidden="true">
                  /
                </span>
                <Link
                  href="/organiser"
                  onClick={() => switchPreviewProfile('organiser')}
                  className="inline-flex items-center gap-1.5 font-semibold text-orange-700 hover:text-orange-800"
                >
                  <span>Submit Event as Organiser</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-slate-300" aria-hidden="true">
                  /
                </span>
                <Link
                  href="/admin"
                  onClick={() => switchPreviewProfile('admin')}
                  className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-slate-950"
                >
                  <span>Admin Moderation</span>
                </Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 lg:col-span-5"
            >
              <EventPoster
                src="/images/hero_campus_hackathon_1794931619886.jpg"
                alt="Students collaborating at an engineering campus hackathon"
                title="CampusFeed Jaipur"
                className="h-72 w-full lg:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-6 text-white">
                <p className="text-xs font-medium text-orange-300">
                  Poornima College of Engineering · Sitapura, Jaipur
                </p>
                <p className="mt-1 font-display text-lg font-bold">
                  Verified Clubs, Moderated Listings, Zero Noise
                </p>
              </div>
            </motion.div>
          </div>

          {/* Full-width 4-column summary bar below hero split */}
          <div className="border-t border-slate-200/80 bg-slate-50/70">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-slate-200/80 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="px-6 py-5">
                <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                  <AnimatedCounter value={publishedEvents.length} />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Approved Campus Listings
                </p>
              </div>
              <div className="px-6 py-5">
                <p className="font-mono text-2xl font-bold text-violet-700 tabular-nums">
                  <AnimatedCounter
                    value={organisations.filter((o) => o.verification_status === 'verified').length}
                  />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Verified Student Clubs
                </p>
              </div>
              <div className="px-6 py-5">
                <p className="font-mono text-2xl font-bold text-blue-700 tabular-nums">
                  <AnimatedCounter value={colleges.length} />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Partner Jaipur Campuses
                </p>
              </div>
              <div className="px-6 py-5">
                <p className="font-mono text-2xl font-bold text-orange-600 tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Admin-Moderated Feed
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Categories */}
        <section id="categories" className="mx-auto max-w-7xl px-6 py-14">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                  Explore by Category
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Filter campus activity across technical chapters, labs, design summits, and
                  careers.
                </p>
              </div>
              <Link
                href="/student/categories"
                className="text-sm font-semibold text-violet-700 hover:text-violet-800"
              >
                All Categories →
              </Link>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories
                .filter((c) => c.is_active)
                .map((cat) => {
                  const count = publishedEvents.filter((e) => e.category_id === cat.id).length;
                  return (
                    <Link
                      key={cat.id}
                      href={`/student/explore?category=${cat.id}`}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-violet-300 hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className="h-2.5 w-8 rounded-full"
                            style={{ backgroundColor: cat.accent_hex }}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                            {count} active
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-base font-bold text-slate-950 group-hover:text-violet-700">
                          {cat.name}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {cat.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
            </div>
          </ScrollReveal>
        </section>

        {/* Featured Campus Events */}
        <section className="border-y border-slate-200/80 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <ScrollReveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                    Featured Campus Events
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Approved upcoming hackathons, hands-on hardware labs, and pitch summits.
                  </p>
                </div>
                <Link
                  href="/student/explore"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  <span>Browse Full Feed</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Upcoming Opportunities */}
        <section className="mx-auto max-w-7xl px-6 py-14">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                  Upcoming Opportunities
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Curated fellowships, summer internships, and builder scholarships across Jaipur.
                </p>
              </div>
              <Link
                href="/student/opportunities"
                className="text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                View All Opportunities →
              </Link>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {upcomingOpportunities.map((opp) => (
                <Link
                  key={opp.id}
                  href={`/student/events/${opp.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="text-blue-700">{formatEventTypeLabel(opp.event_type)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        Deadline {formatEventDate(opp.registration_deadline)}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-950 group-hover:text-blue-700">
                      {opp.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{opp.summary}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="font-semibold text-orange-700">
                      {opp.prize_pool ?? opp.mode}
                    </span>
                    <span className="font-semibold text-slate-900 group-hover:text-blue-700">
                      View Opportunity →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* How CampusFeed Works */}
        <section id="how-it-works" className="border-y border-slate-200/80 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                How CampusFeed Works
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                Every listing passes through a clear three-stage moderation pipeline so students
                never encounter spam or unverified notices.
              </p>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                  <Sparkles className="h-6 w-6 text-orange-600" />
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                    01. Clubs Draft &amp; Submit
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Verified student chapters and clubs draft posters, schedules, eligibility, and
                    seat capacities inside the Organiser Portal, then submit for review.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                  <ShieldCheck className="h-6 w-6 text-violet-700" />
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                    02. Admins Verify &amp; Approve
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Faculty coordinators and campus admins review submissions, reject duplicates with
                    transparent reasons, and publish approved listings.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                  <CheckCircle2 className="h-6 w-6 text-blue-600" />
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                    03. Students Discover &amp; Join
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Students filter by campus, category, or date, bookmark deadlines, register in
                    one flow, and receive real-time event status updates.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Role Entry Points */}
        <section className="mx-auto max-w-7xl px-6 py-14">
          <ScrollReveal>
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7">
                <div>
                  <Compass className="h-6 w-6 text-blue-600" />
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
                    Student Portal
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Personalized campus feed, opportunity discovery, saved bookmarks, and
                    registration tracking.
                  </p>
                </div>
                <Link
                  href="/student"
                  onClick={() => switchPreviewProfile('student')}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Open Student Portal
                </Link>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7">
                <div>
                  <Users className="h-6 w-6 text-orange-600" />
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
                    Organiser Portal
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Draft events, preview posters, submit for moderation, and monitor participant
                    counts.
                  </p>
                </div>
                <Link
                  href="/organiser"
                  onClick={() => switchPreviewProfile('organiser')}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
                >
                  Open Organiser Portal
                </Link>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7">
                <div>
                  <Award className="h-6 w-6 text-violet-700" />
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
                    Admin Portal
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Review event submissions, verify student clubs, publish official notices, and
                    inspect analytics.
                  </p>
                </div>
                <Link
                  href="/admin"
                  onClick={() => switchPreviewProfile('admin')}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
                >
                  Open Admin Portal
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <PublicFooter />
      <ToastViewport />
    </div>
  );
}
