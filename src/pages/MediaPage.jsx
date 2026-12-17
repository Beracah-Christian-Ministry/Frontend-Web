import { useState } from 'react';
import { CONTACT_INFO } from '../data/ministryData';
import { Reveal, StaggerGrid, StaggerItem } from '../components/common/Reveal';

const MEDIA_FILTERS = ['All', 'Sermon', 'Worship', 'Teaching'];

const MEDIA_VIDEOS = [
  {
    id: 'renewed-strength',
    type: 'Sermon',
    image: '/images/hero-sanctuary.jpg',
    alt: 'Sermon: Renewed Strength in Waiting',
    meta: 'Sermon · Isaiah 40:28–31',
    title: 'Renewed Strength in Waiting',
    details: 'Rev. Dr. Johnson Udayakumar · 42 min',
    category: 'Sunday Message',
    ctaLabel: 'Watch on YouTube',
    href: CONTACT_INFO.youtubeUrl,
  },
  {
    id: 'sanctuary-worship',
    type: 'Worship',
    image: '/images/thanksgiving-youth.jpg',
    alt: 'Worship session: Soar on Wings Like Eagles',
    meta: 'Worship · Live Recording',
    title: 'Live Sanctuary Worship Session',
    details: 'Beracah Worship Team · Praise & Adoration · 28 min',
    category: 'Worship',
    ctaLabel: 'Listen / Watch',
    href: CONTACT_INFO.youtubeUrl,
  },
  {
    id: 'shepherding-families',
    type: 'Teaching',
    image: '/images/courtyard.jpg',
    alt: 'Leadership message: Shepherding with Grace',
    meta: 'Teaching · Leadership Series',
    title: 'Shepherding Families in Grace',
    details: 'Pastors & Leaders Series · 36 min',
    category: 'Video Teaching',
    ctaLabel: 'Watch on YouTube',
    href: CONTACT_INFO.youtubeUrl,
  },
];

const PHOTO_HIGHLIGHTS = [
  {
    src: '/images/thanksgiving-youth.jpg',
    alt: "Children's Sunday school class",
    caption: 'Children’s Ministry Sunday Class',
  },
  {
    src: '/images/courtyard.jpg',
    alt: 'Youth fellowship evening',
    caption: 'Friday Youth Fellowship',
  },
  {
    src: '/images/meal-outreach.jpg',
    alt: 'Community outreach meal distribution',
    caption: 'Community Outreach & Bibles',
  },
];

export default function MediaPage() {
  const [activeType, setActiveType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVideos = MEDIA_VIDEOS.filter((video) => {
    const matchesType = activeType === 'All' || video.type === activeType;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      video.title.toLowerCase().includes(q) ||
      video.details.toLowerCase().includes(q) ||
      video.meta.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  return (
    <>
      {/* 1. Featured Sermon / Message Hero */}
      <section className="bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <Reveal className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              Latest Message · Isaiah 40 Series
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Sermons, Worship &amp; Media
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Watch Sunday messages, listen to live worship recordings, and browse photo highlights from Beracah Prayer House.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href={CONTACT_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
              >
                <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
                  smart_display
                </span>
                <span>Watch on YouTube</span>
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-surface-card text-primary border border-outline font-label text-label-lg hover:bg-surface-low transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  public
                </span>
                <span>Follow on Facebook</span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-outline relative">
              <img
                src="/images/hero-sanctuary.jpg"
                alt="Beracah Prayer House sanctuary"
                className="w-full aspect-video object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Sermons / Worship / Videos Grid with Search & Filter */}
      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-secondary">Archive</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Messages &amp; Worship Videos
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sermons or topics..."
              aria-label="Search sermons or topics"
              className="rounded border border-outline bg-surface-card px-3 py-2 text-on-surface font-body text-body-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Filter media">
              {MEDIA_FILTERS.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setActiveType(type)}
                  className={
                    activeType === type
                      ? 'px-3.5 py-2 rounded bg-primary text-on-primary font-label text-label-sm transition-colors'
                      : 'px-3.5 py-2 rounded bg-surface-card text-on-surface-muted border border-outline hover:border-primary font-label text-label-sm transition-colors'
                  }
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {filteredVideos.map((video) => (
            <StaggerItem key={video.id} className="h-full">
              <article className="h-full bg-surface-card border border-outline rounded-md overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md">
                <div>
                  <img
                    src={video.image}
                    alt={video.alt}
                    className="w-full aspect-video object-cover"
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-md text-secondary">{video.meta}</span>
                    <h3 className="font-headline text-title-lg text-on-surface">{video.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-muted">{video.details}</p>
                  </div>
                </div>
                <footer className="px-gutter-lg py-gutter-md border-t border-outline flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface-muted">
                    {video.category}
                  </span>
                  <a
                    href={video.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-md text-primary hover:underline"
                  >
                    {video.ctaLabel}
                  </a>
                </footer>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 3. Photo Highlights */}
      <section className="bg-surface-low border-t border-outline py-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-secondary">Gallery</span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Ministry Photo Highlights
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {PHOTO_HIGHLIGHTS.map((photo) => (
              <figure
                key={photo.caption}
                className="bg-surface-card border border-outline rounded-md overflow-hidden"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full aspect-video object-cover"
                />
                <figcaption className="p-gutter-md font-body text-body-sm text-on-surface-muted">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
