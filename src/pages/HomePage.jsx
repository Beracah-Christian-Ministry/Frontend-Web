import { Link } from 'react-router-dom';
import { LATEST_ACTIVITIES, UPCOMING_EVENTS } from '../data/ministryData';

export default function HomePage() {
  return (
    <>
      {/* 1. Crisp Architectural Split Hero */}
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
                <span>Beracah Christian Ministry · Beracah Prayer House</span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Rooted in Prayer. Equipped for Service.
              </h1>

              <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                Welcome to Beracah Christian Ministry. We are a Christ-centered church and prayer house committed to biblical teaching, faithful intercession, and compassionate outreach to families across our community.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <Link
                  to="/prayer-house"
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Join Our Fellowship</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-surface-card text-primary border border-outline font-label text-label-lg hover:bg-surface-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Contact Prayer House</span>
                </Link>
              </div>

              {/* Key Ministry Pillars */}
              <div className="pt-gutter-lg border-t border-outline grid grid-cols-3 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-primary tabular-nums">7</span>
                  <span className="font-body text-body-sm text-on-surface-muted">Active Ministries</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-primary tabular-nums">3</span>
                  <span className="font-body text-body-sm text-on-surface-muted">Weekly Gatherings</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-primary tabular-nums">24/7</span>
                  <span className="font-body text-body-sm text-on-surface-muted">Prayer Intercession</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="rounded-lg overflow-hidden border border-outline">
                <img
                  src="/images/hero-sanctuary.jpg"
                  alt="Beracah Prayer House sanctuary prepared for Sunday worship"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="mt-gutter-md bg-surface border border-outline rounded-md p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-tint text-primary shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      event
                    </span>
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-on-surface">Next Worship Service</span>
                    <span className="font-mono text-mono-md text-on-surface-muted">
                      Sunday, Dec 6 · 9:00 AM · Main Sanctuary
                    </span>
                  </div>
                </div>
                <Link to="/prayer-house" className="font-label text-label-md text-primary hover:underline shrink-0">
                  Directions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Authoritative Scripture Anchor: Isaiah 40:31 */}
      <section aria-labelledby="isaiah-theme" className="bg-primary text-on-primary py-section">
        <div className="max-w-4xl mx-auto px-page-margin text-center flex flex-col items-center gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm">
            <span className="w-8 h-0.5 bg-accent" aria-hidden="true"></span>
            <span id="isaiah-theme" className="font-mono text-mono-md text-accent">
              MINISTRY THEME · ISAIAH 40:31
            </span>
            <span className="w-8 h-0.5 bg-accent" aria-hidden="true"></span>
          </div>
          <blockquote className="font-serif italic text-serif-quote text-on-primary text-balance">
            “But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.”
          </blockquote>
        </div>
      </section>

      {/* 3. Upcoming Events & Latest Ministry Activities */}
      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Upcoming Events */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex items-end justify-between gap-gutter-md border-b border-outline pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">Calendar</span>
                <h2 className="font-headline text-headline-lg text-on-surface">Upcoming Events</h2>
              </div>
              <Link
                to="/events"
                className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-gutter-xs"
              >
                <span>View All</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {UPCOMING_EVENTS.slice(0, 3).map((event) => (
                <article
                  key={event.id}
                  className="bg-surface-card border border-outline rounded-md p-gutter-md flex items-start gap-gutter-md"
                >
                  <div className="w-14 py-gutter-sm rounded bg-primary-tint text-primary flex flex-col items-center justify-center shrink-0">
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
                    <h3 className="font-headline text-title-lg text-on-surface">{event.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-muted">{event.location}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Latest Ministry Activities */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex items-end justify-between gap-gutter-md border-b border-outline pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">Ministry Updates</span>
                <h2 className="font-headline text-headline-lg text-on-surface">Latest Ministry Activities</h2>
              </div>
              <Link
                to="/media"
                className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-gutter-xs"
              >
                <span>Media &amp; Reports</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {LATEST_ACTIVITIES.map((activity) => (
                <article
                  key={activity.id}
                  className="h-full bg-surface-card border border-outline rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img src={activity.image} alt={activity.alt} className="w-full aspect-video object-cover" />
                    <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                      <span className="font-mono text-mono-md text-secondary">{activity.date}</span>
                      <h3 className="font-headline text-title-lg text-on-surface">{activity.title}</h3>
                      <p className="font-body text-body-md text-on-surface-muted">{activity.summary}</p>
                    </div>
                  </div>
                  <footer className="px-gutter-lg py-gutter-md border-t border-outline flex items-center justify-between">
                    <span className="font-label text-label-md text-on-surface-muted">{activity.ministry}</span>
                    <Link to={activity.link} className="font-label text-label-md text-primary hover:underline">
                      Read More
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Institutional Connect & Prayer House Invitation */}
      <section className="max-w-7xl mx-auto px-page-margin pb-section-lg">
        <div className="bg-surface-card border border-outline rounded-lg p-gutter-xl md:p-section flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary">Beracah Prayer House</span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Plan your visit or request prayer
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Connect with our pastoral office for prayer support, church membership, or directions to our Sunday and midweek services.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link
              to="/prayer-house"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
            >
              <span>Join Our Fellowship</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-surface-card text-primary border border-outline font-label text-label-lg hover:bg-surface-low transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
