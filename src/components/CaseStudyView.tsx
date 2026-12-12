import {ArrowLeft, ArrowRight, ArrowUpRight, Check, Wrench} from 'lucide-react';
import {CASE_STUDIES, CaseStudy} from '../data/portfolioData';
import CodeBlock from './CodeBlock';
import EditorialImage from './EditorialImage';
import {Reveal} from './Reveal';

interface CaseStudyViewProps {
  slug: string;
  onNavigate: (path: string) => void;
}

const TOC_SECTIONS = [
  {id: 'overview', label: 'Project overview'},
  {id: 'problem', label: 'The problem'},
  {id: 'contribution', label: 'My contribution'},
  {id: 'approach', label: 'The approach'},
  {id: 'deliverables', label: 'Deliverables'},
  {id: 'outcome', label: 'Outcome & lessons'},
];

export default function CaseStudyView({slug, onNavigate}: CaseStudyViewProps) {
  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const project: CaseStudy | undefined = CASE_STUDIES[index];

  if (!project) {
    return (
      <section className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
          Case study
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
          Case study not found.
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/work')}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Work index</span>
        </button>
      </section>
    );
  }

  const prevProject = index > 0 ? CASE_STUDIES[index - 1] : null;
  const nextProject = index < CASE_STUDIES.length - 1 ? CASE_STUDIES[index + 1] : null;
  const related = CASE_STUDIES.filter((c) => project.relatedSlugs.includes(c.slug));

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      {/* Header */}
      <section className="mx-auto w-full max-w-[1240px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16 border-b border-rule dark:border-dark-border">
        <Reveal>
          <button
            type="button"
            onClick={() => onNavigate('/work')}
            className="inline-flex items-center gap-1.5 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:border-teal dark:hover:border-teal-dark transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All case studies</span>
          </button>

          <div className="mt-7 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-copy dark:text-dark-text/70">
                <span className="font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                  {project.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.timeframe}</span>
                <span aria-hidden="true">·</span>
                <span>{project.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-4xl sm:text-6xl font-bold leading-[1.0] tracking-[-0.045em]">
                {project.title}
              </h1>

              <p className="mt-5 max-w-2xl text-lg sm:text-xl leading-relaxed text-slate-copy dark:text-dark-text/85">
                {project.oneLiner}
              </p>

              {project.liveUrl && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[42px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                  >
                    <span>Open live app</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] aspect-[16/10] bg-paper-deep dark:bg-dark-surface">
                <EditorialImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  fallbackSubtitle={project.category}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Hairline Metadata Strip */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface divide-y sm:divide-y-0 sm:divide-x divide-rule dark:divide-dark-border">
            <div className="p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal dark:text-teal-dark">
                Role and responsibilities
              </p>
              <p className="mt-1.5 text-sm font-semibold">{project.role}</p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal dark:text-teal-dark">
                Tools and technologies
              </p>
              <p className="mt-1.5 text-sm font-medium">{project.tools.join(' · ')}</p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal dark:text-teal-dark">
                Applied skills
              </p>
              <p className="mt-1.5 text-sm font-medium">{project.skills.join(' · ')}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Main Content + Sticky In-Page TOC */}
      <section className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                On this page
              </p>
              <nav className="mt-4 flex flex-col gap-2.5" aria-label="Case study table of contents">
                {TOC_SECTIONS.map((sec, idx) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(sec.id)?.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="flex items-center gap-2.5 text-sm text-slate-copy dark:text-dark-text/75 hover:text-teal dark:hover:text-teal-dark transition-colors"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-teal dark:text-teal-dark">
                      0{idx + 1}.
                    </span>
                    <span>{sec.label}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-12">
            <Reveal>
              <div id="overview" className="scroll-mt-24 max-w-prose">
                <h2 className="font-display text-3xl font-bold tracking-tight">Project overview</h2>
                <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                  {project.overview}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div
                id="problem"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8"
              >
                <div className="max-w-prose">
                  <h2 className="font-display text-3xl font-bold tracking-tight">The problem</h2>
                  <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                    {project.problem}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div
                id="contribution"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8"
              >
                <div className="max-w-prose">
                  <h2 className="font-display text-3xl font-bold tracking-tight">My contribution</h2>
                  <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                    {project.contribution}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div
                id="approach"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8"
              >
                <div className="max-w-prose">
                  <h2 className="font-display text-3xl font-bold tracking-tight">The approach</h2>
                  <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                    {project.approach}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div
                id="deliverables"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8"
              >
                <div className="max-w-prose">
                  <h2 className="font-display text-3xl font-bold tracking-tight">Deliverables</h2>
                  <ul className="mt-4 space-y-3 text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    {project.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.screenshots && project.screenshots.length > 0 && (
                  <div className="mt-8">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                        Captured product screens
                      </p>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:underline"
                        >
                          <span>
                            Open {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {project.screenshots.map((shot, idx) => (
                        <figure
                          key={shot.title}
                          className="flex flex-col border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface"
                        >
                          <div className="flex items-center justify-between border-b border-rule dark:border-dark-border bg-paper-deep/50 dark:bg-dark-bg px-3.5 py-2 font-mono text-[11px] text-slate-copy dark:text-dark-text/70">
                            <span className="truncate">{shot.title}</span>
                            <span className="tabular-nums text-teal dark:text-teal-dark">
                              0{idx + 1}
                            </span>
                          </div>
                          <div className="aspect-[16/10] overflow-hidden border-b border-rule dark:border-dark-border bg-paper-deep dark:bg-dark-bg">
                            <img
                              src={shot.src}
                              alt={`${project.title} — ${shot.title}`}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <figcaption className="p-4 sm:p-5">
                            <p className="font-display text-lg font-bold tracking-[-0.02em]">
                              {shot.title}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                              {shot.caption}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}

                {project.codeSnippet && (
                  <CodeBlock
                    label={project.codeSnippet.label}
                    language={project.codeSnippet.language}
                    code={project.codeSnippet.code}
                  />
                )}
              </div>
            </Reveal>

            <Reveal>
              <div
                id="outcome"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8 space-y-6"
              >
                <div className="max-w-prose">
                  <h2 className="font-display text-3xl font-bold tracking-tight">
                    Results or outcome
                  </h2>
                  <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                    {project.outcome}
                  </p>
                </div>

                <div className="max-w-prose">
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    Lessons and future improvements
                  </h3>
                  <p className="mt-2 text-base leading-[1.8] text-slate-copy dark:text-dark-text/80">
                    {project.lessons}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Contact CTA Card */}
            <Reveal>
              <div className="border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-7 sm:p-8">
                <div className="inline-flex h-10 w-10 items-center justify-center border border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-bg text-teal dark:text-teal-dark">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                  Need similar deliverables?
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  Let’s discuss your project or documentation brief.
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="group mt-5 inline-flex min-h-[44px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors"
                >
                  <span>Start a conversation</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>

            {/* Related Projects */}
            {related.length > 0 && (
              <Reveal>
                <div className="border-t border-rule dark:border-dark-border pt-8">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                    Related projects
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {related.map((rel) => (
                      <button
                        key={rel.slug}
                        type="button"
                        onClick={() => onNavigate(`/work/${rel.slug}`)}
                        className="border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-5 text-left hover:border-teal dark:hover:border-teal-dark transition-colors"
                      >
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                          {rel.category}
                        </span>
                        <p className="mt-1 font-display text-2xl font-bold tracking-tight">
                          {rel.title}
                        </p>
                        <p className="mt-1.5 text-sm text-slate-copy dark:text-dark-text/75">
                          {rel.oneLiner}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {/* Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule dark:border-dark-border pt-8">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onNavigate(`/work/${prevProject.slug}`)}
                  className="inline-flex items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider hover:border-teal dark:hover:border-teal-dark hover:text-teal dark:hover:text-teal-dark transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous: {prevProject.title}</span>
                </button>
              ) : (
                <span />
              )}

              {nextProject && (
                <button
                  type="button"
                  onClick={() => onNavigate(`/work/${nextProject.slug}`)}
                  className="inline-flex items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider hover:border-teal dark:hover:border-teal-dark hover:text-teal dark:hover:text-teal-dark transition-colors"
                >
                  <span>Next: {nextProject.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
