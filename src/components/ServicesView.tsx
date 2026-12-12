import {
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Edit3,
  Feather,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  Terminal,
} from 'lucide-react';
import {
  ENGAGEMENT_PROCESS,
  SERVICES_LIST,
  STARTER_PACKAGES,
} from '../data/portfolioData';
import FaqSection from './FaqSection';
import {Reveal} from './Reveal';

interface ServicesViewProps {
  onNavigate: (path: string) => void;
  onStartProject: (enquiryType: string) => void;
}

const SERVICE_ICONS: Record<string, typeof GraduationCap> = {
  'academic-research-support': GraduationCap,
  'proposal-business-writing': FileSpreadsheet,
  'technical-documentation': Terminal,
  'technology-content': Cpu,
  'editorial-long-form': Feather,
  'ux-editing-instructional': Edit3,
};

export default function ServicesView({onNavigate, onStartProject}: ServicesViewProps) {
  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      {/* Header */}
      <section className="mx-auto w-full max-w-[1240px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
            01 / Services
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl sm:text-6xl font-bold leading-[0.98] tracking-[-0.045em]">
            Hire me for work that needs to be clear, accurate and finished on time.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
            I work with engineering teams, postgraduate researchers, founders, and publications on
            documentation, research proposals, Master’s project structure, and long-form writing.
          </p>
        </Reveal>
      </section>

      {/* Starter Scopes & Indicative Turnaround */}
      <section className="border-b border-rule dark:border-dark-border bg-paper-deep/55 dark:bg-dark-surface/35">
        <div className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                  02 / Starter Scopes & Timelines
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  Focused ways we can start right away.
                </h2>
              </div>
              <p className="font-mono text-xs text-slate-copy dark:text-dark-text/70">
                Custom retainers & full-time roles also welcome
              </p>
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface divide-y sm:divide-y-0 sm:divide-x divide-rule dark:divide-dark-border">
            {STARTER_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{pkg.turnaround}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-bold leading-snug tracking-tight">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                    {pkg.scopeSummary}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-slate-copy/75 dark:text-dark-text/65">
                    Best for: {pkg.bestFor}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartProject(pkg.enquiryValue)}
                  className="group mt-5 inline-flex w-full items-center justify-center gap-1.5 border border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-bg px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-[#7a5810] hover:bg-[#7a5810] hover:text-[#f6f5f1] dark:hover:border-[#d6a840] dark:hover:bg-[#d6a840] dark:hover:text-[#111315] transition-colors"
                >
                  <span>Select scope</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            ))}
          </div>

          {/* 3-Step Engagement Rhythm */}
          <div className="mt-10 border-t border-rule dark:border-dark-border pt-8">
            <Reveal>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                03 / How we work together
              </p>
            </Reveal>
            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ENGAGEMENT_PROCESS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.06} className="h-full">
                  <div className="h-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-5">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark tabular-nums">
                      Step {step.number}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Offerings Grid */}
      <section className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] || GraduationCap;
            return (
              <Reveal key={service.id} delay={(idx % 2) * 0.06} className="h-full">
                <article className="flex h-full flex-col justify-between border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-7 sm:p-8 hover:border-teal/60 dark:hover:border-teal-dark/60 transition-colors">
                  <div>
                    <div className="flex items-center justify-between border-b border-rule/80 dark:border-dark-border pb-4">
                      <div className="inline-flex h-11 w-11 items-center justify-center border border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-bg text-teal dark:text-teal-dark">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-teal dark:text-teal-dark tabular-nums">
                        {service.number}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                      {service.valueProposition}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-slate-copy dark:text-dark-text/75">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                        {service.turnaround}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Layers className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                        {service.engagementModel}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 border-t border-rule/80 dark:border-dark-border pt-5 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                          Best suited for
                        </p>
                        <ul className="mt-3 space-y-1.5 text-sm text-slate-copy dark:text-dark-text/80">
                          {service.whoItIsFor.map((client, cIdx) => (
                            <li key={cIdx}>{client}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                          Typical deliverables
                        </p>
                        <ul className="mt-3 space-y-2 text-sm text-slate-copy dark:text-dark-text/80">
                          {service.deliverables.map((deliv, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                                aria-hidden="true"
                              />
                              <span>{deliv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-rule/80 dark:border-dark-border pt-4 space-y-2 text-xs leading-relaxed text-slate-copy dark:text-dark-text/75">
                      <p>
                        <strong className="font-semibold text-ink dark:text-dark-text">
                          Scope & revisions:
                        </strong>{' '}
                        Includes structured outline sign-off plus two feedback rounds.
                      </p>
                      {service.note && <p>{service.note}</p>}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-rule/80 dark:border-dark-border pt-5">
                    <button
                      type="button"
                      onClick={() => onStartProject(service.enquiryValue)}
                      className="group inline-flex min-h-[42px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                    >
                      <span>Start a project</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-wider">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/samples#${service.sampleId}`)}
                        className="font-semibold text-teal dark:text-teal-dark hover:underline"
                      >
                        Related sample
                      </button>
                      {service.caseStudySlug && (
                        <button
                          type="button"
                          onClick={() => onNavigate(`/work/${service.caseStudySlug}`)}
                          className="font-semibold text-slate-copy dark:text-dark-text/80 hover:text-ink dark:hover:text-dark-text hover:underline"
                        >
                          Case study
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <FaqSection onNavigate={onNavigate} />
    </div>
  );
}
