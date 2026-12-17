import { Reveal } from '../components/common/Reveal';
import { CONTACT_INFO } from '../data/ministryData';

export default function PrivacyPolicyPage() {
  return (
    <section className="max-w-4xl mx-auto px-page-margin py-section">
      <Reveal className="bg-surface-card border border-outline rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs border-b border-outline pb-gutter-md">
          <span className="font-label text-label-md text-secondary">Legal &amp; Privacy</span>
          <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-surface">
            Privacy Policy
          </h1>
        </div>
        <div className="flex flex-col gap-gutter-md font-body text-body-md text-on-surface-muted">
          <p>
            Beracah Christian Ministry respects your privacy and is committed to protecting personal information shared through our website, contact forms, and prayer request forms.
          </p>
          <p>
            Information submitted via our forms (such as your name, email address, phone number, or prayer request) is used solely by authorized pastoral and ministry personnel to respond to your inquiry or pray with you.
          </p>
          <p>
            Prayer requests and personal contact details are never sold, rented, or publicly displayed. For any privacy-related questions, please contact us at{' '}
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
