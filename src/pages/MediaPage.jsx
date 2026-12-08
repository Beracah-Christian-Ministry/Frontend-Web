import PageHeader from '../components/common/PageHeader';

const SERMONS = [
  {
    title: 'Renewed Strength in Waiting',
    scripture: 'Isaiah 40:28–31',
    speaker: 'Ps. Samuel Perera',
    date: 'Nov 29, 2026',
  },
  {
    title: 'The House of Prayer for All Nations',
    scripture: 'Isaiah 56:7',
    speaker: 'Ps. Miriam Fernando',
    date: 'Nov 22, 2026',
  },
  {
    title: 'Steadfast Compassion in Outreach',
    scripture: 'Matthew 9:35–38',
    speaker: 'Bro. Daniel Jayawardena',
    date: 'Nov 15, 2026',
  },
];

export default function MediaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Media"
        title="Sermons, Worship & Ministry Highlights"
        description="Watch recent messages, worship sessions, and outreach highlights from Beracah Christian Ministry."
      />

      <section className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {SERMONS.map((sermon) => (
            <article
              key={sermon.title}
              className="bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-md text-secondary">{sermon.date}</span>
                <h2 className="font-headline text-title-lg text-on-surface">{sermon.title}</h2>
                <p className="font-body text-body-sm text-primary">{sermon.scripture}</p>
                <p className="font-body text-body-sm text-on-surface-muted">{sermon.speaker}</p>
              </div>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  play_circle
                </span>
                <span>Watch on YouTube</span>
              </a>
            </article>
          ))}
        </div>

        <div className="bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-title-lg text-on-surface">Follow Our Official Channels</h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Stream live Sunday services and revival meetings on YouTube and Facebook.
            </p>
          </div>
          <div className="flex items-center gap-gutter-md">
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover"
            >
              YouTube
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded bg-surface-low text-primary font-label text-label-md hover:bg-outline"
            >
              Facebook
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
