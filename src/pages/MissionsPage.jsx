import { Link } from 'react-router-dom';
import { Reveal, StaggerGrid, StaggerItem } from '../components/common/Reveal';

const OUTREACH_PILLARS = [
  {
    icon: 'campaign',
    title: 'Evangelism',
    description:
      'Personal witness, village gospel meetings, and prayer walks sharing the message of salvation in Christ.',
  },
  {
    icon: 'diversity_3',
    title: 'Community Outreach',
    description:
      'Monthly neighborhood meal drives, medical camps, and hospital visitation for elderly and vulnerable neighbors.',
  },
  {
    icon: 'menu_book',
    title: 'Bible Distribution',
    description:
      'Providing free Sinhala, Tamil, and English Bibles and study booklets to new believers and rural fellowships.',
  },
  {
    icon: 'public',
    title: 'Missions',
    description:
      'Equipping rural mission stations and supporting regional pastors serving in remote districts.',
  },
  {
    icon: 'family_restroom',
    title: 'Children & Family Support',
    description:
      'Providing school stationery packs, nutritional hampers, and pastoral family care for low-income households throughout the year.',
    spanTwo: true,
  },
];

export default function MissionsPage() {
  return (
    <>
      {/* 1. Missions Hero */}
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <Reveal className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              Missions &amp; Outreach
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Carrying Hope Beyond Our Walls
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              We partner with local volunteers and rural churches to share the Gospel, distribute Bibles, care for families, and support children in underserved communities.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/give"
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                Support Missions
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-surface-card text-primary border border-outline font-label text-label-lg hover:bg-surface-low transition-colors"
              >
                Join an Outreach Team
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-outline">
              <img
                src="/images/meal-outreach.jpg"
                alt="Volunteers sharing meals and Bibles in the community"
                className="w-full aspect-video object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Five Core Outreach Pillars */}
      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {OUTREACH_PILLARS.map((pillar) => (
            <StaggerItem
              key={pillar.title}
              className={`h-full${pillar.spanTwo ? ' md:col-span-2 lg:col-span-2' : ''}`}
            >
              <article className="h-full bg-surface-card border border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-shadow hover:shadow-md">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-primary-tint text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {pillar.icon}
                </span>
              </span>
              <h2 className="font-headline text-title-lg text-on-surface">{pillar.title}</h2>
              <p className="font-body text-body-md text-on-surface-muted">{pillar.description}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </>
  );
}
