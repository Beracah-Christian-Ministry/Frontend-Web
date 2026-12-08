import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import { CONTACT_INFO } from '../data/ministryData';

export default function PrayerHousePage() {
  return (
    <>
      <PageHeader
        eyebrow="Beracah Prayer House"
        title="A Sanctuary of Worship & Intercession"
        description="Join us in person at Beracah Prayer House for Sunday worship, midweek prayer, and revival gatherings."
      />

      <section className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-7 bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">Weekly Service Times</h2>
          <div className="flex flex-col divide-y divide-outline">
            {CONTACT_INFO.serviceTimes.map((item) => (
              <div key={item.day} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">{item.day}</span>
                <span className="font-mono text-mono-md text-primary">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">Location &amp; Contact</h2>
            <p className="font-body text-body-md text-on-surface-muted">{CONTACT_INFO.address}</p>
            <p className="font-mono text-mono-md text-on-surface">Phone: {CONTACT_INFO.phone}</p>
            <p className="font-mono text-mono-md text-on-surface">WhatsApp: {CONTACT_INFO.whatsapp}</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors self-start"
          >
            Request Prayer or Directions
          </Link>
        </div>
      </section>
    </>
  );
}
