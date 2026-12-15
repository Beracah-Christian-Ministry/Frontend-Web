import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, StaggerGrid, StaggerItem } from '../components/common/Reveal';

const EVENT_FILTERS = [
  { id: 'all', label: 'All Events' },
  { id: 'conference', label: 'Conferences' },
  { id: 'revival', label: 'Revival Meetings' },
  { id: 'special', label: 'Special Services' },
  { id: 'leadership', label: 'Pastors & Leaders' },
];

const EVENTS = [
  {
    id: 'night-of-intercession',
    category: 'revival',
    month: 'DEC',
    day: '11',
    time: 'Fri · 7:00 PM',
    badge: 'Revival Meeting',
    title: 'Night of Intercession & Renewal',
    description:
      'Extended worship, corporate prayer for families, and healing ministry at Beracah Prayer House.',
  },
  {
    id: 'pastors-fellowship',
    category: 'leadership',
    month: 'DEC',
    day: '19',
    time: 'Sat · 10:00 AM',
    badge: 'Pastors & Leaders',
    title: 'Pastors & Leaders Fellowship',
    description:
      'Regional shepherds uniting for biblical teaching, encouragement, and 2027 mission planning.',
  },
  {
    id: 'christmas-worship',
    category: 'special',
    month: 'DEC',
    day: '25',
    time: 'Fri · 8:30 AM',
    badge: 'Special Service',
    title: 'Christmas Worship & Carols',
    description:
      'Celebration service with choir praise, Scripture readings, and children’s nativity presentation.',
  },
  {
    id: 'isaiah-conference',
    category: 'conference',
    month: 'JAN',
    day: '15',
    time: 'Jan 15–17 · 9:00 AM',
    badge: 'Conference',
    title: 'Isaiah 40:31 Renewal Conference',
    description:
      'Three-day annual conference with guest speakers, worship sessions, and youth equipping tracks.',
  },
];

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleEvents = EVENTS.filter(
    (event) => activeFilter === 'all' || event.category === activeFilter
  );

  return (
    <>
      {/* 1. Featured Conference / Highlight Banner */}
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <Reveal className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              Featured Conference · Jan 2027
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Events &amp; Gatherings
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Stay connected with upcoming worship services, annual conferences, revival meetings, special services, and regional Pastors &amp; Leaders gatherings.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                Register for Conference
              </Link>
              <Link
                to="/prayer-house"
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-surface-card text-primary border border-outline font-label text-label-lg hover:bg-surface-low transition-colors"
              >
                View Service Schedule
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-outline">
              <img
                src="/images/thanksgiving-youth.jpg"
                alt="Pastors and leaders conference at Beracah Christian Ministry"
                className="w-full aspect-video object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Filterable Events Calendar */}
      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-xl">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter events by category"
          >
            {EVENT_FILTERS.map((option) => {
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
                      : 'px-4 py-2 rounded bg-surface-card text-on-surface-muted border border-outline hover:border-primary font-label text-label-md transition-colors'
                  }
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {visibleEvents.map((event) => (
            <StaggerItem key={event.id} className="h-full">
              <article className="h-full bg-surface-card border border-outline rounded-md p-gutter-lg flex items-start gap-gutter-md transition-shadow hover:shadow-md">
              <div className="w-16 py-gutter-sm rounded bg-primary-tint text-primary flex flex-col items-center justify-center shrink-0">
                <span className="font-label text-label-sm">{event.month}</span>
                <span className="font-headline text-headline-md leading-none tabular-nums">
                  {event.day}
                </span>
              </div>
              <div className="flex-1 flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-md text-secondary">{event.time}</span>
                  <span className="px-2.5 py-0.5 rounded bg-surface-low text-primary font-label text-label-sm">
                    {event.badge}
                  </span>
                </div>
                <h2 className="font-headline text-title-lg text-on-surface">{event.title}</h2>
                <p className="font-body text-body-sm text-on-surface-muted">{event.description}</p>
              </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </>
  );
}
