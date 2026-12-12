import {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  FileText,
  Github,
  Globe,
  HelpCircle,
  Layers,
  Mail,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  CLIENT_SITES,
  DEV_FAQS,
  DEV_KPI_STATS,
  DEV_MARQUEE_ITEMS,
  DEV_PROJECTS,
} from '../data/devPortfolioData';
import {SITE_INFO} from '../data/portfolioData';
import AnimatedCounter from './AnimatedCounter';
import ProjectArtwork from './ProjectArtwork';
import {Reveal} from './Reveal';

interface DevHomeViewProps {
  onNavigate: (path: string) => void;
  onSwitchMode: () => void;
}

const ENGINEERING_HABITS = [
  {
    title: 'Database-backed invariants',
    detail:
      'Uniqueness constraints, row-level locks, integer minor currency units, and append-only ledgers keep money and seat rules safe under concurrent requests.',
    icon: ShieldCheck,
  },
  {
    title: 'Separated auth & minimal privilege',
    detail:
      'Distinct session keys across patient and staff portals, route-level role verification, salted PBKDF2 hashing, and zero hardcoded startup passwords.',
    icon: Terminal,
  },
  {
    title: 'Code tested alongside clear docs',
    detail:
      'Automated backend test suites across SQLite and PostgreSQL paired with verified setup instructions, seed routines, and clear architectural write-ups.',
    icon: Code2,
  },
];

export default function DevHomeView({onNavigate, onSwitchMode}: DevHomeViewProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(DEV_FAQS[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  const featuredProjects = DEV_PROJECTS.slice(0, 4);
  const productAndPlanProjects = DEV_PROJECTS.slice(4);

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text transition-colors overflow-hidden">
      {/* 1. Swiss Editorial Hero + 4-Column Hairline KPI Bar */}
      <section className="mx-auto w-full max-w-[1240px] px-5 pt-12 pb-14 sm:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal yOffset={12}>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Python · FastAPI · PostgreSQL · React</span>
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-5xl font-bold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-[74px]">
                Backend systems.{' '}
                <span className="text-teal dark:text-teal-dark">Built deliberately.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-copy dark:text-dark-text/85">
                I’m {SITE_INFO.fullName}, a Computer Science graduate building transaction-safe APIs,
                database-backed systems, and web applications. {SITE_INFO.supportingLine}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/dev/work')}
                  className="group inline-flex min-h-[46px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                >
                  <span>Explore engineering work</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/resume')}
                  className="group inline-flex min-h-[46px] items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
                >
                  <FileText className="h-4 w-4 text-teal dark:text-teal-dark" aria-hidden="true" />
                  <span>Dev Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onSwitchMode}
                  className="group inline-flex min-h-[46px] items-center gap-1.5 px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:underline whitespace-nowrap"
                >
                  <span>Writing side</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex">
            <Reveal delay={0.08} yOffset={16} className="w-full">
              <div className="flex h-full flex-col justify-between overflow-hidden border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface">
                <div className="h-[240px] sm:h-[270px] w-full overflow-hidden border-b border-rule dark:border-dark-border">
                  <ProjectArtwork slug="cotally" className="h-full w-full" />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider text-slate-copy dark:text-dark-text/70">
                    <span className="font-semibold text-teal dark:text-teal-dark">
                      AFIT Kaduna · 2025
                    </span>
                    <span>Second Class Upper</span>
                  </div>

                  <div>
                    <p className="font-display text-xl font-semibold text-ink dark:text-dark-text">
                      Backend integrity & clear interfaces
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                      5 built systems, 1 working prototype, 1 architecture plan, and 2 deployed
                      client sites.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule dark:border-dark-border pt-4">
                    <a
                      href={SITE_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink dark:text-dark-text hover:text-teal dark:hover:text-teal-dark transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>github.com/abduladama001</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onNavigate('/dev/clients')}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:underline"
                    >
                      <span>Client builds</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Hairline KPI Strip */}
        <Reveal delay={0.12} className="mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface divide-y lg:divide-y-0 divide-x divide-rule dark:divide-dark-border">
            {DEV_KPI_STATS.map((stat) => (
              <div key={stat.label} className="p-5 sm:p-6">
                <p className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-teal dark:text-teal-dark tabular-nums">
                  <AnimatedCounter target={stat.value} />
                </p>
                <p className="mt-2 font-mono text-xs leading-snug text-slate-copy dark:text-dark-text/75">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 2. Monospace Stack Ribbon */}
      <section
        aria-label="Core technologies and tools"
        className="border-y border-rule dark:border-dark-border bg-paper-deep dark:bg-dark-surface py-3.5 overflow-hidden marquee-wrap"
      >
        <div className="flex w-max animate-marquee items-center gap-10 pr-10">
          {[...DEV_MARQUEE_ITEMS, ...DEV_MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.08em] font-medium text-slate-copy dark:text-dark-text/75 whitespace-nowrap"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-teal dark:text-teal-dark">
                /
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 01 / Shipped Software Systems */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-8 border-b border-rule dark:border-dark-border">
              <div className="lg:col-span-2">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                  01 / Built systems
                </p>
              </div>
              <div className="lg:col-span-6">
                <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.0] tracking-[-0.045em]">
                  Working codebases built around real constraints.
                </h2>
              </div>
              <div className="lg:col-span-4 flex flex-wrap items-center gap-3 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/dev/clients')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
                >
                  <Globe className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                  <span>Client previews</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/dev/work')}
                  className="group inline-flex min-h-[40px] items-center gap-1.5 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                >
                  <span>All 7 builds</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={(idx % 2) * 0.06} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface hover:border-teal dark:hover:border-teal-dark transition-colors">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/dev/work/${project.slug}`)}
                    aria-label={`Inspect ${project.title} engineering case study`}
                    className="relative aspect-[16/9] w-full overflow-hidden border-b border-rule dark:border-dark-border text-left"
                  >
                    <ProjectArtwork
                      slug={project.slug}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-copy dark:text-dark-text/70">
                        <span className="uppercase tracking-wider font-semibold text-teal dark:text-teal-dark">
                          {project.number} · {project.group} · {project.status}
                        </span>
                        <span className="tabular-nums">{project.metricBadge}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.03em]">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/dev/work/${project.slug}`)}
                          className="text-left hover:text-teal dark:hover:text-teal-dark transition-colors"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {project.oneLiner}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule dark:border-dark-border pt-4">
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 uppercase tracking-wider font-semibold text-teal dark:text-teal-dark hover:underline"
                          >
                            <span>Live app</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 uppercase tracking-wider text-slate-copy dark:text-dark-text/75 hover:text-teal dark:hover:text-teal-dark transition-colors"
                          >
                            <span>Repo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          project.repoPrivate && (
                            <span className="uppercase tracking-wider text-slate-copy/75 dark:text-dark-text/60">
                              Private repo
                            </span>
                          )
                        )}
                        {!project.liveUrl && !project.repoUrl && !project.repoPrivate && (
                          <span className="text-slate-copy dark:text-dark-text/65 truncate">
                            {project.stack.slice(0, 3).join(' · ')}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/dev/work/${project.slug}`)}
                        className="inline-flex shrink-0 items-center gap-1.5 border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text group-hover:border-teal group-hover:text-teal dark:group-hover:border-teal-dark dark:group-hover:text-teal-dark transition-colors whitespace-nowrap"
                      >
                        <span>Case study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* 02 / Additional Builds, Prototypes & Plans */}
          <div className="mt-14 pt-10 border-t border-rule dark:border-dark-border">
            <Reveal>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                    02 / Prototypes & plans
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em]">
                    Full-stack systems, prototypes & architecture.
                  </h3>
                </div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-copy dark:text-dark-text/70">
                  1 full-stack portal · 2 working prototypes & live flows
                </p>
              </div>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
              {productAndPlanProjects.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.06} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden border border-rule dark:border-dark-border bg-white dark:bg-dark-surface hover:border-teal dark:hover:border-teal-dark transition-colors">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/dev/work/${project.slug}`)}
                      aria-label={`Inspect ${project.title} engineering case study`}
                      className="relative aspect-[16/9] w-full overflow-hidden border-b border-rule dark:border-dark-border text-left"
                    >
                      <ProjectArtwork
                        slug={project.slug}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </button>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-copy dark:text-dark-text/70">
                          <span className="uppercase tracking-wider font-semibold text-teal dark:text-teal-dark">
                            {project.group} · {project.status}
                          </span>
                          <span className="tabular-nums">{project.number}</span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em]">
                          <button
                            type="button"
                            onClick={() => onNavigate(`/dev/work/${project.slug}`)}
                            className="text-left hover:text-teal dark:hover:text-teal-dark transition-colors"
                          >
                            {project.title}
                          </button>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                          {project.oneLiner}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule dark:border-dark-border pt-4">
                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 uppercase tracking-wider font-semibold text-teal dark:text-teal-dark hover:underline"
                            >
                              <span>Live app</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {project.repoUrl ? (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 uppercase tracking-wider text-slate-copy dark:text-dark-text/75 hover:text-teal dark:hover:text-teal-dark transition-colors"
                            >
                              <span>Repo</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            project.repoPrivate && (
                              <span className="uppercase tracking-wider text-slate-copy/75 dark:text-dark-text/60">
                                Private repo
                              </span>
                            )
                          )}
                          {!project.liveUrl && !project.repoUrl && !project.repoPrivate && (
                            <span className="text-slate-copy dark:text-dark-text/65 truncate">
                              {project.metricBadge}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/dev/work/${project.slug}`)}
                          className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:underline"
                        >
                          <span>Open</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 03 / Live Client Builds */}
      <section className="border-t border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-surface/50 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-8 border-b border-rule dark:border-dark-border">
              <div className="lg:col-span-2">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                  03 / Client builds
                </p>
              </div>
              <div className="lg:col-span-6">
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.05] tracking-[-0.04em]">
                  Client sites shipped to production.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                  Real businesses running in production today, with desktop and mobile previews on
                  the Client Builds page.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/dev/clients')}
                  className="group inline-flex min-h-[42px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                >
                  <span>Interactive previews</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CLIENT_SITES.map((site, idx) => (
              <Reveal key={site.id} delay={idx * 0.08} className="h-full">
                <article className="flex h-full flex-col justify-between overflow-hidden border border-rule dark:border-dark-border bg-white dark:bg-dark-surface hover:border-teal dark:hover:border-teal-dark transition-colors">
                  <div className="aspect-[16/9] w-full border-b border-rule dark:border-dark-border">
                    <ProjectArtwork slug={site.id} className="h-full w-full" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="uppercase tracking-wider font-semibold text-teal dark:text-teal-dark">
                          {site.sector} · {site.status}
                        </span>
                        <span className="text-slate-copy dark:text-dark-text/65">
                          {site.hostLabel}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em]">
                        {site.name}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {site.summary}
                      </p>
                      <p className="mt-4 font-mono text-xs text-slate-copy dark:text-dark-text/70">
                        {site.role} · {site.stack.join(' · ')}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-rule dark:border-dark-border pt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('/dev/clients')}
                        className="inline-flex min-h-[38px] items-center gap-1.5 border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
                      >
                        <span>Inspect preview</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:underline"
                      >
                        <span>Visit {site.hostLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 04 / Engineering Habits */}
      <section className="border-t border-rule dark:border-dark-border py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-2">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                  04 / Standards
                </p>
              </div>
              <div className="lg:col-span-7">
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.05] tracking-[-0.04em]">
                  How I approach backend logic, security, and delivery.
                </h2>
              </div>
              <div className="lg:col-span-3 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/skills')}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
                >
                  <Layers className="h-4 w-4 text-teal dark:text-teal-dark" aria-hidden="true" />
                  <span>Full skills</span>
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border-y border-rule dark:border-dark-border divide-y md:divide-y-0 md:divide-x divide-rule dark:divide-dark-border">
            {ENGINEERING_HABITS.map((habit, idx) => {
              const Icon = habit.icon;
              return (
                <Reveal key={habit.title} delay={idx * 0.06} className="h-full">
                  <div className="flex h-full flex-col py-8 md:px-8 first:md:pl-0 last:md:pr-0">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-10 w-10 items-center justify-center border border-rule dark:border-dark-border bg-white dark:bg-dark-surface text-teal dark:text-teal-dark">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-medium text-teal dark:text-teal-dark tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-[-0.03em]">
                      {habit.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/75">
                      {habit.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. 05 / Engineering FAQ Accordion */}
      <section
        aria-label="Engineering frequently asked questions"
        className="border-t border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-surface/40 py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <div className="inline-flex h-11 w-11 items-center justify-center border border-rule dark:border-dark-border bg-white dark:bg-dark-surface text-teal dark:text-teal-dark">
                    <HelpCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                    05 / Engineering Q&A
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold leading-[1.05] tracking-[-0.04em]">
                    Technical questions, answered directly.
                  </h2>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    Quick context on my daily stack, database reliability practices, and client web
                    delivery.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {DEV_FAQS.map((item, idx) => {
                const isOpen = openFaqId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <Reveal key={item.id} delay={idx * 0.04}>
                    <div
                      className={`border bg-white dark:bg-dark-surface transition-colors ${
                        isOpen
                          ? 'border-teal dark:border-teal-dark border-t-2'
                          : 'border-rule dark:border-dark-border hover:border-teal/60 dark:hover:border-teal-dark/60'
                      }`}
                    >
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId((prev) => (prev === item.id ? null : item.id))}
                        className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left"
                      >
                        <div>
                          <span className="block font-mono text-xs uppercase tracking-wider font-semibold text-teal dark:text-teal-dark">
                            {item.topic}
                          </span>
                          <span className="mt-1.5 block font-display text-lg sm:text-xl font-bold leading-snug tracking-[-0.025em] text-ink dark:text-dark-text">
                            {item.question}
                          </span>
                        </div>
                        <span
                          className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-200 ${
                            isOpen
                              ? 'border-[#7a5810] bg-[#7a5810] text-[#f6f5f1] dark:border-[#d6a840] dark:bg-[#d6a840] dark:text-[#111315] rotate-180'
                              : 'border-rule dark:border-dark-border text-slate-copy dark:text-dark-text/75'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: -6}}
                            animate={{opacity: 1, y: 0}}
                            exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -6}}
                            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                            className="border-t border-rule dark:border-dark-border px-5 pt-4 pb-6 sm:px-6"
                          >
                            <p className="text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Closing Engineering CTA */}
      <section className="bg-paper dark:bg-dark-bg py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <div className="border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-8 sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                    Open to roles & client builds
                  </p>
                  <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.02] tracking-[-0.045em]">
                    Let’s build something reliable.
                  </h2>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    Looking for a junior full-stack or Python backend developer, or need a clean web
                    build for your business? Send a message or review my repositories directly.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="group inline-flex min-h-[46px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Get in touch</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                    <a
                      href={SITE_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
