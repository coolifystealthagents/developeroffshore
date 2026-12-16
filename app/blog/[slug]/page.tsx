import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { Header, Footer, JsonLd } from '../../components';
import { blogPosts, site, type BlogPost } from '../../data';
import { articleThumbnail } from '../../article-thumbnails';
import { compactSeoDescription, compactSeoTitle } from '../../seo-metadata';
import { ArticleToc } from '../../article-toc';
import Oct22MobileToc from '../../oct22-mobile-toc';
import { articleExtras } from '../../offshore-development-center-extra';

const baseUrl = 'https://developeroffshore.com';
const headingId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const publicationDateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

function formatPublicationDate(value: string) {
  return publicationDateFormatter.format(new Date(`${value}T00:00:00Z`));
}

function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const href = match[2];
    parts.push(<a key={`inline-${key++}`} href={href}>{match[1]}</a>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

type ArticleFaq = { question: string; answer: string };
type ArticleBannerData = { label: string; href: string; note: string; cta?: string };
type ArticleSection = NonNullable<BlogPost['sections']>[number] & { faqs?: ArticleFaq[] };
type ArticlePost = Omit<BlogPost, 'sections'> & {
  intro?: string[];
  banners?: ArticleBannerData[];
  sections?: ArticleSection[];
};

function withArticleExtras(post: BlogPost): ArticlePost {
  const extra = articleExtras[post.slug];
  if (!extra) return post as ArticlePost;
  return {
    ...post,
    intro: extra.intro,
    banners: extra.banners,
    sections: post.sections?.map((section) => ({
      ...section,
      faqs: extra.sectionFaqs?.[section.heading] ?? (section as ArticleSection).faqs,
    })),
  };
}

const defaultBanners = [
  {
    label: 'Check the provider before you choose a candidate',
    href: '/blog/developer-offshore-staffing-provider-questions',
    note: 'Use one question set for screening, management, access, and replacement. Keep the answers beside the candidate scorecard.',
  },
  {
    label: 'Plan a reporting and QA role',
    href: '/services/qa-automation-engineering',
    note: 'See the work a Philippines-based QA specialist can own. Your team keeps release decisions and accepted risk.',
  },
  {
    label: 'Talk through the role',
    href: '/contact-us',
    note: 'Share the stack, first outcome, schedule, and review owner. A staffing specialist can use that detail to discuss candidate fit.',
  },
] as const;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  const url = `${baseUrl}/blog/${post.slug}`;
  const thumbnail = articleThumbnail('blog', post.slug, post.title);
  return {
    title: { absolute: compactSeoTitle(post.title) },
    description: compactSeoDescription(post.excerpt),
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: 'article',
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: [{ url: `${baseUrl}${thumbnail.src}`, alt: thumbnail.alt }],
    },
  };
}

function ArticleBanner({ index, post }: { index: number; post: ArticlePost }) {
  const custom = post.relatedLinks?.[index === 2 ? post.relatedLinks.length - 1 : index];
  const banner = post.banners?.[index] ?? (custom
    ? { label: custom.label, href: custom.href, note: custom.note }
    : defaultBanners[index]);
  return (
    <aside className="article-banner" data-banner-position={index + 1} data-article-banner="true" aria-label={`Article next step ${index + 1}`}>
      <span>Developer Offshore guide</span>
      <div>
        <strong>{banner.label}</strong>
        <p className="article-banner-note">{banner.note}</p>
      </div>
      <a className="article-banner-cta" data-banner-cta="true" href={banner.href}>{'cta' in banner && banner.cta ? banner.cta : 'Open guide'}</a>
    </aside>
  );
}

function AssessmentTable({ post }: { post: BlogPost }) {
  if (!post.table) return null;
  return (
    <section className="article-panel" aria-labelledby="assessment-table-title">
      <h2 id="assessment-table-title">{post.table.title}</h2>
      <p className="table-cue">Scroll sideways to read every column on a small screen.</p>
      <div className="article-table-wrap" tabIndex={0} aria-label={`${post.table.title}, horizontally scrollable`}>
        <table>
          <thead>
            <tr>{post.table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
          </thead>
          <tbody>
            {post.table.rows.map((row) => (
              <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ScoreChart({ post }: { post: BlogPost }) {
  const chart = post.chart;
  if (!chart) return null;
  const barX = 188;
  const barWidth = 520;
  return (
    <figure className="article-figure" aria-labelledby="score-chart-title">
      <h2 id="score-chart-title">{chart.title}</h2>
      <div className="chart-legend" aria-label="Chart legend">
        {chart.categories.map((category) => <span key={category.label}><i style={{ background: category.color }} />{category.label}</span>)}
      </div>
      <div className="svg-scroll" tabIndex={0} aria-label={`${chart.title}, horizontally scrollable`}>
        <svg className="score-chart" viewBox="0 0 760 390" role="img" aria-labelledby="score-chart-svg-title score-chart-svg-desc">
          <title id="score-chart-svg-title">{chart.title}</title>
          <desc id="score-chart-svg-desc">Stacked horizontal bars show {chart.categories.map((category) => category.label).join(', ')} for each review point. Each bar totals 100 percent.</desc>
          {[0, 25, 50, 75, 100].map((tick) => (
            <g key={tick}>
              <line x1={barX + (tick / 100) * barWidth} x2={barX + (tick / 100) * barWidth} y1="36" y2="342" stroke="#cbd5e1" strokeDasharray="4 6" />
              <text x={barX + (tick / 100) * barWidth} y="24" textAnchor="middle">{tick}%</text>
            </g>
          ))}
          {chart.rows.map((row, rowIndex) => {
            let running = 0;
            const y = 58 + rowIndex * 60;
            return (
              <g key={row.label}>
                <text x="8" y={y + 24} className="role-label">{row.label}</text>
                {row.values.map((value, valueIndex) => {
                  const x = barX + (running / 100) * barWidth;
                  const width = (value / 100) * barWidth;
                  running += value;
                  return (
                    <g key={`${row.label}-${chart.categories[valueIndex].label}`}>
                      <rect x={x} y={y} width={width} height="38" rx="3" fill={chart.categories[valueIndex].color} />
                      <text x={x + width / 2} y={y + 25} textAnchor="middle" className="bar-value">{value}%</text>
                    </g>
                  );
                })}
              </g>
            );
          })}
          <text x="448" y="374" textAnchor="middle" className="axis-label">{chart.axisLabel ?? 'Share of total candidate score (percentage points)'}</text>
        </svg>
      </div>
      <figcaption>{chart.method}</figcaption>
    </figure>
  );
}

function WorkSampleGraphic({ post }: { post: BlogPost }) {
  const graphic = post.graphic;
  if (!graphic) return null;
  return (
    <figure className="article-figure" aria-labelledby="work-sample-graphic-title">
      <h2 id="work-sample-graphic-title">{graphic.title}</h2>
      <div className="svg-scroll" tabIndex={0} aria-label={`${graphic.title}, horizontally scrollable`}>
        <svg className="process-graphic" viewBox="0 0 920 220" role="img" aria-labelledby="process-title process-desc">
          <title id="process-title">{graphic.title}</title>
          <desc id="process-desc">A five-step path moves through {graphic.steps.map((step) => step.title).join(', ')}.</desc>
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#0f8f73" />
            </marker>
          </defs>
          {graphic.steps.map((step, index) => {
            const x = 8 + index * 182;
            return (
              <g key={step.title}>
                {index < graphic.steps.length - 1 ? <line x1={x + 156} y1="86" x2={x + 178} y2="86" stroke="#0f8f73" strokeWidth="3" markerEnd="url(#arrow)" /> : null}
                <rect x={x} y="26" width="156" height="122" rx="16" fill={index % 2 ? '#eff6ff' : '#ecfdf5'} stroke={index % 2 ? '#2563eb' : '#0f8f73'} strokeWidth="2" />
                <text x={x + 78} y="58" textAnchor="middle" className="step-title">{step.title}</text>
                <text x={x + 78} y="88" textAnchor="middle" className="step-number">{index + 1}</text>
              </g>
            );
          })}
          <text x="460" y="194" textAnchor="middle" className="axis-label">{graphic.axisLabel ?? 'One consistent path for every candidate in the same opening'}</text>
        </svg>
      </div>
      <ol className="graphic-notes">
        {graphic.steps.map((step) => <li key={step.title}><strong>{step.title}:</strong> {step.note}</li>)}
      </ol>
    </figure>
  );
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = blogPosts.find((item) => item.slug === slug);
  if (!found) notFound();
  const post = withArticleExtras(found);

  const articleUrl = `${baseUrl}/blog/${post.slug}`;
  const thumbnail = articleThumbnail('blog', post.slug, post.title);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: { '@type': 'Organization', name: site.brand, url: baseUrl },
    publisher: { '@type': 'Organization', name: site.brand, url: baseUrl },
    image: `${baseUrl}${thumbnail.src}`,
    citation: post.sources?.map((source) => source.url),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: articleUrl },
    ],
  };
  const faqSchema = post.faqs?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  } : null;
  const fullArticle = Boolean(post.sections?.length);
  const firstSections = post.sections?.slice(0, 2) ?? [];
  const roleSections = post.sections?.slice(2, 4) ?? [];
  const securitySections = post.sections?.slice(4, 6) ?? [];
  const finalSections = post.sections?.slice(6) ?? [];
  const sectionToc = post.sections?.length ? post.sections.map((section) => ({ id: headingId(section.heading), label: section.heading, level: 2 as const })) : [
    { id: 'start-with-a-defined-role', label: 'Start with a defined role' },
    { id: 'use-real-examples-safely', label: 'Use real examples safely' },
    { id: 'limit-access-and-name-the-handoff-owner', label: 'Limit access and name the handoff owner' },
  ];
  const tocForSections = (sections: ArticleSection[]) => sections.flatMap((section) => [
    { id: headingId(section.heading), label: section.heading, level: 2 as const },
    ...(section.faqs ?? []).map((faq) => ({ id: headingId(faq.question), label: faq.question, level: 3 as const })),
  ]);
  const toc = fullArticle ? [
    { id: 'key-takeaways', label: 'Key takeaways', level: 2 as const },
    ...tocForSections(firstSections),
    ...(post.table ? [{ id: 'assessment-table-title', label: post.table.title, level: 2 as const }] : []),
    ...tocForSections(roleSections),
    ...(post.chart ? [{ id: 'score-chart-title', label: post.chart.title, level: 2 as const }] : []),
    ...tocForSections(securitySections),
    ...tocForSections(finalSections),
    ...(post.graphic ? [{ id: 'work-sample-graphic-title', label: post.graphic.title, level: 2 as const }] : []),
    ...(post.modules?.map((module) => ({ id: headingId(module.title), label: module.title, level: 2 as const })) ?? []),
    ...(post.script ? [{ id: headingId(post.script.title), label: post.script.title, level: 2 as const }] : []),
    ...(post.relatedLinks?.length ? [{ id: 'use-the-assessment-in-your-hiring-plan', label: 'Use the assessment in your hiring plan', level: 2 as const }] : []),
    ...(post.faqs?.length ? [
      { id: 'assessment-questions', label: 'Assessment questions', level: 2 as const },
      ...post.faqs.map((faq) => ({ id: headingId(faq.question), label: faq.question, level: 3 as const })),
    ] : []),
  ] : sectionToc;

  const renderSections = (sections: ArticleSection[]) => sections.map((section) => (
    <section className="article-panel" key={section.heading}>
      <h2 id={headingId(section.heading)}>{section.heading}</h2>
      {section.body.map((paragraph) => <p key={paragraph}>{renderInline(paragraph)}</p>)}
      {section.bullets?.length ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
      {section.faqs?.length ? section.faqs.map((faq) => (
        <div className="faq-block" key={faq.question}>
          <h3 id={headingId(faq.question)}>{faq.question}</h3>
          {faq.answer.split(/\n\n+/).map((para, index) => <p key={index}>{renderInline(para)}</p>)}
        </div>
      )) : null}
    </section>
  ));

  return (
    <>
      <Header />
      <main id="main-content" className="article-page">
        <article className="container article-shell" data-article-revision={post.revision || 'legacy-article'}>
          <Oct22MobileToc items={toc} />
          <JsonLd data={articleSchema} />
          <JsonLd data={breadcrumbSchema} />
          {faqSchema ? <JsonLd data={faqSchema} /> : null}
          <header className="article-header">
            <div className="article-hero">
              <div className="article-hero-copy">
                <p className="eyebrow">{site.brand} guide</p>
                <h1>{post.title}</h1>
                {post.datePublished ? <p className="article-date">Published <time dateTime={post.datePublished}>{formatPublicationDate(post.datePublished)}</time></p> : null}
                <p className="lead">{post.excerpt}</p>
              </div>
              <img className="article-featured-image" src={thumbnail.src} alt={thumbnail.alt} width={thumbnail.width} height={thumbnail.height}/>
            </div>
          </header>
          <div className="article-layout">
            <div className="article-content">
          {fullArticle ? (
            <>
              {post.intro?.length ? (
                <section className="article-panel article-intro" id="article-intro">
                  {post.intro.map((paragraph) => <p key={paragraph}>{renderInline(paragraph)}</p>)}
                </section>
              ) : null}
              <section className="article-panel takeaways">
                <h2 id="key-takeaways">Key takeaways</h2>
                <ul>{post.keyTakeaways?.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
              <ArticleBanner index={0} post={post} />
              {renderSections(firstSections)}
              <AssessmentTable post={post} />
              {renderSections(roleSections)}
              <ScoreChart post={post} />
              <ArticleBanner index={1} post={post} />
              {renderSections(securitySections)}
              {post.quote ? (
                <figure className="expert-quote">
                  <blockquote>“{post.quote.text}”</blockquote>
                  <figcaption>
                    <strong>{post.quote.by}</strong>, {post.quote.role}. <a href={post.quote.sourceUrl}>Read the source</a>.
                  </figcaption>
                </figure>
              ) : null}
              {renderSections(finalSections)}
              <WorkSampleGraphic post={post} />
              {post.modules?.map((module) => (
                <section className="article-panel" id={headingId(module.title)} key={module.title}>
                  <h2>{module.title}</h2>
                  <div className="score-table">{module.rows.map((row) => <div className="score-row" key={row.label}><strong>{row.label}</strong><span>{row.value}</span></div>)}</div>
                </section>
              ))}
              {post.script ? <section className="article-panel script-box" id={headingId(post.script.title)}><h2>{post.script.title}</h2>{post.script.lines.map((line) => <blockquote key={line}>{line}</blockquote>)}</section> : null}
              {post.relatedLinks?.length ? (
                <section className="article-panel related-guides" id="use-the-assessment-in-your-hiring-plan">
                  <h2>Use the assessment in your hiring plan</h2>
                  <div>{post.relatedLinks.map((link) => <a href={link.href} key={link.href}><strong>{link.label}</strong></a>)}</div>
                </section>
              ) : null}
              {post.faqs?.length ? (
                <section className="article-panel" id="assessment-questions">
                  <h2>Questions about assessing Philippine developers</h2>
                  {post.faqs.map((faq) => <div className="faq-block" key={faq.question}><h3 id={headingId(faq.question)}>{faq.question}</h3><p>{faq.answer}</p></div>)}
                </section>
              ) : null}
              <ArticleBanner index={2} post={post} />
              {post.sources?.length ? (
                <section className="article-panel sources-card" id="article-sources">
                  <h2>References</h2>
                  <ol>{post.sources.map((source) => <li key={source.url}><a href={source.url}>{source.name}</a>{source.note ? `: ${source.note}` : ''}</li>)}</ol>
                </section>
              ) : null}
            </>
          ) : (
            <>
              <section className="article-panel">
                <h2 id="start-with-a-defined-role">Start with a defined role</h2>
                <p>Write down the work, tools, schedule, and expected result before candidate matching begins. Keep business judgment and final technical approval with a named manager.</p>
                <h2 id="use-real-examples-safely">Use real examples safely</h2>
                <p>Use redacted examples and a sandbox to explain what good work looks like. Review the first output together and update the written process when an exception appears.</p>
                <h2 id="limit-access-and-name-the-handoff-owner">Limit access and name the handoff owner</h2>
                <p>Give only the access needed for the role and use named accounts where possible. Write down which questions must be escalated and who receives them.</p>
              </section>
              <ArticleBanner index={0} post={post} />
              <ArticleBanner index={1} post={post} />
              <ArticleBanner index={2} post={post} />
            </>
          )}
            </div>
            <aside className="article-sidebar" aria-label="Article navigation and next action">
              <ArticleToc items={toc} titleId="blog-toc-title" />
              <div className="article-sidebar-action"><h3>Plan your offshore team</h3><p>Bring the workflow, first outcome, and review owner to a focused staffing conversation.</p><a className="article-sidebar-cta" href="/contact-us">Contact Us</a><a className="article-sidebar-cta" href="/services/next-js-application-development">Next.js services</a></div>
            </aside>
          </div>
        <p className='article-source-note'><a href="https://www.ilo.org/global/topics/non-standard-employment/WCMS_534825/lang--en/index.htm" target="_blank" rel="noopener noreferrer">International Labour Organization guidance on remote work arrangements</a> reinforces why remote role briefs should document expectations, communication rhythms, and accountable handoffs.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
