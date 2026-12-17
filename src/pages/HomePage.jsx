import { Link } from 'react-router-dom';
import { LATEST_ACTIVITIES, UPCOMING_EVENTS } from '../data/ministryData';
import { Reveal } from '../components/common/Reveal';

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Bleed Sanctuary Hero */}
      <section className="relative overflow-hidden bg-primary text-on-primary border-b border-primary-hover">
        <img
          src="/images/hero-bg.jpg"
          alt="Beracah Prayer House sanctuary prepared for Sunday worship"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/45"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-page-margin py-section lg:py-section-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-gutter-xl">
            <Reveal x={-24} y={0} className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1 rounded bg-white/10 backdrop-blur-sm border border-white/20 text-accent font-label text-label-md">
                <span>Beracah Christian Ministry · Beracah Prayer House</span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
                Rooted in Prayer. Equipped for Service.
              </h1>

              <p className="font-body text-body-lg text-surface-low max-w-prose text-pretty">
                Advancing the Gospel of Jesus Christ through prayer, worship, biblical teaching, leadership development, and compassionate outreach.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-accent text-on-accent font-label text-label-lg hover:bg-accent/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <span>Discover Our Ministry</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-white/10 backdrop-blur-sm text-on-primary border border-white/25 font-label text-label-lg hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <span>Connect With Us</span>
                </Link>
              </div>

              {/* Key Ministry Pillars */}
              <div className="pt-gutter-lg border-t border-white/20 grid grid-cols-3 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-accent tabular-nums">7</span>
                  <span className="font-body text-body-sm text-surface-low">Active Ministries</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-accent tabular-nums">3</span>
                  <span className="font-body text-body-sm text-surface-low">Weekly Gatherings</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-accent tabular-nums">24/7</span>
                  <span className="font-body text-body-sm text-surface-low">Prayer Intercession</span>
                </div>
              </div>
            </Reveal>

            <Reveal x={24} y={0} delay={0.15} className="lg:col-span-5">
              <div className="bg-surface-card/95 backdrop-blur-md border border-outline rounded-md p-gutter-md flex items-center justify-between gap-gutter-md shadow-lg">
                <div className="flex items-center gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-tint text-primary shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      event
                    </span>
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-on-surface">Next Worship Service</span>
                    <span className="font-mono text-mono-md text-on-surface-muted">
                      Sunday · 9:00 AM · Main Sanctuary
                    </span>
                  </div>
                </div>
                <Link to="/prayer-house" className="font-label text-label-md text-primary hover:underline shrink-0">
                  Directions
                </Link>
              </div>
            </Reveal>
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

      {/* 4. Vision, Mission & Leadership */}
      <section className="bg-surface-low border-y border-outline py-section">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <Reveal className="lg:col-span-4 bg-primary text-on-primary rounded-lg p-gutter-xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-accent">OUR VISION</span>
            <h2 className="font-headline text-headline-md text-on-primary">
              Transformed by the Gospel
            </h2>
            <p className="font-body text-body-sm text-surface-low">
              To see individuals, families, and churches transformed by the Gospel of Jesus Christ, established in faith, strengthened through prayer, and equipped for Christian service.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4 bg-surface-card border border-outline rounded-lg p-gutter-xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary">OUR MISSION</span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Worship, Teaching &amp; Outreach
            </h2>
            <p className="font-body text-body-sm text-on-surface-muted">
              To glorify God through Christ-centered worship, biblical teaching, prayer and intercession, leadership development, evangelism, missions, and compassionate community outreach.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-4 bg-surface-card border border-outline rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-secondary">LEADERSHIP</span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Rev. Dr. Johnson Udayakumar
              </h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                Senior Pastor / Ministry Leadership — guiding Beracah Christian Ministry in prayer, biblical teaching, and leadership development.
              </p>
            </div>
            <Link to="/leadership" className="font-label text-label-md text-primary hover:underline">
              View Leadership Profile →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 5. Institutional Connect & Prayer House Invitation */}
      <section className="max-w-7xl mx-auto px-page-margin pb-section-lg">
        <div className="bg-surface-card border border-outline rounded-lg p-gutter-xl md:p-section flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary">Beracah Prayer House</span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              There Is a Place for You at Beracah.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Connect with our pastoral office for prayer support, church fellowship, or directions to our Sunday and midweek services.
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
              to="/prayer-request"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-surface-card text-primary border border-outline font-label text-label-lg hover:bg-surface-low transition-colors"
            >
              <span>Submit Prayer Request</span>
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
