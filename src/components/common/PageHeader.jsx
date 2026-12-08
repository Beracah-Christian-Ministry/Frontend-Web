export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="bg-surface-card border-b border-outline">
      <div className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="max-w-3xl flex flex-col gap-gutter-sm">
          {eyebrow && (
            <span className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-tint text-primary font-label text-label-md">
              {eyebrow}
            </span>
          )}
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {title}
          </h1>
          {description && (
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
