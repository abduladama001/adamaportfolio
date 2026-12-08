import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import {DEV_PROJECTS, DevProject} from '../data/devPortfolioData';
import CodeBlock from './CodeBlock';
import ProjectArtwork from './ProjectArtwork';
import {Reveal} from './Reveal';

interface DevCaseStudyViewProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export default function DevCaseStudyView({slug, onNavigate}: DevCaseStudyViewProps) {
  const index = DEV_PROJECTS.findIndex((p) => p.slug === slug);
  const project: DevProject | undefined = DEV_PROJECTS[index];

  if (!project) {
    return (
      <section className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8">
        <p className="font-mono text-xs text-teal dark:text-teal-dark">Engineering case study</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold">
          Project not found.
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/dev/work')}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-teal dark:bg-teal-dark px-6 py-2.5 text-sm font-semibold text-white dark:text-dark-bg"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Engineering projects</span>
        </button>
      </section>
    );
  }

  const prevProject = index > 0 ? DEV_PROJECTS[index - 1] : null;
  const nextProject = index < DEV_PROJECTS.length - 1 ? DEV_PROJECTS[index + 1] : null;

  const tocSections = [
    {id: 'problem', label: 'The problem'},
    {id: 'decisions', label: 'Key decisions'},
    ...(project.storySections ? [{id: 'story', label: 'Corridor & Invariants'}] : []),
    {id: 'results', label: 'Results & architecture'},
    {id: 'retrospective', label: 'What I would do differently'},
  ];

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      {/* Header & Artwork Stage */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16 border-b border-rule dark:border-dark-border">
        <Reveal>
          <button
            type="button"
            onClick={() => onNavigate('/dev/work')}
            className="inline-flex items-center gap-1.5 rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-1.5 text-xs font-semibold text-teal dark:text-teal-dark hover:border-teal dark:hover:border-teal-dark transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All engineering projects</span>
          </button>

          <div className="mt-7 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-copy dark:text-dark-text/70">
                <span className="font-semibold text-teal dark:text-teal-dark">
                  {project.group}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
                <span aria-hidden="true">·</span>
                <span>{project.metricBadge}</span>
              </div>

              <h1 className="mt-4 font-display text-4xl sm:text-6xl font-bold leading-[1.03] tracking-tight">
                {project.title}
              </h1>

              <p className="mt-5 max-w-2xl text-lg sm:text-xl leading-relaxed text-slate-copy dark:text-dark-text/85">
                {project.oneLiner}
              </p>

              {(project.liveUrl || project.repoUrl || project.repoPrivate) && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-5 py-2 text-xs font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-sm shadow-teal/20 transition-all whitespace-nowrap"
                    >
                      <span>Open live app</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-2 text-xs font-semibold text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
                    >
                      <span>View source on GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    project.repoPrivate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('/contact')}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-2 text-xs font-semibold text-slate-copy dark:text-dark-text/80 hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
                      >
                        <span>Private repo · Request walkthrough</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-rule dark:border-dark-border aspect-[16/10] bg-paper-deep dark:bg-dark-surface shadow-md">
                <ProjectArtwork slug={project.slug} className="h-full w-full" />
              </div>
            </div>
          </div>

          {/* Hairline-Divided Specification Strip */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface divide-y sm:divide-y-0 sm:divide-x divide-rule dark:divide-dark-border">
            <div className="p-5 sm:p-6">
              <p className="font-mono text-xs text-teal dark:text-teal-dark">Role</p>
              <p className="mt-1 text-sm font-semibold">{project.role}</p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-mono text-xs text-teal dark:text-teal-dark">Stack</p>
              <p className="mt-1 text-sm font-medium">{project.stack.join(' · ')}</p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-mono text-xs text-teal dark:text-teal-dark">Build status</p>
              <p className="mt-1 text-sm font-semibold">
                {project.status}
                {project.liveUrl ? ' · Live' : ''}
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-mono text-xs text-teal dark:text-teal-dark">Links</p>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-teal dark:text-teal-dark hover:underline"
                  >
                    <span>Live deployment</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-teal dark:text-teal-dark hover:underline"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-sm text-slate-copy dark:text-dark-text/70">
                    Private repo (on request)
                  </span>
                )}
              </div>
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
                {tocSections.map((sec, idx) => (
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
            {/* Problem */}
            <Reveal>
              <div id="problem" className="scroll-mt-24 max-w-prose">
                <h2 className="font-display text-3xl font-bold">The problem</h2>
                <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                  {project.problem}
                </p>
              </div>
            </Reveal>

            {/* Key engineering & product decisions */}
            <Reveal>
              <div
                id="decisions"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8"
              >
                <h2 className="font-display text-3xl font-bold">Key decisions</h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.decisions.map((decision, idx) => (
                    <div
                      key={decision.title}
                      className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-5 sm:p-6 shadow-xs"
                    >
                      <span className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold leading-snug">
                        {decision.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {decision.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {project.codeSnippet && (
                  <div className="mt-6">
                    <CodeBlock
                      label={project.codeSnippet.label}
                      language={project.codeSnippet.language}
                      code={project.codeSnippet.code}
                    />
                  </div>
                )}
              </div>
            </Reveal>

            {/* Special Story / Corridor & Working vs Not Yet Section (MYWAY) */}
            {project.storySections && (
              <Reveal>
                <div
                  id="story"
                  className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8 space-y-8"
                >
                  <div className="max-w-prose space-y-3">
                    <h2 className="font-display text-3xl font-bold">
                      {project.storySections.whyTitle}
                    </h2>
                    {project.storySections.whyParagraphs.map((para, i) => (
                      <p
                        key={i}
                        className="text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  <div className="max-w-prose space-y-2">
                    <h3 className="font-display text-2xl font-semibold">
                      {project.storySections.feedbackTitle}
                    </h3>
                    <p className="text-base leading-[1.8] text-slate-copy dark:text-dark-text/80">
                      {project.storySections.feedbackBody}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold">
                      {project.storySections.invariantsTitle}
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {project.storySections.invariants.map((inv) => (
                        <div
                          key={inv.title}
                          className="rounded-2xl border border-teal/40 dark:border-teal-dark/45 bg-teal/[0.04] dark:bg-teal-dark/[0.06] p-5"
                        >
                          <h4 className="font-display text-lg font-semibold text-ink dark:text-dark-text">
                            {inv.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                            {inv.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Working vs Not Yet 2-column checklist */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                        Working right now
                      </p>
                      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {project.storySections.workingItems.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-copper dark:text-copper-dark">
                        Not built yet
                      </p>
                      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {project.storySections.notYetItems.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <AlertCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-copper dark:text-copper-dark"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-rule dark:border-dark-border bg-paper-deep/65 dark:bg-dark-surface p-5">
                    <p className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                      First real-world test
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-copy dark:text-dark-text/85">
                      {project.storySections.firstTest}
                    </p>
                  </div>
                </div>
              </Reveal>
            )}

            {/* Results & Architecture Breakdown */}
            <Reveal>
              <div
                id="results"
                className="scroll-mt-24 border-t border-rule dark:border-dark-border pt-8 space-y-6"
              >
                <div className="max-w-prose">
                  <h2 className="font-display text-3xl font-bold">Results & verification</h2>
                  <p className="mt-3 text-base sm:text-[17px] leading-[1.8] text-slate-copy dark:text-dark-text/80">
                    {project.results}
                  </p>
                </div>

                {project.architectureDetails && project.architectureDetails.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 overflow-hidden rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface">
                    {project.architectureDetails.map((item, idx) => (
                      <div
                        key={item.heading}
                        className={`p-5 sm:p-6 border-rule dark:border-dark-border ${
                          idx > 0 ? 'border-t sm:border-t-0' : ''
                        } ${idx % 2 === 1 ? 'sm:border-l' : ''} ${
                          idx >= 2 ? 'sm:border-t' : ''
                        }`}
                      >
                        <h3 className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                          {item.heading}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                          {item.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div id="retrospective" className="scroll-mt-24 max-w-prose pt-2">
                  <h3 className="font-display text-2xl font-semibold">
                    What I would do differently
                  </h3>
                  <p className="mt-2 text-base leading-[1.8] text-slate-copy dark:text-dark-text/80">
                    {project.retrospective}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* CTA */}
            <Reveal>
              <div className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-7 sm:p-8 shadow-xs">
                <p className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                  Want a deeper walkthrough?
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
                  Ask about architecture decisions or request repo access.
                </h3>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-6 py-3 text-sm font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-md shadow-teal/20 hover:-translate-y-0.5 transition-all"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Message me</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rule dark:border-dark-border px-5 py-2.5 text-sm font-semibold text-teal dark:text-teal-dark hover:border-teal dark:hover:border-teal-dark transition-colors"
                    >
                      <span>Open live app</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rule dark:border-dark-border px-5 py-2.5 text-sm font-semibold hover:border-teal dark:hover:border-teal-dark transition-colors"
                    >
                      <span>Open GitHub repo</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule dark:border-dark-border pt-8">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onNavigate(`/dev/work/${prevProject.slug}`)}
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
                  onClick={() => onNavigate(`/dev/work/${nextProject.slug}`)}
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
