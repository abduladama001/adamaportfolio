import {useEffect, useState} from 'react';
import {ArrowRight, ArrowUpRight, Download, FileDown, Printer} from 'lucide-react';
import {CLIENT_SITES, DEV_PROJECTS} from '../data/devPortfolioData';
import {
  CASE_STUDIES,
  EDUCATION_RECORD,
  EXPERIENCE_ENTRIES,
  PortfolioMode,
  SITE_INFO,
  SKILL_GROUPS,
} from '../data/portfolioData';
import {downloadResumePdf} from '../utils/pdfGenerator';
import {Reveal} from './Reveal';

interface ResumeViewProps {
  onNavigate: (path: string) => void;
  defaultMode?: PortfolioMode;
}

export default function ResumeView({onNavigate, defaultMode = 'writing'}: ResumeViewProps) {
  const [mode, setMode] = useState<PortfolioMode>(defaultMode);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  const isWriting = mode === 'writing';
  const activeEmail = isWriting ? SITE_INFO.email : SITE_INFO.devEmail;

  const headline = isWriting
    ? 'Technical Writer · Research Writer · Content Writer'
    : 'Junior Full-Stack Developer · Python & FastAPI · React & TypeScript';

  const summary = isWriting
    ? 'Computer Science graduate and technical writer producing API references, setup guides, Master’s research and proposal documentation, business explainers, and long-form editorial articles.'
    : 'Computer Science graduate (AFIT Kaduna, 2025) building reliable backend APIs, database-backed ledgers, and full-stack web applications with Python, FastAPI, PostgreSQL, React, TypeScript, and Node.js.';

  const relevantExperience = EXPERIENCE_ENTRIES.filter((exp) =>
    isWriting
      ? exp.focus === 'both' || exp.focus === 'writing'
      : exp.focus === 'both' || exp.focus === 'developer'
  );

  const relevantSkills = isWriting
    ? SKILL_GROUPS.filter((g) =>
        [
          'tech-docs',
          'academic-research',
          'proposals-business',
          'ux-writing',
          'editorial-copy',
          'editing-qa',
        ].includes(g.id)
      )
    : SKILL_GROUPS.filter((g) =>
        ['software-dev', 'tech-docs', 'research-data', 'it-systems'].includes(g.id)
      );

  const relevantProjects = isWriting
    ? CASE_STUDIES.map((p) => ({
        slug: p.slug,
        title: p.title,
        role: p.role,
        oneLiner: p.oneLiner,
        route: `/work/${p.slug}`,
      }))
    : [
        ...DEV_PROJECTS.slice(0, 5).map((p) => ({
          slug: p.slug,
          title: p.title,
          role: `${p.role} (${p.metricBadge})`,
          oneLiner: p.oneLiner,
          route: `/dev/work/${p.slug}`,
        })),
        ...CLIENT_SITES.map((site) => ({
          slug: site.id,
          title: `${site.name} (${site.hostLabel})`,
          role: site.role,
          oneLiner: site.summary,
          route: '/dev/clients',
        })),
      ];

  const handleDownloadMarkdown = () => {
    const contactLine = isWriting
      ? `${SITE_INFO.email} | ${SITE_INFO.location} | Substack: ${SITE_INFO.substackUrl}`
      : `${SITE_INFO.devEmail} | ${SITE_INFO.location} | GitHub: ${SITE_INFO.githubUrl}`;

    const lines = [
      `# ${SITE_INFO.fullName}`,
      headline,
      contactLine,
      '',
      '## Summary',
      summary,
      '',
      '## Experience',
      ...relevantExperience.flatMap((e) => [
        `### ${e.role} - ${e.organisation} (${e.period})`,
        ...e.highlights.map((h) => `- ${h}`),
        '',
      ]),
      '## Core Skills',
      ...relevantSkills.map((s) => `- **${s.title}**: ${s.items.join(', ')}`),
      '',
      '## Selected Projects',
      ...relevantProjects.map((p) => `- **${p.title}** (${p.role}): ${p.oneLiner}`),
      '',
      '## Education',
      `${EDUCATION_RECORD.degree} (${EDUCATION_RECORD.honours}) - ${EDUCATION_RECORD.institution}, ${EDUCATION_RECORD.period}`,
      `Languages: ${EDUCATION_RECORD.languages.join(', ')}`,
    ];

    const blob = new Blob([lines.join('\n')], {type: 'text/markdown;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      mode === 'writing'
        ? 'Abdulrahman_Adama_Writing_Resume.md'
        : 'Abdulrahman_Adama_Developer_Resume.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      {/* Header & Controls */}
      <section className="no-print mx-auto w-full max-w-[1240px] px-5 pt-14 pb-10 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
            01 / Resume · CV
          </p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl font-bold leading-[0.98] tracking-[-0.045em]">
            Structured experience and credentials.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-copy dark:text-dark-text/80">
            Switch between my Writing Resume and Developer Resume, download a formatted PDF, print,
            or save Markdown.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="inline-flex border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-1"
            role="tablist"
            aria-label="Resume version"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isWriting}
              onClick={() => setMode('writing')}
              className={`px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                isWriting
                  ? 'bg-[#7a5810] dark:bg-[#d6a840] text-[#f6f5f1] dark:text-[#111315]'
                  : 'text-ink dark:text-dark-text hover:text-teal dark:hover:text-teal-dark'
              }`}
            >
              Writing Resume
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isWriting}
              onClick={() => setMode('developer')}
              className={`px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                !isWriting
                  ? 'bg-[#7a5810] dark:bg-[#d6a840] text-[#f6f5f1] dark:text-[#111315]'
                  : 'text-ink dark:text-dark-text hover:text-teal dark:hover:text-teal-dark'
              }`}
            >
              Developer Resume
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => downloadResumePdf(mode)}
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download .pdf</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
            >
              <Printer className="h-4 w-4 text-teal dark:text-teal-dark" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex min-h-[42px] items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
            >
              <Download className="h-4 w-4 text-teal dark:text-teal-dark" aria-hidden="true" />
              <span>Download .md</span>
            </button>
          </div>
        </div>
      </section>

      {/* Printable HTML Resume Sheet */}
      <section className="mx-auto w-full max-w-[1000px] px-5 py-10 sm:px-8 sm:py-14">
        <Reveal>
          <div className="print-sheet border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-7 sm:p-12 space-y-10">
            {/* Resume Masthead */}
            <div className="border-b border-rule dark:border-dark-border pb-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {SITE_INFO.fullName}
                </h2>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                  {SITE_INFO.handle}
                </span>
              </div>
              <p className="mt-2 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                {headline}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-copy dark:text-dark-text/70">
                <span>{activeEmail}</span>
                <span aria-hidden="true">·</span>
                <span>{SITE_INFO.location}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-teal dark:text-teal-dark hover:underline"
                >
                  <span>github.com/abduladama001</span>
                  <ArrowUpRight className="h-3 w-3 no-print" aria-hidden="true" />
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_INFO.substackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-teal dark:text-teal-dark hover:underline"
                >
                  <span>substack.com/@abdulrahmansuleiman</span>
                  <ArrowUpRight className="h-3 w-3 no-print" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-copy dark:text-dark-text/85">
                {summary}
              </p>
            </div>

            {/* Experience */}
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                01 / Experience
              </h3>
              <div className="mt-4 space-y-6">
                {relevantExperience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                        {exp.role}, {exp.organisation}
                      </h4>
                      <span className="font-mono text-xs text-slate-copy dark:text-dark-text/65">
                        {exp.period} · {exp.location}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80 list-disc pl-5">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="border-t border-rule dark:border-dark-border pt-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                02 / Skills
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relevantSkills.map((group) => (
                  <div key={group.id}>
                    <h4 className="font-display font-bold text-sm">{group.title}</h4>
                    <p className="mt-1 text-sm text-slate-copy dark:text-dark-text/75">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevant Projects */}
            <div className="border-t border-rule dark:border-dark-border pt-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                03 / Selected Projects
              </h3>
              <div className="mt-4 space-y-3.5">
                {relevantProjects.map((project) => (
                  <div
                    key={project.slug}
                    className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onNavigate(project.route)}
                        className="font-semibold text-base hover:text-teal dark:hover:text-teal-dark transition-colors text-left"
                      >
                        {project.title}
                      </button>
                      <p className="text-sm text-slate-copy dark:text-dark-text/75">
                        {project.oneLiner}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(project.route)}
                      className="no-print inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:underline shrink-0"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="border-t border-rule dark:border-dark-border pt-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                04 / Education & Languages
              </h3>
              <p className="mt-3 text-base font-semibold">
                {EDUCATION_RECORD.degree} ({EDUCATION_RECORD.honours})
              </p>
              <p className="text-sm text-slate-copy dark:text-dark-text/75">
                {EDUCATION_RECORD.institution} · {EDUCATION_RECORD.period}
              </p>
              <p className="mt-2 font-mono text-xs text-slate-copy dark:text-dark-text/75">
                Languages: {EDUCATION_RECORD.languages.join(' · ')}
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
