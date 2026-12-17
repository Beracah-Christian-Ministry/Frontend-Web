import { useState } from 'react';
import { CONTACT_INFO } from '../data/ministryData';
import { Reveal } from '../components/common/Reveal';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;
    setSubmitted(true);
    setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      {/* 1. Contact Header */}
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              We’d Love to Hear From You
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Contact Beracah Ministry
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Reach out for prayer requests, pastoral counseling, event inquiries, or directions to Beracah Prayer House.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Contact Channels + Message Form */}
      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Contact Details & Social Media */}
          <Reveal className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <article className="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-lg">
              <div className="flex items-start gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-tint text-primary shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    place
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Address</span>
                  <p className="font-body text-body-md text-on-surface-muted">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-tint text-primary shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    call
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Phone</span>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                    className="font-mono text-mono-md text-on-surface-muted hover:text-primary"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-tint text-primary shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    chat
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">WhatsApp</span>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-mono-md text-on-surface-muted hover:text-primary"
                  >
                    {CONTACT_INFO.whatsapp}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-tint text-primary shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    mail
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Email</span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-body text-body-md text-on-surface-muted hover:text-primary"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="pt-gutter-md border-t border-outline flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={CONTACT_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded bg-surface-low text-primary font-label text-label-md hover:bg-primary-tint transition-colors"
                >
                  YouTube
                </a>
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded bg-surface-low text-primary font-label text-label-md hover:bg-primary-tint transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded bg-surface-low text-primary font-label text-label-md hover:bg-primary-tint transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover transition-colors"
                >
                  WhatsApp Chat
                </a>
              </div>
            </article>

            {/* Google Maps Card */}
            <div className="bg-surface-low border border-outline rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary text-on-primary shrink-0">
                  <span className="material-symbols-outlined text-title-lg text-accent" aria-hidden="true">
                    map
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface">Google Maps</span>
                  <span className="font-body text-body-sm text-on-surface-muted">
                    Pubudugama · Uswetakeiyawa
                  </span>
                </div>
              </div>
              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-md text-primary hover:underline shrink-0"
              >
                Get Directions
              </a>
            </div>
          </Reveal>

          {/* Right: Contact / Prayer Request Form */}
          <Reveal delay={0.1} className="lg:col-span-7 bg-surface-card border border-outline rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">
                Send a Message or Prayer Request
              </h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                Our pastoral team responds to every message within 24 hours.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                className="rounded-md bg-primary-tint border border-primary/20 p-gutter-md text-primary font-body text-body-md"
              >
                Thank you for reaching out. Our pastoral team has received your message and will respond shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Full Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Phone / WhatsApp</span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+94 77 123 4567"
                    className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Email Address</span>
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
                <span className="font-label text-label-md text-on-surface">Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Message or Prayer Request
                </span>
                <textarea
                  rows="4"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share how our pastoral team can pray with you or assist..."
                  className="rounded border border-outline bg-surface px-3 py-2 text-on-surface font-body text-body-md focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>
              <button
                type="submit"
                className="self-start inline-flex items-center justify-center px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
