import { OperatingNotes } from "../OperatingNotes";
import { confirmedOfferings } from '../confirmed-offerings';
import ScopeExample from '../ScopeExample';
import Image from 'next/image';
import { serviceEditorial } from '../editorial';
import deliveryDetails from '../delivery-details.json';
import acceptanceReviews from '../acceptance-reviews.json';
import '../directory.css';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header, Footer, CTA, JsonLd } from '../../components';
import { fleetServices } from '../../fleet-data';
import { site } from '../../data';
import { LaneVisual } from '../../lane-visual';

const base = `https://${site.domain.toLowerCase()}`;

const reviews: Readonly<Record<string, {
  heading: string;
  check: string;
  handoff: string;
  question: string;
  answer: string;
}>> = acceptanceReviews;

const laneTags: Record<string, readonly string[]> = {
  'next-js-application-development': ['Next.js', 'App Router', 'TypeScript'],
  'react-frontend-development': ['React', 'Design system', 'Accessibility'],
  'node-js-api-development': ['Node.js', 'API contracts', 'SQL'],
  'shopify-theme-development': ['Liquid', 'Theme preview', 'Commerce'],
  'wordpress-engineering': ['WordPress', 'Blocks', 'PHP'],
  'qa-automation-engineering': ['Playwright', 'CI', 'Test evidence'],
  'devops-release-support': ['CI/CD', 'Docker', 'Release'],
  'data-pipeline-development': ['Python', 'ETL', 'Validation'],
  'mobile-app-development': ['React Native', 'iOS', 'Android'],
  'legacy-application-maintenance': ['Tests', 'Upgrades', 'Docs'],
};

const offeringGroups: Record<string, string> = {
  teams: 'Engineering teams',
  build: 'Product engineering',
  operate: 'Platform and maintenance',
  integrate: 'Business systems and data',
};

const offeringAudience: Record<string, string> = {
  teams: 'Teams defining roles, onboarding, and review ownership',
  build: 'Product teams with a defined feature and an internal reviewer',
  operate: 'Application owners with a maintenance or platform backlog',
  integrate: 'Teams connecting business systems or preparing data changes',
};

const specialistControls = [
  'Confirm tasks and approval responsibilities with the delivery owner',
  'Use approved examples and record the conditions behind the checks',
  'Route unresolved decisions to the reviewer before release or handoff',
];

const specialistFirstWeek = [
  'Walk through one representative task and agree who reviews it',
  'Confirm the approved inputs, access, and expected handoff',
  'Review the first result and record any open decisions',
];

export function generateStaticParams() {
  return [...fleetServices.map((service) => ({ slug: service.slug })), ...Object.keys(confirmedOfferings).map((slug) => ({ slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const offering = confirmedOfferings[slug];
  if (offering) return { title: offering.title, description: offering.deliverable, alternates: { canonical: `/services/${slug}` }, openGraph: { images: [{ url: offering.photo, alt: offering.alt }] } };
  const service = fleetServices.find((item) => item.slug === slug);
  if (!service) return { title: 'Not found' };
  const url = `${base}/services/${service.slug}`;
  const image = serviceEditorial[service.slug].photo;
  return {
    title: service.title,
    description: service.desc,
    alternates: { canonical: url },
    openGraph: { title: service.title, description: service.desc, url, type: 'website', images: [{ url: `${base}${image.src}`, alt: image.alt }] },
  };
}

const rhythm = [
  ['Brief', 'Write the boundary', 'One representative ticket and the finish condition are written down.'],
  ['Build', 'Ship one slice', 'The developer works inside the approved repository and access boundary.'],
  ['Review', 'Inspect the evidence', 'Your tech lead inspects the diff, tests, and known limitations.'],
  ['Handoff', 'Record the decision', 'The change, decisions, and open questions are recorded for the team.'],
] as const;

export default async function Service({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offering = confirmedOfferings[slug];
  const service = fleetServices.find((item) => item.slug === slug);
  if (!service && !offering) notFound();

  const editorial = service && serviceEditorial[service.slug];
  const details = deliveryDetails[slug as keyof typeof deliveryDetails];
  const review = reviews[slug];
  const title = offering?.editorial?.heading ?? offering?.title ?? service!.title;
  const description = offering?.deliverable ?? service!.desc;
  const sectionNotes = offering?.editorial?.sections ?? [];
  const [scope, evidence, ...examples] = sectionNotes;
  const tags = service ? laneTags[slug] : [offeringGroups[offering.group]];
  const outcomes = service?.outcomes ?? [description];
  const workflow = service?.tasks ?? offering.workflow;
  const controls = service?.controls ?? specialistControls;
  const firstWeek = service?.firstWeek ?? specialistFirstWeek;
  const boundaries = service?.boundaries ?? [offering.owner];
  const faqs = service?.faqs ?? [
    ...(offering.questions ?? [
      { question: 'What should be included in the first example?', answer: `${offering.deliverable} Use fictional or redacted records when scoping the work.` },
      { question: 'Where do exceptions go?', answer: offering.owner },
    ]),
    ...(offering.editorial?.questions ?? []),
  ];
  const groupNeighbors = offering
    ? Object.entries(confirmedOfferings)
      .filter(([candidate, item]) => candidate !== slug && item.group === offering.group)
      .slice(0, 3)
      .map(([candidate, item]) => ({ slug: candidate, title: item.title, desc: item.deliverable, photo: item.photo }))
    : [];
  const related = service
    ? fleetServices.filter((item) => item.slug !== slug).slice(0, 3)
    : groupNeighbors;
  const graph = service ? {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.desc,
    url: `${base}/services/${service.slug}`,
    provider: { '@type': 'Organization', name: site.brand, url: base },
    areaServed: 'Worldwide',
  } : null;

  return (
    <>
      <Header />
      <main id="main-content" className="dx-page dx-service-page">
        {graph && <JsonLd data={graph} />}

        <section className="dx-detail-hero">
          <div className="dx-pagehero-bg" aria-hidden="true" />
          <div className="dx-container dx-detail-grid">
            <div className="service-layout-title" data-service-masthead="engineering-brief" data-long-title={title.length > 48 ? "" : undefined}>
              <div className="dx-breadcrumb"><a href="/">Home</a><span>/</span><a href={offering ? "/services#additional-services" : "/services"}>{offering ? "All services" : "Services"}</a><span>/</span><span>{title}</span></div>
              <p className="dx-eyebrow">Philippines-based engineering support</p>
              <h1>{title}</h1>
            </div>
            <div className="dx-detail-copy">
              <p className="dx-hero-lead">{description}</p>
              <div className="dx-actions">
                <a className="dx-btn" href="/contact-us">{offering ? "Discuss this workflow" : "Scope this lane"} <span aria-hidden="true">↗</span></a>
                <a className="dx-btn dx-btn--ghost" href="/services">Compare all services</a>
              </div>
              <div className="sp-hero-tags">
                {tags?.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
            <figure className="dx-detail-visual" data-tilt data-tilt-strength="4">
              <div className="dx-lane-thumb dev-photo">
                {editorial ? (
                  <img src={editorial.photo.src} alt={editorial.photo.alt} width="1200" height="800" fetchPriority="high" />
                ) : (
                  <Image src={offering.photo} alt={offering.alt} fill priority sizes="(max-width: 800px) 90vw, 46vw" />
                )}
              </div>
              <figcaption>{service ? `${outcomes[0]} · ${outcomes[1]}` : offeringGroups[offering.group]}</figcaption>
            </figure>
          </div>
        </section>

        <section className="sp-snapshot" aria-label="Lane snapshot">
          <div className="dx-container sp-snapshot-grid">
            <article><span>Best fit</span><strong>{service?.audience ?? offeringAudience[offering.group]}</strong></article>
            <article><span>First outcome</span><strong>{outcomes[0]}</strong></article>
            <article><span>Review owner</span><strong>{offering ? "Your designated reviewer keeps approval" : "Your tech lead keeps merge approval"}</strong></article>
            <article><span>Access</span><strong>Named accounts, scoped permissions</strong></article>
          </div>
        </section>

        <nav className="dx-service-nav" aria-label="On this page">
          <div className="dx-container">
            <a href="#overview">Overview</a>
            <a href="#lane">Inside the lane</a>
            <a href="#rhythm">Workflow</a>
            <a href="#controls">Controls</a>
            <a href="#tech-handoff">Handoff</a>
            <a href="#review-checklist">Review checklist</a>
            <a href="#working-example">Worked example</a>
            <a href="#questions">Questions</a>
            <a href="#related">Related</a>
            <a className="dx-service-nav-cta" href="/contact-us">Scope this lane ↗</a>
          </div>
        </nav>

        <section className="dx-container sp-intro" id="overview">
          <div data-reveal>
            <p className="dx-eyebrow">The operating lane</p>
            <h2>A bounded change with a named reviewer.</h2>
          </div>
          <div className="sp-intro-copy" data-reveal>
            <p>
              Backlogs become difficult to move when ownership, inputs, review time, and approval
              boundaries remain implicit. This lane makes those parts visible before capacity is added.
            </p>
            <p>
              The developer works inside your tools, records assumptions, and returns a reviewable
              change. Your team keeps product priority, architecture, sensitive access, and production
              approval.
            </p>
            {scope && <p>{scope.paragraphs[0]}</p>}
            <div className="sp-keep">
              <span>Product priority</span>
              <span>Architecture</span>
              <span>Sensitive access</span>
              <span>Production approval</span>
            </div>
          </div>
        </section>

        <section className="sp-lane" id="lane">
          {offering && <span id="offering-scope" className="service-legacy-anchor" />}
          <div className="dx-container">
            <div className="dx-head" data-reveal>
              <div><p className="dx-eyebrow">Inside the lane</p><h2>What the work actually includes.</h2></div>
              <p>Each part is written down before the first ticket so the review boundary is not left to interpretation.</p>
            </div>
            <div className="sp-lane-grid">
              <article className="sp-card" data-reveal>
                <span>Inputs</span>
                <h3>{scope?.heading ?? "What we need to begin"}</h3>
                {service ? <ul>{service.inputs.map((item) => <li key={item}>{item}</li>)}</ul> : (
                  <ul>{scope?.paragraphs.slice(1).map((paragraph) => <li key={paragraph}>{paragraph}</li>)}</ul>
                )}
              </article>
              <article className="sp-card sp-card--dark" data-reveal>
                <span>Outcomes</span>
                <h3>{evidence?.heading ?? "What the first slice returns"}</h3>
                <ul>{(service ? outcomes : [description, ...(evidence?.paragraphs ?? [])]).map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article className="sp-card" data-reveal>
                <span>Responsibilities</span>
                <h3>What the developer owns</h3>
                <ul>{workflow.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            </div>
          </div>
        </section>

        <section className="sp-rhythm" id="rhythm">
          <div className="dx-container sp-rhythm-grid">
            <div data-reveal>
              <p className="dx-eyebrow dx-eyebrow--light">A practical workflow</p>
              <h2>One lane. One reviewer. Reviewable evidence.</h2>
              <p>
                The engagement begins with a bounded result and a representative task. The developer
                works in your approved tools, records assumptions, and prepares a reviewable change.
              </p>
              <ul className="dx-review-checks">
                {controls.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="sp-timeline" data-reveal>
              {rhythm.map(([label, title, body]) => (
                <article key={label}>
                  <span>{label}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="dx-container sp-controls" id="controls">
          <div className="sp-controls-grid">
            <article className="sp-panel sp-panel--blue" data-reveal>
              <p className="dx-eyebrow">Quality controls</p>
              <h2>How the work is checked.</h2>
              <ul>{controls.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article className="sp-panel" data-reveal>
              <p className="dx-eyebrow">Your first week</p>
              <h2>A small batch, then a decision.</h2>
              <ol>{firstWeek.map((item, index) => <li key={item}><b>{String(index + 1).padStart(2, '0')}</b><span>{item}</span></li>)}</ol>
            </article>
          </div>
        </section>

        <section className="dx-container sp-boundaries">
          <div className="sp-boundary-card" data-reveal>
            <div>
              <p className="dx-eyebrow dx-eyebrow--light">Proof boundaries</p>
              <h2>What this lane does not promise.</h2>
              <p>A focused test or successful review is not a guarantee of reliability, security, or business outcomes.</p>
            </div>
            <ul>{boundaries.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        <section className="dx-container dev-handoff" id="tech-handoff">
          {offering && <span id="offering-handoff" className="service-legacy-anchor" />}
          <h2>{editorial ? editorial.title : "The handoff your team can review"}</h2>
          <p>{editorial ? editorial.handoff : description}</p>
          <p data-delivery-scenario="">{details.scenario}</p>
          <p data-delivery-handoff="">{details.handoff}</p>
          {offering && <><h3>Who owns the decision</h3><p>{offering.owner}</p></>}
          <aside className="dev-acceptance-review" id="review-checklist" aria-labelledby="acceptance-review-heading" data-dev-review="">
            <h3 id="acceptance-review-heading">{review.heading}</h3>
            <p>{review.check}</p>
            <p>{review.handoff}</p>
          </aside>
          <a className="dx-btn" href="/contact-us">Review your delivery lane</a>
        </section>
        {offering ? (
          <section id="working-example" className="dx-container dev-handoff">
            <span id="offering-example" className="service-legacy-anchor" />
            <h2>How a real exception reaches the right owner</h2>
            <p>{offering.example}</p>
            {examples.map(({ heading, paragraphs }) => (
              <div key={heading}>
                <h3>{heading}</h3>
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            ))}
            <ScopeExample id={title} />
          </section>
        ) : (
          <OperatingNotes slug={slug} className="dx-container dev-handoff" />
        )}
        <section className="dx-container sp-faq dev-faq" id="questions">
          {offering && <span id="offering-faq" className="service-legacy-anchor" />}
          <div className="sp-faq-grid">
            <div data-reveal>
              <p className="dx-eyebrow">Questions teams ask</p>
              <h2>Before you commit to the lane.</h2>
              <p>Bring a representative ticket and the reviewer's name. That is enough to have a useful first conversation.</p>
              <a className="dx-link" href="/contact-us">Talk through the lane ↗</a>
            </div>
            <div className="sp-faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
              <details data-delivery-faq="">
                <summary>{details.question}</summary>
                <p>{details.answer}</p>
              </details>
              <details data-dev-review-faq="">
                <summary>{review.question}</summary>
                <p>{review.answer}</p>
              </details>
            </div>
          </div>
        </section>

        <section className="dx-container sp-related" id="related">
          <div className="dx-head" data-reveal>
            <div><p className="dx-eyebrow">Adjacent capacity</p><h2>Related services.</h2></div>
            <p>Add a neighboring lane only after the first one is dependable.</p>
          </div>
          <div className="sp-related-grid">
            {related.map((item) => (
              <a className="sp-related-card" href={`/services/${item.slug}`} key={item.slug} data-reveal>
                <div className="sp-related-thumb">
                  {'photo' in item ? <Image src={item.photo} alt="" fill sizes="(max-width: 760px) 90vw, 30vw" /> : <LaneVisual slug={item.slug} />}
                </div>
                <div><h3>{item.title}</h3><p>{item.desc}</p><span>Open the lane ↗</span></div>
              </a>
            ))}
          </div>
        </section>

        {offering ? (
          <CTA
            title="Plan the first handoff"
            description="Bring a representative task, its approved source and the name of the reviewer."
            contactLabel="Schedule a consultation"
            servicesLabel="Compare all services"
          />
        ) : <CTA servicesLabel="Compare all services" />}
      </main>
      <Footer />
    </>
  );
}
