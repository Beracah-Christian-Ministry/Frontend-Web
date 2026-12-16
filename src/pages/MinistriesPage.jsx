import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, StaggerGrid, StaggerItem } from '../components/common/Reveal';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Ministries (7)' },
  { id: 'congregational', label: 'Worship & Prayer' },
  { id: 'nextgen', label: 'Children & Youth' },
  { id: 'outreach', label: 'Outreach & Leadership' },
];

const CORE_MINISTRIES = [
  {
    id: 'worship',
    category: 'congregational',
    image: '/images/hero-sanctuary.jpg',
    alt: 'Worship team leading Sunday praise',
    schedule: 'Sundays · 9:00 AM',
    badge: 'Worship',
    title: 'Worship Ministry',
    description:
      'Vocalists, musicians, and audio stewards leading congregational praise at Sunday services and revival gatherings.',
    meta: 'Rehearsals · Thu 6:00 PM',
    ctaLabel: 'Join Team',
    ctaTo: '/contact',
  },
  {
    id: 'children',
    category: 'nextgen',
    image: '/images/thanksgiving-youth.jpg',
    alt: 'Children learning Bible stories in Sunday school',
    schedule: 'Sundays · 9:00 AM',
    badge: 'Ages 4–12',
    title: 'Children’s Ministry',
    description:
      'Nurturing young hearts in Scripture through interactive storytelling, music, memory verses, and creative activities.',
    meta: 'Kids Sanctuary Wing',
    ctaLabel: 'Serve as Teacher',
    ctaTo: '/contact',
  },
  {
    id: 'youth',
    category: 'nextgen',
    image: '/images/meal-outreach.jpg',
    alt: 'Youth fellowship and Bible study',
    schedule: 'Fridays · 6:30 PM',
    badge: 'Youth',
    title: 'Youth Ministry',
    description:
      'Discipling students and young adults through biblical mentorship, small groups, worship nights, and outreach.',
    meta: 'Fellowship Hall',
    ctaLabel: 'Connect',
    ctaTo: '/contact',
  },
];

const SPECIALIZED_MINISTRIES = [
  {
    id: 'prayer',
    category: 'congregational',
    icon: 'volunteer_activism',
    schedule: 'Wednesdays · 6:30 PM',
    badge: 'Intercession',
    title: 'Prayer Ministry',
    description:
      'Sustaining midweek corporate prayer, fasting chains, and personal intercession for families and our nation at Beracah Prayer House.',
    meta: 'Beracah Prayer House',
    ctaLabel: 'Submit Prayer Request',
    ctaTo: '/prayer-house',
  },
  {
    id: 'evangelism',
    category: 'outreach',
    icon: 'diversity_3',
    schedule: 'Saturdays · 9:30 AM',
    badge: 'Community',
    title: 'Evangelism & Outreach',
    description:
      'Sharing the Gospel through neighborhood visits, hospital ministry, meal drives, and practical care for vulnerable families.',
    meta: 'Local Communities',
    ctaLabel: 'Volunteer',
    ctaTo: '/missions',
  },
  {
    id: 'pastors',
    category: 'outreach',
    icon: 'menu_book',
    schedule: 'Monthly · 3rd Saturday',
    badge: 'Leadership',
    title: 'Pastors & Leaders Fellowship',
    description:
      'Equipping regional pastors and ministry stewards through biblical teaching, leadership training, and united prayer.',
    meta: 'Fellowship Hall',
    ctaLabel: 'Next Gathering',
    ctaTo: '/events',
  },
  {
    id: 'missions',
    category: 'outreach',
    icon: 'public',
    schedule: 'Year-Round · Field Teams',
    badge: 'Missions',
    title: 'Missions',
    description:
      'Supporting rural church planting, distributing local-language Bibles, and caring for children and families in underserved areas.',
    meta: 'Island-Wide & Beyond',
    ctaLabel: 'Support Missions',
    ctaTo: '/give',
  },
];

export default function MinistriesPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCore = CORE_MINISTRIES.filter(
    (m) => activeFilter === 'all' || m.category === activeFilter
  );
  const visibleSpecialized = SPECIALIZED_MINISTRIES.filter(
    (m) => activeFilter === 'all' || m.category === activeFilter
  );

  return (
    <>
      {/* Page Header & Filter Bar */}
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section">
          <Reveal className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              Serving Together · 7 Ministry Groups
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Our Ministries
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Every member of the body of Christ has a calling. Explore our seven ministry departments—from Sunday worship and 24/7 prayer to children, youth, regional pastors, and missions.
            </p>
          </Reveal>

          <div
            className="flex flex-wrap items-center gap-gutter-sm pt-gutter-lg"
            role="group"
            aria-label="Filter ministry groups"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isActive}
                  className={
                    isActive
                      ? 'px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md transition-colors'
                      : 'px-4 py-2 rounded bg-surface text-on-surface-muted border border-outline hover:border-primary font-label text-label-md transition-colors'
                  }
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Row 1: Photo-Led Core Ministries */}
      {visibleCore.length > 0 && (
        <section className="max-w-7xl mx-auto px-page-margin py-section">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleCore.map((ministry) => (
              <StaggerItem key={ministry.id} className="h-full">
                <article className="h-full bg-surface-card border border-outline rounded-md overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md">
                <div>
                  <img
                    src={ministry.image}
                    alt={ministry.alt}
                    className="w-full aspect-video object-cover"
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-md text-secondary">{ministry.schedule}</span>
                      <span className="px-2.5 py-0.5 rounded bg-primary-tint text-primary font-label text-label-sm">
                        {ministry.badge}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-on-surface">{ministry.title}</h2>
                    <p className="font-body text-body-md text-on-surface-muted">{ministry.description}</p>
                  </div>
                </div>
                <footer className="px-gutter-lg py-gutter-md border-t border-outline flex items-center justify-between">
                  <span className="font-body text-body-sm text-on-surface-muted">{ministry.meta}</span>
                  <Link to={ministry.ctaTo} className="font-label text-label-md text-primary hover:underline">
                    {ministry.ctaLabel}
                  </Link>
                </footer>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}

      {/* Row 2: Prayer, Evangelism, Leadership & Missions (2x2 Grid) */}
      {visibleSpecialized.length > 0 && (
        <section className="bg-surface-low border-y border-outline py-section">
          <StaggerGrid className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {visibleSpecialized.map((ministry) => (
              <StaggerItem key={ministry.id} className="h-full">
                <article className="h-full bg-surface-card border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-shadow hover:shadow-md">
                <div className="flex flex-col gap-gutter-sm">
                  <header className="flex items-start justify-between gap-gutter-md">
                    <div className="flex items-center gap-gutter-md">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded bg-primary-tint text-primary shrink-0">
                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                          {ministry.icon}
                        </span>
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-mono text-mono-md text-secondary">{ministry.schedule}</span>
                        <h2 className="font-headline text-headline-md text-on-surface">{ministry.title}</h2>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-surface-low text-primary font-label text-label-sm shrink-0">
                      {ministry.badge}
                    </span>
                  </header>
                  <p className="font-body text-body-md text-on-surface-muted">{ministry.description}</p>
                </div>
                <footer className="pt-gutter-md border-t border-outline flex items-center justify-between">
                  <span className="font-body text-body-sm text-on-surface-muted">{ministry.meta}</span>
                  <Link to={ministry.ctaTo} className="font-label text-label-lg text-primary hover:underline">
                    {ministry.ctaLabel}
                  </Link>
                </footer>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}
    </>
  );
}
