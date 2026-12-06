import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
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
    <div className="relative bg-paper dark:bg-dark-bg text-ink dark:text-dark-text min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden">
      {/* Ambient subtle accents matching inner views */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-teal/10 blur-3xl dark:bg-teal/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-copper/10 blur-3xl dark:bg-copper-dark/10"
      />

      <section className="relative mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14">
        <Reveal yOffset={12}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold tracking-wide text-teal dark:text-teal-dark">
                {SITE_INFO.fullName} · AFIT Kaduna, B.Sc. Computer Science (2025)
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.05] tracking-tight">
                I understand how software works, and how to explain it clearly.
              </h1>
            </div>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
              I work across two disciplines: Python, FastAPI, PostgreSQL, and React engineering, and
              technical & research writing built from the code out. Choose a track below, or switch
              anytime from the top bar.
            </p>
          </div>
        </Reveal>

        {/* Two Bold Equal-Height Portfolio Track Cards */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Track 1: Writing & Research */}
          <Reveal delay={0.06} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface shadow-sm hover:-translate-y-1.5 hover:border-teal/60 dark:hover:border-teal-dark/60 hover:shadow-2xl hover:shadow-teal/10 transition-all duration-300">
              <button
                type="button"
                onClick={() => onSelectPortfolio('writing', '/writer')}
                aria-label="Open Writing, Research and Documentation portfolio"
                className="relative h-44 sm:h-48 w-full overflow-hidden border-b border-rule/80 dark:border-dark-border bg-paper-deep dark:bg-dark-bg text-left"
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
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-teal dark:text-teal-dark">
                      <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Writing · Research · Editorial</span>
                    </span>
                    <span className="font-mono text-slate-copy dark:text-dark-text/70">
                      6 case studies · 6 samples
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    Technical, Research & Content Writing
                  </h2>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    For teams hiring a Technical Writer, Research Writer, or Content Specialist who
                    clones repositories, runs the setup, and structures ideas cleanly.
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-ink/90 dark:text-dark-text/85">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>API references, READMEs & Windows developer setup guides</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>Master’s research proposals, literature syntheses & UX microcopy</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                        aria-hidden="true"
                      />
                      <span>Technology explainers & long-form essays on Nervy Noise</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-rule/80 dark:border-dark-border pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectPortfolio('writing', '/writer')}
                    className="group/btn flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-6 py-3 text-sm font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-md shadow-teal/20 transition-all whitespace-nowrap"
                  >
                    <span>Open Writing Portfolio</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPortfolio('writing', '/writer/resume')}
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-rule dark:border-dark-border bg-paper-deep/50 dark:bg-dark-bg px-4 py-3 text-xs font-semibold text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                    <span>Writing CV</span>
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Track 2: Software Engineering & Full-Stack Dev */}
          <Reveal delay={0.12} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface shadow-sm hover:-translate-y-1.5 hover:border-copper/60 dark:hover:border-copper-dark/60 hover:shadow-2xl hover:shadow-copper/10 transition-all duration-300">
              <button
                type="button"
                onClick={() => onSelectPortfolio('developer', '/dev')}
                aria-label="Open Software Engineering and Full-Stack Developer portfolio"
                className="relative h-44 sm:h-48 w-full overflow-hidden border-b border-rule/80 dark:border-dark-border text-left"
              >
                <ProjectArtwork
                  slug="cotally"
                  className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-copper dark:text-copper-dark">
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Python · FastAPI · React · TypeScript</span>
                    </span>
                    <span className="font-mono text-slate-copy dark:text-dark-text/70">
                      4 built · 5 live deployments
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    Junior Backend & Full-Stack Engineering
                  </h2>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    For engineering teams evaluating Python/FastAPI APIs, PostgreSQL transaction
                    safety, automated tests, and shipped client websites.
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-ink/90 dark:text-dark-text/85">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-copper dark:text-copper-dark"
                        aria-hidden="true"
                      />
                      <span>97 endpoints & 86 automated tests built in CoTally (FastAPI)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-copper dark:text-copper-dark"
                        aria-hidden="true"
                      />
                      <span>Role-isolated portals for Amaliya HMS, Stockwell & Vibely Tickets</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-copper dark:text-copper-dark"
                        aria-hidden="true"
                      />
                      <span>Live Vercel apps & previews of waste360.ng and masatreat.ng</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-rule/80 dark:border-dark-border pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectPortfolio('developer', '/dev')}
                    className="group/btn flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-copper hover:bg-[#C2410C] dark:bg-copper-dark dark:hover:bg-copper px-6 py-3 text-sm font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-md shadow-copper/20 transition-all whitespace-nowrap"
                  >
                    <span>Open Developer Portfolio</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPortfolio('developer', '/dev/resume')}
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-rule dark:border-dark-border bg-paper-deep/50 dark:bg-dark-bg px-4 py-3 text-xs font-semibold text-ink dark:text-dark-text hover:border-copper dark:hover:border-copper-dark transition-colors whitespace-nowrap"
                  >
                    <FileText
                      className="h-3.5 w-3.5 text-copper dark:text-copper-dark"
                      aria-hidden="true"
                    />
                    <span>Developer CV</span>
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Clean Unboxed Shared Credentials Strip */}
        <Reveal delay={0.18}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule dark:border-dark-border pt-5 text-xs text-slate-copy dark:text-dark-text/70">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-mono font-semibold text-ink dark:text-dark-text">
                Shared links:
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="hover:text-teal dark:hover:text-teal-dark font-medium transition-colors"
              >
                About & Background
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/skills')}
                className="hover:text-teal dark:hover:text-teal-dark font-medium transition-colors"
              >
                Skills Inventory
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-1 hover:text-teal dark:hover:text-teal-dark font-medium transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Direct contact</span>
              </button>
            </div>

            <a
              href={SITE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-ink dark:text-dark-text hover:text-teal dark:hover:text-teal-dark transition-colors"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>github.com/abduladama001</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
