import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Github,
  Mail,
  PenTool,
  Terminal,
} from 'lucide-react';
import {PortfolioMode, SITE_INFO} from '../data/portfolioData';
import EditorialImage from './EditorialImage';
import ProjectArtwork from './ProjectArtwork';
import {Reveal} from './Reveal';

interface GatewayViewProps {
  onSelectPortfolio: (mode: PortfolioMode, destination?: string) => void;
  onNavigate: (path: string) => void;
}

export default function GatewayView({
  onSelectPortfolio,
  onNavigate,
}: GatewayViewProps) {
  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text min-h-[calc(100vh-4rem)] flex flex-col justify-center">
      <section className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16">
        {/* Brand Manual Hero Split */}
        <Reveal yOffset={10}>
          <div className="grid grid-cols-1 gap-10 border-b border-rule dark:border-dark-border pb-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                {SITE_INFO.primaryIdentity} · AFIT Kaduna (2025)
              </p>
              <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-[84px] font-bold leading-[0.94] tracking-[-0.055em]">
                Think clearly.
                <br />
                Build <span className="text-teal dark:text-teal-dark">deliberately.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
                {SITE_INFO.supportingLine} A backend-focused Computer Science graduate shipping
                PostgreSQL/FastAPI systems, React interfaces, and technical documentation from the
                code out.
              </p>
            </div>

            <div className="lg:col-span-5 border-t border-rule dark:border-dark-border pt-6 lg:border-t-0 lg:border-l lg:pt-2 lg:pl-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="h-20 w-16 sm:h-24 sm:w-20 shrink-0 overflow-hidden border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-paper-deep dark:bg-dark-surface">
                    <EditorialImage
                      src={SITE_INFO.portraitImage}
                      alt="Portrait of Abdulrahman Suleiman Adama"
                      fallbackTitle={SITE_INFO.monogram}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <p className="font-display text-xl sm:text-2xl font-semibold leading-[1.15] tracking-[-0.03em]">
                    A technical mind, presented with an editorial voice.
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center bg-[#17191a] border border-rule dark:border-dark-border font-display text-lg font-bold tracking-[-0.08em] text-[#eae7df]"
                >
                  <span>
                    {SITE_INFO.monogram}
                    <span className="text-[#d6a840]">.</span>
                  </span>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 font-mono text-xs">
                <dt className="uppercase tracking-wider text-slate-copy dark:text-dark-text/60">
                  Name
                </dt>
                <dd className="font-medium text-ink dark:text-dark-text">
                  {SITE_INFO.fullName} · {SITE_INFO.handle}
                </dd>
                <dt className="uppercase tracking-wider text-slate-copy dark:text-dark-text/60">
                  Focus
                </dt>
                <dd className="font-medium text-ink dark:text-dark-text">
                  Systems, Interfaces, Technical Writing
                </dd>
                <dt className="uppercase tracking-wider text-slate-copy dark:text-dark-text/60">
                  Status
                </dt>
                <dd className="font-medium text-teal dark:text-teal-dark">
                  {SITE_INFO.availability}
                </dd>
              </dl>
            </div>
          </div>
        </Reveal>

        {/* Two Equal-Height Swiss Editorial Portfolio Panels */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Track 1: Writing, Research & Documentation */}
          <Reveal delay={0.05} className="h-full">
            <article className="group flex h-full flex-col border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface transition-colors hover:border-teal dark:hover:border-teal-dark">
              <button
                type="button"
                onClick={() => onSelectPortfolio('writing', '/writer')}
                aria-label="Open Writing, Research and Documentation portfolio"
                className="relative h-48 w-full overflow-hidden border-b border-rule dark:border-dark-border bg-paper-deep dark:bg-dark-bg text-left"
              >
                <EditorialImage
                  src={SITE_INFO.heroImage}
                  alt="Abdulrahman Suleiman Adama working at a wooden desk beside books and notebooks"
                  fallbackTitle="Writing & Research"
                  fallbackSubtitle="Technical Documentation · Proposals · Essays"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-teal dark:text-teal-dark">
                      <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>01 / Writing · Research · Docs</span>
                    </span>
                    <span className="text-slate-copy dark:text-dark-text/70">
                      6 case studies · 10 samples
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-[-0.035em]">
                    Technical, Research & Content Writing
                  </h2>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    For teams hiring a Technical Writer, Research Writer, or Content Specialist who
                    clones repositories, runs the setup, and structures ideas cleanly.
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-ink/90 dark:text-dark-text/85">
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>API references, READMEs & environment troubleshooting guides</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>Master’s research proposals, literature syntheses & UX microcopy</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>Technology explainers & long-form essays on Substack</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-rule dark:border-dark-border pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectPortfolio('writing', '/writer')}
                    className="group/btn flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                  >
                    <span>Open Writing Side</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPortfolio('writing', '/writer/resume')}
                    className="inline-flex min-h-[46px] items-center gap-1.5 border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                    <span>Writing CV</span>
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Track 2: Software Engineering & Full-Stack Dev */}
          <Reveal delay={0.1} className="h-full">
            <article className="group flex h-full flex-col border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface transition-colors hover:border-teal dark:hover:border-teal-dark">
              <button
                type="button"
                onClick={() => onSelectPortfolio('developer', '/dev')}
                aria-label="Open Software Engineering and Full-Stack Developer portfolio"
                className="relative h-48 w-full overflow-hidden border-b border-rule dark:border-dark-border text-left"
              >
                <ProjectArtwork
                  slug="cotally"
                  className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-teal dark:text-teal-dark">
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>02 / Python · FastAPI · React</span>
                    </span>
                    <span className="text-slate-copy dark:text-dark-text/70">
                      5 built · 6 live deployments
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-[-0.035em]">
                    Junior Backend & Full-Stack Engineering
                  </h2>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    For engineering teams evaluating Python/FastAPI APIs, PostgreSQL transaction
                    safety, automated tests, and shipped client websites.
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-ink/90 dark:text-dark-text/85">
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>97 endpoints & 86 automated tests built in CoTally (FastAPI)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>Role-isolated portals for Amaliya HMS, Stockwell & Vibely Tickets</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>Live Vercel apps & previews of waste360.ng and masatreat.ng</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-rule dark:border-dark-border pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectPortfolio('developer', '/dev')}
                    className="group/btn flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                  >
                    <span>Open Developer Side</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPortfolio('developer', '/dev/resume')}
                    className="inline-flex min-h-[46px] items-center gap-1.5 border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                    <span>Dev CV</span>
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Shared Credentials Strip */}
        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule dark:border-dark-border pt-5 font-mono text-xs uppercase tracking-wider text-slate-copy dark:text-dark-text/70">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-semibold text-teal dark:text-teal-dark">Index:</span>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="hover:text-teal dark:hover:text-teal-dark transition-colors"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/skills')}
                className="hover:text-teal dark:hover:text-teal-dark transition-colors"
              >
                Skills
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-1.5 hover:text-teal dark:hover:text-teal-dark transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Contact</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={SITE_INFO.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-ink dark:text-dark-text hover:text-teal dark:hover:text-teal-dark transition-colors"
              >
                <span>Substack</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-ink dark:text-dark-text hover:text-teal dark:hover:text-teal-dark transition-colors"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
