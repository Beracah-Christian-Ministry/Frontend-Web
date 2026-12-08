import { useState } from 'react';
import PageHeader from '../components/common/PageHeader';
import { CONTACT_INFO } from '../data/ministryData';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Connect With Beracah Prayer House"
        description="Reach out for prayer requests, pastoral support, service directions, or ministry inquiries."
      />

      <section className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-5 bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-md self-start">
          <h2 className="font-headline text-headline-md text-on-surface">Ministry Office</h2>
          <div className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
            <p>
              <strong className="text-on-surface">Address:</strong> {CONTACT_INFO.address}
            </p>
            <p>
              <strong className="text-on-surface">Phone:</strong> {CONTACT_INFO.phone}
            </p>
            <p>
              <strong className="text-on-surface">WhatsApp:</strong> {CONTACT_INFO.whatsapp}
            </p>
            <p>
              <strong className="text-on-surface">Email:</strong> {CONTACT_INFO.email}
            </p>
          </div>
          <div className="pt-gutter-md border-t border-outline flex flex-wrap gap-gutter-sm">
            <a
              href="https://maps.google.com/?q=Nawala+Colombo"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover"
            >
              Open Google Maps
            </a>
            <a
              href="https://wa.me/94774508290"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded bg-surface-low text-primary font-label text-label-md hover:bg-outline"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-surface-card border border-outline rounded-md p-gutter-xl">
          <h2 className="font-headline text-headline-md text-on-surface mb-gutter-md">Send a Message or Prayer Request</h2>
          {submitted ? (
            <div className="p-gutter-lg rounded bg-primary-tint text-primary font-body text-body-md">
              Thank you for reaching out. Our pastoral team will pray over your request and respond shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Full Name</span>
                  <input
                    type="text"
                    required
                    className="px-3 py-2 rounded border border-outline bg-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Phone or Email</span>
                  <input
                    type="text"
                    required
                    className="px-3 py-2 rounded border border-outline bg-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Message / Prayer Request</span>
                <textarea
                  rows="4"
                  required
                  className="px-3 py-2 rounded border border-outline bg-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>
              <button
                type="submit"
                className="self-start px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                Submit Request
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
