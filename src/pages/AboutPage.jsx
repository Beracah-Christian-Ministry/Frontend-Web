import { Link } from 'react-router-dom';
import { Reveal, StaggerGrid, StaggerItem } from '../components/common/Reveal';

const BELIEFS = [
  {
    icon: 'menu_book',
    title: 'Authority of Scripture',
    description:
      'We believe the Bible is the inspired, infallible Word of God and our final guide for faith and daily life.',
  },
  {
    icon: 'favorite',
    title: 'Salvation in Christ',
    description:
      'We believe salvation is a gift of grace through faith in Jesus Christ, His death, and His resurrection.',
  },
  {
    icon: 'local_fire_department',
    title: 'Power of the Spirit',
    description:
      'We believe in the active presence of the Holy Spirit, empowering believers for holiness, prayer, and witness.',
  },
  {
    icon: 'groups',
    title: 'The Living Church',
    description:
      'We believe the church is one body called to fellowship, discipleship, and compassionate service to the world.',
  },
];

const HISTORY_TIMELINE = [
  {
    year: '2010',
    title: 'Home Prayer Fellowship Begins',
    description:
      'Twelve believers began gathering weekly for fasting, prayer, and Scripture study in Colombo.',
  },
  {
    year: '2015',
    title: 'Beracah Prayer House Dedicated',
    description:
      'Opened our permanent sanctuary on Temple Road, launching Sunday worship, children’s classes, and midweek intercession.',
  },
  {
    year: '2020',
    title: 'Missions & Pastors Network',
    description:
      'Expanded outreach to rural villages with Bible distribution, family care hampers, and monthly pastors’ fellowships.',
  },
  {
    year: '2026',
    title: 'Serving Across Seven Ministries',
    description:
      'Continuing to grow as a multi-generational church anchored in Isaiah 40:31.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. About Beracah Christian Ministry Hero */}
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <Reveal className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              About Beracah Christian Ministry
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Called to Worship, Intercede &amp; Serve
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Founded as a house of prayer and biblical fellowship, Beracah Christian Ministry exists to glorify God, strengthen families in Scripture, and bring the hope of Jesus Christ to communities across our nation.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-outline">
              <img
                src="/images/courtyard.jpg"
                alt="Beracah Prayer House courtyard"
                className="w-full aspect-video object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Vision & Mission */}
      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="bg-primary text-on-primary rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-md text-accent" aria-hidden="true">
                visibility
              </span>
              <span className="font-label text-label-md text-accent">OUR VISION</span>
            </div>
            <h2 className="font-headline text-headline-lg text-on-primary">
              A Spirit-Led Church Renewed in Strength
            </h2>
            <p className="font-body text-body-lg text-surface-low text-pretty">
              To see individuals, families, and churches transformed by the Gospel of Jesus Christ, established in faith, strengthened through prayer, and equipped for Christian service.
            </p>
          </article>

          <article className="bg-surface-card border border-outline rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-md text-secondary" aria-hidden="true">
                flag
              </span>
              <span className="font-label text-label-md text-secondary">OUR MISSION</span>
            </div>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Equipping Believers &amp; Reaching Communities
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              To glorify God through Christ-centered worship, biblical teaching, prayer and intercession, leadership development, evangelism, missions, and compassionate community outreach.
            </p>
          </article>
        </div>
      </section>

      {/* 3. Our Beliefs */}
      <section className="bg-surface-low border-y border-outline py-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md text-secondary">Statement of Faith</span>
              <h2 className="font-headline text-headline-lg text-on-surface">Our Core Beliefs</h2>
            </div>
            <Link to="/statement-of-faith" className="font-label text-label-lg text-primary hover:underline">
              Read Full Statement of Faith
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {BELIEFS.map((belief) => (
              <StaggerItem key={belief.title} className="h-full">
                <article className="h-full bg-surface-card border border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                    {belief.icon}
                  </span>
                  <h3 className="font-headline text-title-lg text-on-surface">{belief.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted">{belief.description}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Leadership & Ministry History */}
      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Leadership */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Shepherds &amp; Elders</span>
              <h2 className="font-headline text-headline-lg text-on-surface">Ministry Leadership</h2>
            </div>

            <article className="bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-tint text-primary shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    person
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-md text-secondary">
                    Senior Pastor / Ministry Leadership
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Rev. Dr. Johnson Udayakumar
                  </h3>
                </div>
              </div>
              <p className="font-body text-body-md text-on-surface-muted">
                Leading Beracah Christian Ministry with a commitment to prayer, sound biblical teaching, leadership development, and compassionate outreach across Sri Lanka and beyond.
              </p>
              <div className="pt-gutter-sm border-t border-outline">
                <Link to="/leadership" className="font-label text-label-lg text-primary hover:underline">
                  View Leadership Profile
                </Link>
              </div>
            </article>
          </div>

          {/* Right: Ministry History Timeline */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary">Our Journey</span>
              <h2 className="font-headline text-headline-lg text-on-surface">Ministry History</h2>
            </div>

            <div className="bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-secondary">
                Official Ministry Record
              </span>
              <h3 className="font-headline text-title-lg text-on-surface">
                Rooted in Prayer &amp; Biblical Fellowship
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Verified ministry history, founding milestones, and regional outreach records will be published here upon confirmation by Beracah Christian Ministry leadership.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
