import { Link } from 'react-router-dom';
import { Reveal } from '../components/common/Reveal';

const RESPONSIBILITIES = [
  'Spiritual oversight, biblical preaching, and pastoral care at Beracah Prayer House',
  'Leading corporate intercession and equipping believers for prayer and Christian service',
  'Mentoring pastors, elders, and ministry department leaders across Sri Lanka',
  'Guiding evangelism, missions, and compassionate community outreach initiatives',
];

export default function LeadershipPage() {
  return (
    <>
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section">
          <Reveal className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              Ministry Leadership
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Shepherding with Prayer &amp; Integrity
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Beracah Christian Ministry is led by servants committed to biblical teaching, faithful intercession, and equipping the body of Christ.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <Reveal className="bg-surface-card border border-outline rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-surface-low flex items-center justify-center p-gutter-xl border-b lg:border-b-0 lg:border-r border-outline">
            <div className="w-full max-w-sm aspect-[4/3] rounded-md overflow-hidden border border-outline bg-surface-card flex flex-col items-center justify-center text-center p-gutter-lg gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-tint text-primary">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  person
                </span>
              </span>
              <span className="font-label text-label-md text-on-surface">
                Rev. Dr. Johnson Udayakumar
              </span>
              <span className="font-body text-body-sm text-on-surface-muted">
                Official portrait will be updated upon leadership approval.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-secondary">
                  Senior Pastor / Ministry Leadership
                </span>
                <h2 className="font-headline text-headline-lg text-on-surface">
                  Rev. Dr. Johnson Udayakumar
                </h2>
              </div>

              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Rev. Dr. Johnson Udayakumar serves as Senior Pastor and leads Beracah Christian Ministry with a deep commitment to prayer, sound biblical teaching, leadership development, and compassionate outreach across Sri Lanka and beyond.
              </p>

              <div className="pt-gutter-sm border-t border-outline flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-md text-on-surface">
                  Leadership Responsibilities
                </h3>
                <ul className="flex flex-col gap-gutter-xs">
                  {RESPONSIBILITIES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface-muted"
                    >
                      <span
                        className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-t border-outline">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                Connect With Leadership
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-surface-card text-primary border border-outline font-label text-label-lg hover:bg-surface-low transition-colors"
              >
                Back to About Us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
