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
    id: 'isaiah-conference',
    category: 'conference',
    month: 'JAN',
    day: '15',
    time: 'Jan 15–17, 2027 · 9:00 AM',
    badge: 'Conference',
    title: 'Isaiah 40:31 Renewal Conference',
    description:
      'Three-day annual conference with guest speakers, worship sessions, and youth equipping tracks.',
  },
  {
    id: 'night-of-intercession',
    category: 'revival',
    month: 'FEB',
    day: '05',
    time: 'Fri, Feb 5, 2027 · 7:00 PM',
    badge: 'Revival Meeting',
    title: 'Night of Intercession & Renewal',
    description:
      'Extended worship, corporate prayer for families, and healing ministry at Beracah Prayer House.',
  },
  {
    id: 'pastors-fellowship',
    category: 'leadership',
    month: 'FEB',
    day: '20',
    time: 'Sat, Feb 20, 2027 · 10:00 AM',
    badge: 'Pastors & Leaders',
    title: 'Pastors & Leaders Fellowship',
    description:
      'Regional shepherds uniting for biblical teaching, encouragement, and 2027 mission planning.',
  },
  {
    id: 'easter-worship',
    category: 'special',
    month: 'MAR',
    day: '28',
    time: 'Sun, Mar 28, 2027 · 8:30 AM',
    badge: 'Special Service',
    title: 'Resurrection Sunday Worship Service',
    description:
      'Celebration service with choir praise, Scripture readings, and family fellowship.',
  },
];

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(EVENTS[0].title);
  const [regForm, setRegForm] = useState({
    name: '',
    email: '',
    phone: '',
    church: '',
    participants: '1',
  });
  const [registered, setRegistered] = useState(false);

  const visibleEvents = EVENTS.filter(
    (event) => activeFilter === 'all' || event.category === activeFilter
  );

  const handleRegSubmit = (e) => {
    e.preventDefault();
    if (!regForm.name.trim() || !regForm.email.trim()) return;
    setRegistered(true);
    setRegForm({ name: '', email: '', phone: '', church: '', participants: '1' });
  };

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
              <a
                href="#event-registration"
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                Register for Event
              </a>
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
                  <div className="pt-gutter-xs">
                    <a
                      href="#event-registration"
                      onClick={() => setSelectedEvent(event.title)}
                      className="font-label text-label-md text-primary hover:underline"
                    >
                      Register for this event →
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 3. Event Registration Form */}
      <section id="event-registration" className="bg-surface-low border-t border-outline py-section">
        <div className="max-w-3xl mx-auto px-page-margin">
          <Reveal className="bg-surface-card border border-outline rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Online Registration</span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Register for an Upcoming Event
              </h2>
            </div>

            {registered && (
              <div
                role="status"
                className="rounded-md bg-primary-tint border border-primary/20 p-gutter-md text-primary font-body text-body-md"
              >
                Your registration for <strong>{selectedEvent}</strong> has been received. We look forward to welcoming you!
              </div>
            )}

            <form onSubmit={handleRegSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Select Event</span>
                <select
                  value={selectedEvent}
                  onChange={(e) => setSelectedEvent(e.target.value)}
                  className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {EVENTS.map((ev) => (
                    <option key={ev.id} value={ev.title}>
                      {ev.title} ({ev.time})
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Full Name</span>
                  <input
                    type="text"
                    required
                    value={regForm.name}
                    onChange={(e) => setRegForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your full name"
                    className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Email Address</span>
                  <input
                    type="email"
                    required
                    value={regForm.email}
                    onChange={(e) => setRegForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@domain.com"
                    className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Contact Number</span>
                  <input
                    type="tel"
                    value={regForm.phone}
                    onChange={(e) => setRegForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+94 ..."
                    className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    Church / Organization
                  </span>
                  <input
                    type="text"
                    value={regForm.church}
                    onChange={(e) => setRegForm((p) => ({ ...p, church: e.target.value }))}
                    placeholder="Optional"
                    className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Participants</span>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={regForm.participants}
                    onChange={(e) => setRegForm((p) => ({ ...p, participants: e.target.value }))}
                    className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="self-start inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                Complete Registration
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
