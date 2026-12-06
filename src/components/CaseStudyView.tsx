import {ArrowLeft, ArrowRight, CheckCircle2, Wrench} from 'lucide-react';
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
      <section className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8">
        <p className="font-mono text-xs text-teal dark:text-teal-dark">Case study</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold">
          Case study not found.
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/work')}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-teal dark:bg-teal-dark px-6 py-2.5 text-sm font-semibold text-white dark:text-dark-bg"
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
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16 border-b border-rule dark:border-dark-border">
        <Reveal>
          <button
            type="button"
            onClick={() => onNavigate('/work')}
            className="inline-flex items-center gap-1.5 rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-1.5 text-xs font-semibold text-teal dark:text-teal-dark hover:border-teal dark:hover:border-teal-dark transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All case studies</span>
          </button>

          <div className="mt-7 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-copy dark:text-dark-text/70">
                <span className="font-semibold text-teal dark:text-teal-dark">
                  {project.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.timeframe}</span>
                <span aria-hidden="true">·</span>
                <span>{project.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
                {project.title}
              </h1>

              <p className="mt-5 max-w-2xl text-lg sm:text-xl leading-relaxed text-slate-copy dark:text-dark-text/85">
                {project.oneLiner}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-rule dark:border-dark-border aspect-[16/10] bg-paper-deep dark:bg-dark-surface shadow-md">
                <EditorialImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  fallbackSubtitle={project.category}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Metadata Strip Card */}
          <div className="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs text-teal dark:text-teal-dark">
                Role and responsibilities
              </p>
              <p className="mt-1 text-sm font-semibold">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-xs text-teal dark:text-teal-dark">
                Tools and technologies
              </p>
              <p className="mt-1 text-sm font-medium">{project.tools.join(' · ')}</p>
            </div>
            <div>
              <p className="font-mono text-xs text-teal dark:text-teal-dark">Applied skills</p>
              <p className="mt-1 text-sm font-medium">{project.skills.join(' · ')}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Main Content + Sticky In-Page TOC */}
      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6 shadow-xs">
              <p className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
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

          <div className="lg:col-span-8 max-w-prose space-y-12">
            <Reveal>
              <div id="overview" className="scroll-mt-24">
                <h2 className="font-display text-3xl font-bold">Project overview</h2>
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
                <h2 className="font-display text-3xl font-bold">The problem</h2>
                <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                  {project.problem}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div
                id="contribution"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8"
              >
                <h2 className="font-display text-3xl font-bold">My contribution</h2>
                <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                  {project.contribution}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div
                id="approach"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8"
              >
                <h2 className="font-display text-3xl font-bold">The approach</h2>
                <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                  {project.approach}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div
                id="deliverables"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8"
              >
                <h2 className="font-display text-3xl font-bold">Deliverables</h2>
                <ul className="mt-4 space-y-3 text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                  {project.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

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
                <div>
                  <h2 className="font-display text-3xl font-bold">Results or outcome</h2>
                  <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                    {project.outcome}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold">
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
              <div className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-7 sm:p-8 shadow-xs">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal dark:bg-teal-dark/15 dark:text-teal-dark">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                  Need similar deliverables?
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
                  Let’s discuss your project or documentation brief.
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="group mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-6 py-3 text-sm font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-md shadow-teal/20 hover:-translate-y-0.5 transition-all"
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
                  <p className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                    Related projects
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {related.map((rel) => (
                      <button
                        key={rel.slug}
                        type="button"
                        onClick={() => onNavigate(`/work/${rel.slug}`)}
                        className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-5 text-left hover:-translate-y-1 hover:border-teal/50 dark:hover:border-teal-dark/50 transition-all"
                      >
                        <span className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                          {rel.category}
                        </span>
                        <p className="mt-1 font-display text-2xl font-semibold">{rel.title}</p>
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
                  className="inline-flex items-center gap-2 rounded-full border border-rule dark:border-dark-border px-4 py-2 text-sm font-semibold hover:border-teal dark:hover:border-teal-dark hover:text-teal dark:hover:text-teal-dark transition-colors"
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
                  className="inline-flex items-center gap-2 rounded-full border border-rule dark:border-dark-border px-4 py-2 text-sm font-semibold hover:border-teal dark:hover:border-teal-dark hover:text-teal dark:hover:text-teal-dark transition-colors"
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
