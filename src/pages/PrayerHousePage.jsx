import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../data/ministryData';
import { Reveal, StaggerGrid, StaggerItem } from '../components/common/Reveal';

const SERVICE_TIMES = [
  {
    schedule: 'Sundays · 9:00 AM',
    badge: 'Main Service',
    title: 'Sunday Morning Worship',
    description:
      'Praise, Holy Communion on first Sundays, biblical preaching, and Children’s Ministry classes.',
    hours: '9:00 AM – 11:15 AM',
    location: 'Main Sanctuary',
  },
  {
    schedule: 'Wednesdays · 6:30 PM',
    badge: 'Prayer',
    title: 'Midweek Prayer Hour',
    description:
      'Corporate intercession for families, healing, and our community, with acoustic worship and Scripture.',
    hours: '6:30 PM – 8:00 PM',
    location: 'Prayer Chapel',
  },
  {
    schedule: 'Fridays · 6:30 PM',
    badge: 'Youth & Fasting',
    title: 'Fasting Prayer & Youth',
    description:
      'Evening of fasting prayer in the chapel while Youth Ministry gathers in the Fellowship Hall.',
    hours: '6:30 PM – 8:30 PM',
    location: 'Fellowship Hall',
  },
];

const SANCTUARY_PHOTOS = [
  {
    src: '/images/hero-sanctuary.jpg',
    alt: 'Main sanctuary pews and timber ceiling',
    caption: 'Main Worship Sanctuary',
  },
  {
    src: '/images/thanksgiving-youth.jpg',
    alt: 'Midweek prayer group in chapel',
    caption: 'Midweek Prayer Chapel',
  },
  {
    src: '/images/courtyard.jpg',
    alt: 'Sunday fellowship in courtyard',
    caption: 'Sunday Fellowship Courtyard',
  },
];

export default function PrayerHousePage() {
  return (
    <>
      {/* 1. Prayer House Information Hero */}
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <Reveal className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              Sanctuary &amp; Worship Center
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Beracah Prayer House
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Our sanctuary is a dedicated house of worship, intercessory prayer, and biblical teaching. Families, students, and visitors are warmly welcomed at every gathering.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                Plan a Sunday Visit
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-surface-card text-primary border border-outline font-label text-label-lg hover:bg-surface-low transition-colors"
              >
                Submit Prayer Request
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-outline">
              <img
                src="/images/courtyard.jpg"
                alt="Exterior courtyard of Beracah Prayer House"
                className="w-full aspect-video object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Weekly Service Times */}
      <section className="bg-surface-low border-b border-outline py-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-md text-secondary">Weekly Schedule</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Service &amp; Prayer Times
            </h2>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {SERVICE_TIMES.map((service) => (
              <StaggerItem key={service.title} className="h-full">
                <article className="h-full bg-surface-card border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-shadow hover:shadow-md">
                <header className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-md text-secondary">{service.schedule}</span>
                    <span className="px-2.5 py-0.5 rounded bg-primary-tint text-primary font-label text-label-sm">
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface">{service.title}</h3>
                </header>
                <p className="font-body text-body-md text-on-surface-muted">{service.description}</p>
                <footer className="pt-gutter-sm border-t border-outline flex items-center justify-between">
                  <span className="font-body text-body-sm text-on-surface-muted">{service.hours}</span>
                  <span className="font-label text-label-md text-primary">{service.location}</span>
                </footer>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Location Map & Contact Details */}
      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary">Directions</span>
                <h2 className="font-headline text-headline-lg text-on-surface">Location &amp; Map</h2>
              </div>
              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-gutter-xs"
              >
                <span>Open in Google Maps</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>
            <div className="flex-1 min-h-80 bg-surface-low border border-outline rounded-lg p-gutter-lg flex flex-col justify-between">
              <div className="my-auto py-gutter-lg flex flex-col items-center text-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-on-primary">
                  <span className="material-symbols-outlined text-headline-lg text-accent" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div className="bg-surface-card border border-outline rounded-md px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-headline text-title-lg text-on-surface">
                    Beracah Prayer House
                  </span>
                  <span className="font-body text-body-sm text-on-surface-muted">
                    {CONTACT_INFO.address}
                  </span>
                  <span className="font-mono text-mono-md text-primary">
                    Pubudugama · Uswetakeiyawa
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline">
                <span className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-on-surface-muted">
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    local_parking
                  </span>
                  On-site courtyard parking
                </span>
                <span className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-on-surface-muted">
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    accessible
                  </span>
                  Step-free sanctuary access
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Reach Out</span>
              <h2 className="font-headline text-headline-lg text-on-surface">Contact Details</h2>
            </div>
            <article className="flex-1 bg-surface-card border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-lg">
                <div className="flex items-start gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-tint text-primary shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      place
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-on-surface">Sanctuary Address</span>
                    <p className="font-body text-body-md text-on-surface-muted">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-tint text-primary shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      call
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-on-surface">Phone &amp; WhatsApp</span>
                    <p className="font-mono text-mono-md text-on-surface-muted">
                      {CONTACT_INFO.phone} · {CONTACT_INFO.whatsapp}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-tint text-primary shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      mail
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-on-surface">Email</span>
                    <p className="font-body text-body-md text-on-surface-muted">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </div>
              </div>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                Message on WhatsApp
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Photos */}
      <section className="max-w-7xl mx-auto px-page-margin pb-section-lg">
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-secondary">Inside the Sanctuary</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Photos from Beracah Prayer House
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {SANCTUARY_PHOTOS.map((photo) => (
              <figure
                key={photo.caption}
                className="bg-surface-card border border-outline rounded-md overflow-hidden"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full aspect-video object-cover"
                />
                <figcaption className="p-gutter-md font-body text-body-sm text-on-surface-muted">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
