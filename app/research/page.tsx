import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { Header, Footer, PageHero } from '../components';
import { compareNewestBatchFirst, researchPosts } from '../fleet-data';
import { site } from '../data';

export const metadata: Metadata = {
  title: { absolute: `Software Development Research | ${site.brand}` },
  description: 'Original research and source-backed analysis for planning Philippines-based software development.',
  alternates: { canonical: 'https://developeroffshore.com/research' },
};

const visibleDate = (date: string) => new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

function clusterFor(title: string) {
  const value = title.toLowerCase();
  if (/hiring|onboard|access|contract|scope|review|role/.test(value)) return 'Hiring and review controls';
  if (/quality|test|defect|incident|alert|performance|reliab|flak/.test(value)) return 'Delivery signals';
  return 'Maintenance and workflow';
}

export default function Research() {
  const posts = [...researchPosts].sort((a, b) => compareNewestBatchFirst(a, b, a.published, b.published));
  const featured = posts.slice(0, 9);
  const archive = posts.slice(9);
  const clusters = Array.from(new Set(archive.map((post) => clusterFor(post.title))));

  if (!posts.length) return <><Header/><main><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/software-development-onboarding-prior-experience-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(10, 16, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/software-development-onboarding-prior-experience-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Sora, Inter, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Developer hiring: 77.3% cite over 4 years of prior experience</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/software-development-teams-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(10, 16, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/software-development-teams-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Sora, Inter, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Software development teams: 70.5% of developers rate teamwork extremely important</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/how-to-compare-offshore-software-development-roles-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(10, 16, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/how-to-compare-offshore-software-development-roles-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Sora, Inter, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">How to compare offshore software development roles</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/managing-offshore-development-teams\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(10, 16, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/managing-offshore-development-teams.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Sora, Inter, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Software team management: What slows down code review?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div style={{maxWidth:1080,margin:"0 auto",padding:"60px 5% 0"}}><h1 style={{fontSize:"clamp(34px,5vw,56px)",lineHeight:1.17}}>Research</h1><p style={{marginTop:18,fontSize:18,lineHeight:1.6}}>We checked 16 job ads in the US. We found “Git” in 4 and “testing” in 4. Here is what those words can tell us about the work.</p></div><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/offshore-developer-productivity-tool\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(10, 16, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/offshore-developer-productivity-tool.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Sora, Inter, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which tools appear in remote developer jobs?</strong><span>Read the study &rarr;</span></span></a></div>"}} /></main><Footer/></>;
return (
    <>
      <Header />
      <main id="main-content" className="dx-page"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/managing-offshore-development-teams\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(10, 16, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/managing-offshore-development-teams.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Sora, Inter, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Software team management: What slows down code review?</strong><span>Read the study &rarr;</span></span></a></div>"}}/>
        <PageHero
          eyebrow="Research library"
          title={<>Research for better delivery decisions.</>}
          lead="Use these reports to examine evidence, review boundaries, and handoff risks before assigning software work to a Philippines-based team."
          breadcrumb={<><a href="/">Home</a><span>/</span><span>Research</span></>}
          actions={<a className="dx-btn dx-btn--ghost" href="/blog">Read the practical guides ↗</a>}
          media={
            <div className="dx-service-summary" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, padding: 18 }}>
              {[
                ['Defined', 'Research questions'],
                ['Named', 'Evidence sources'],
                ['Explicit', 'Limitations'],
              ].map(([strong, span]) => (
                <div key={strong} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 16px', border: '1px solid var(--dx-line)', borderRadius: 8, background: '#fff' }}>
                  <strong style={{ color: 'var(--dx-blue)', fontFamily: 'var(--dx-display)', fontSize: 18, minWidth: 78 }}>{strong}</strong>
                  <span style={{ color: '#5f7087', fontSize: 11 }}>{span}</span>
                </div>
              ))}
            </div>
          }
        /><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/software-development-onboarding-prior-experience-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(10, 16, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/software-development-onboarding-prior-experience-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Sora, Inter, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Developer hiring: 77.3% cite over 4 years of prior experience</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/offshore-developer-productivity-tool\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(10, 16, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/offshore-developer-productivity-tool.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Sora, Inter, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which tools appear in remote developer jobs?</strong><span>Read the study &rarr;</span></span></a></div>"}} />

        <section className="dx-section">
          <div className="dx-container">
            <div className="dx-index-toolbar">
              <span>Each brief pairs a source review with operating implications.</span>
              <span>{posts.length} research briefs</span>
            </div>
            <div className="dx-research-grid">
              {featured.map((post, index) => {
                const cluster = clusterFor(post.title);
                return (
                  <a
                    className="dx-research-card"
                    href={`/research/${post.slug}`}
                    key={post.slug}
                    data-reveal
                    style={{ '--dx-delay': `${(index % 3) * 50}ms` } as CSSProperties}
                  >
                    <span className="dx-tag">{cluster}</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <footer><span>{visibleDate(post.published)}</span><span>Read brief ↗</span></footer>
                  </a>
                );
              })}
            </div>

            <div className="dx-archive" id="research-archive">
              <div className="dx-head" data-reveal>
                <div><p className="dx-eyebrow">Complete archive</p><h2>Find a focused brief.</h2></div>
                <p>Browse every report by topic. All research URLs remain available.</p>
              </div>
              {clusters.map((cluster) => {
                const items = archive.filter((post) => clusterFor(post.title) === cluster);
                return (
                  <details key={cluster}>
                    <summary><span>{cluster}</span><small>{items.length} briefs</small></summary>
                    <div className="dx-archive-links">
                      {items.map((post) => (
                        <a href={`/research/${post.slug}`} key={post.slug}>
                          <span className="dx-archive-title">{post.title}</span>
                          <span>Read ↗</span>
                        </a>
                      ))}
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
