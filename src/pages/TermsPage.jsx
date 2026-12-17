import { Reveal } from '../components/common/Reveal';
import { CONTACT_INFO } from '../data/ministryData';

export default function TermsPage() {
  return (
    <section className="max-w-4xl mx-auto px-page-margin py-section">
      <Reveal className="bg-surface-card border border-outline rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs border-b border-outline pb-gutter-md">
          <span className="font-label text-label-md text-secondary">Legal</span>
          <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-surface">
            Terms of Use
          </h1>
        </div>
        <div className="flex flex-col gap-gutter-md font-body text-body-md text-on-surface-muted">
          <p>
            By accessing and using the Beracah Christian Ministry website, you agree to use its content, resources, and forms responsibly and lawfully.
          </p>
          <p>
            All sermons, teachings, logos, and media published on this website belong to Beracah Christian Ministry unless otherwise noted and may be shared for non-commercial ministry and personal edification.
          </p>
          <p>
            For permissions or inquiries, contact us at{' '}
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-primary hover:underline">
              {CONTACT_INFO.email}
            </a>
            .
          </p>
        </div>
      </Reveal>
    </section>
  );
}
