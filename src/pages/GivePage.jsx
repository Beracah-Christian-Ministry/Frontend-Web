import PageHeader from '../components/common/PageHeader';

const GIVING_FUNDS = [
  {
    title: 'Tithes & General Offering',
    description: 'Supports weekly worship services, Beracah Prayer House operations, and pastoral care.',
  },
  {
    title: 'Ministry Support',
    description: 'Equips Children’s Ministry, Youth Ministry, and Pastors & Leaders Fellowship.',
  },
  {
    title: 'Missions & Outreach Support',
    description: 'Funds Bible distribution, rural evangelism, and family care hampers.',
  },
];

export default function GivePage() {
  return (
    <>
      <PageHeader
        eyebrow="Give / Support"
        title="Partner in the Gospel"
        description="Your faithful generosity enables Beracah Christian Ministry to serve families, equip leaders, and reach communities."
      />

      <section className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          {GIVING_FUNDS.map((fund) => (
            <article key={fund.title} className="bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-title-lg text-on-surface">{fund.title}</h2>
              <p className="font-body text-body-md text-on-surface-muted">{fund.description}</p>
            </article>
          ))}
        </div>

        <div className="lg:col-span-5 bg-surface-card border border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-md self-start">
          <h2 className="font-headline text-headline-md text-on-surface">Bank Transfer Details</h2>
          <div className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted">
            <p>
              <strong className="text-on-surface">Account Name:</strong> Beracah Christian Ministry
            </p>
            <p>
              <strong className="text-on-surface">Bank:</strong> Commercial Bank of Ceylon
            </p>
            <p>
              <strong className="text-on-surface">Branch:</strong> Nawala
            </p>
            <p className="font-mono text-mono-md text-primary">Account No: 1000 4582 9104</p>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted pt-gutter-sm border-t border-outline">
            Please include your name and fund (Offering / Ministry / Missions) as the transfer reference.
          </p>
        </div>
      </section>
    </>
  );
}
