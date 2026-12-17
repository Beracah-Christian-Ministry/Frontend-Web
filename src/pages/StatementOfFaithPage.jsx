import { Link } from 'react-router-dom';
import { Reveal, StaggerGrid, StaggerItem } from '../components/common/Reveal';

const DOCTRINAL_POINTS = [
  {
    number: '01',
    title: 'Authority of Scripture',
    description:
      'We believe the Bible is the inspired, infallible Word of God and the final authority for Christian faith, doctrine, and daily living.',
  },
  {
    number: '02',
    title: 'The One True God',
    description:
      'We believe in one eternal, almighty God—Creator and Sustainer of all things—eternally existing in three persons: Father, Son, and Holy Spirit.',
  },
  {
    number: '03',
    title: 'Jesus Christ',
    description:
      'We believe in the deity of our Lord Jesus Christ, His virgin birth, sinless life, atoning death on the cross, bodily resurrection, and ascension.',
  },
  {
    number: '04',
    title: 'Salvation Through Christ',
    description:
      'We believe salvation is a gift of God’s grace received through repentance and personal faith in Jesus Christ alone.',
  },
  {
    number: '05',
    title: 'The Holy Spirit',
    description:
      'We believe in the present ministry of the Holy Spirit, who indwells, guides, sanctifies, and empowers believers for godly living and witness.',
  },
  {
    number: '06',
    title: 'The Church',
    description:
      'We believe the Church is the body of Christ, called to worship God, nurture believers in Scripture, and serve communities in love.',
  },
  {
    number: '07',
    title: 'Prayer and Worship',
    description:
      'We believe in faithful, Spirit-led prayer, intercession, and Christ-centered worship as vital expressions of our relationship with God.',
  },
  {
    number: '08',
    title: 'Christian Discipleship',
    description:
      'We believe every follower of Christ is called to grow in maturity, holiness, and obedience to God’s Word.',
  },
  {
    number: '09',
    title: 'The Great Commission',
    description:
      'We believe the Church is commissioned to proclaim the Gospel of Jesus Christ to all nations and demonstrate His compassion to those in need.',
  },
  {
    number: '10',
    title: 'The Return of Jesus Christ',
    description:
      'We believe in the personal, visible, and glorious return of our Lord Jesus Christ and the eternal hope of God’s Kingdom.',
  },
];

export default function StatementOfFaithPage() {
  return (
    <>
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section">
          <Reveal className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              Biblical Foundation
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Statement of Faith
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Our ministry is anchored in the historic truths of the Christian faith and the authority of Holy Scripture.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {DOCTRINAL_POINTS.map((point) => (
            <StaggerItem key={point.number} className="h-full">
              <article className="h-full bg-surface-card border border-outline rounded-md p-gutter-lg flex items-start gap-gutter-md transition-shadow hover:shadow-md">
                <span className="px-3 py-1 rounded bg-primary-tint text-primary font-mono text-mono-md shrink-0">
                  {point.number}
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-title-lg text-on-surface">{point.title}</h2>
                  <p className="font-body text-body-sm text-on-surface-muted">{point.description}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="mt-gutter-xl flex justify-center">
          <Link
            to="/about"
            className="inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
          >
            Back to About Us
          </Link>
        </div>
      </section>
    </>
  );
}
