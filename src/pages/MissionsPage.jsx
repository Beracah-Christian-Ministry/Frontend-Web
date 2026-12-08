import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';

const OUTREACH_AREAS = [
  {
    title: 'Evangelism & Gospel Sharing',
    description: 'Sharing the hope of Christ in neighborhoods, towns, and rural communities through personal ministry.',
  },
  {
    title: 'Bible Distribution',
    description: 'Providing Sinhala, Tamil, and English Bibles to new believers, families, and rural fellowships.',
  },
  {
    title: 'Children & Family Support',
    description: 'Supplying schoolbooks, dry rations, and practical care hampers to vulnerable families.',
  },
  {
    title: 'Rural Church & Missions Support',
    description: 'Partnering with village pastors and evangelists through prayer, training, and financial support.',
  },
];

export default function MissionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Missions & Outreach"
        title="Extending Christ’s Compassion"
        description="Reaching communities with the Gospel, Scripture distribution, and practical care for children and families."
      />

      <section className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {OUTREACH_AREAS.map((area) => (
            <article key={area.title} className="bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-on-surface">{area.title}</h2>
              <p className="font-body text-body-md text-on-surface-muted">{area.description}</p>
            </article>
          ))}
        </div>

        <div className="bg-primary text-on-primary rounded-lg p-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-on-primary">Partner With Our Missions Team</h2>
            <p className="font-body text-body-md text-surface-low">
              Support Bible distribution, family care hampers, and rural church planting.
            </p>
          </div>
          <Link
            to="/give"
            className="px-5 py-2.5 rounded bg-accent text-on-accent font-label text-label-lg hover:opacity-90 shrink-0"
          >
            Support Missions
          </Link>
        </div>
      </section>
    </>
  );
}
