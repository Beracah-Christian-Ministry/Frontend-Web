import { useState } from 'react';
import PageHeader from '../components/common/PageHeader';
import { UPCOMING_EVENTS } from '../data/ministryData';

const CATEGORIES = ['All', 'Special Services', 'Revival Meetings', 'Conferences', 'Pastors & Leaders'];

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEvents =
    selectedCategory === 'All'
      ? UPCOMING_EVENTS
      : UPCOMING_EVENTS.filter((event) => event.category === selectedCategory);

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Gatherings, Conferences & Revival Meetings"
        description="Stay connected with upcoming worship services, revival nights, conferences, and pastors & leaders gatherings."
      />

      <section className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category
                  ? 'px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md'
                  : 'px-4 py-2 rounded bg-surface-card border border-outline text-on-surface-muted hover:text-primary font-label text-label-md'
              }
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {filteredEvents.map((event) => (
            <article
              key={event.id}
              className="bg-surface-card border border-outline rounded-md p-gutter-xl flex items-start gap-gutter-md"
            >
              <div className="w-16 py-gutter-sm rounded bg-primary-tint text-primary flex flex-col items-center justify-center shrink-0">
                <span className="font-label text-label-sm">{event.month}</span>
                <span className="font-headline text-headline-md leading-none tabular-nums">{event.day}</span>
              </div>
              <div className="flex-1 flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-md text-on-surface-muted">{event.time}</span>
                  <span className="px-2.5 py-0.5 rounded bg-surface-low text-primary font-label text-label-sm">
                    {event.badge}
                  </span>
                </div>
                <h2 className="font-headline text-title-lg text-on-surface">{event.title}</h2>
                <p className="font-body text-body-sm text-secondary">{event.location}</p>
                <p className="font-body text-body-md text-on-surface-muted pt-gutter-xs">{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
