import { useState } from 'react';
import { Reveal } from '../components/common/Reveal';

export default function PrayerRequestPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    request: '',
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.request.trim() || !formData.consent) return;
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      request: '',
      consent: false,
    });
  };

  return (
    <>
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section">
          <Reveal className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              Beracah Prayer House · Intercession
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              We Would Be Honoured to Pray With You.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Share your prayer need below. All prayer requests are kept strictly confidential and are prayed over by our pastoral and intercession team.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-page-margin py-section">
        <Reveal className="bg-surface-card border border-outline rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
          {submitted && (
            <div
              role="status"
              className="rounded-md bg-primary-tint border border-primary/20 p-gutter-md text-primary font-body text-body-md"
            >
              Thank you for sharing your prayer request. Our intercession team is standing with you in prayer.
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Full Name (optional)
                </span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Contact Number (optional)
                </span>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+94 ..."
                  className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">
                Email Address (optional)
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@domain.com"
                className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Prayer Request</span>
              <textarea
                rows="5"
                name="request"
                required
                value={formData.request}
                onChange={handleChange}
                placeholder="Share your prayer request..."
                className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex items-start gap-gutter-sm cursor-pointer">
              <input
                type="checkbox"
                name="consent"
                required
                checked={formData.consent}
                onChange={handleChange}
                className="mt-1 rounded border-outline text-primary focus:ring-primary"
              />
              <span className="font-body text-body-sm text-on-surface-muted">
                I consent to Beracah Christian Ministry’s pastoral team receiving and praying over this request privately. Prayer requests are never publicly displayed.
              </span>
            </label>

            <button
              type="submit"
              className="self-start inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
            >
              Submit Prayer Request
            </button>
          </form>
        </Reveal>
      </section>
    </>
  );
}
