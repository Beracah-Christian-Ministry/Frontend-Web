import { Link } from 'react-router-dom';
import { Reveal, StaggerGrid, StaggerItem } from '../components/common/Reveal';

const SUPPORT_AREAS = [
  {
    icon: 'church',
    title: 'General Ministry Support',
    description:
      'Sustaining weekly worship services, pastoral care, and daily operations at Beracah Prayer House.',
  },
  {
    icon: 'campaign',
    title: 'Evangelism & Outreach',
    description:
      'Supporting local evangelism, Gospel literature, and community care initiatives.',
  },
  {
    icon: 'public',
    title: 'Missions',
    description:
      'Partnering with rural churches, pastors, and mission stations across Sri Lanka.',
  },
  {
    icon: 'child_care',
    title: 'Children’s Ministry',
    description:
      'Providing biblical learning materials, Sunday school resources, and family care.',
  },
  {
    icon: 'trending_up',
    title: 'Ministry Development',
    description:
      'Strengthening sanctuary facilities, media outreach, and leadership training.',
  },
];

export default function GivePage() {
  return (
    <>
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section">
          <Reveal className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              Give / Support
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Partner With Us in Advancing God’s Work.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Your prayers, generosity, and partnership help support the ministry activities of Beracah Christian Ministry.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SUPPORT_AREAS.map((area) => (
            <StaggerItem key={area.title} className="h-full">
              <article className="h-full bg-surface-card border border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-shadow hover:shadow-md">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-primary-tint text-primary">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {area.icon}
                  </span>
                </span>
                <h2 className="font-headline text-title-lg text-on-surface">{area.title}</h2>
                <p className="font-body text-body-md text-on-surface-muted">{area.description}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal className="bg-surface-low border border-outline rounded-lg p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h2 className="font-headline text-headline-md text-on-surface">
              Online Giving Coming Soon
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Online payment processing is currently being prepared. If you would like to partner with Beracah Christian Ministry or inquire about ministry support, please contact our pastoral office directly.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors shrink-0"
          >
            Contact Ministry Office
          </Link>
        </Reveal>
      </section>
    </>
  );
}
