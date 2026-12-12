import {ArrowRight, ArrowUpRight, Check, Mail} from 'lucide-react';
import {CLIENT_SITES} from '../data/devPortfolioData';
import LiveSitePreview from './LiveSitePreview';
import {Reveal} from './Reveal';

interface ClientsViewProps {
  onNavigate: (path: string) => void;
}

export default function ClientsView({onNavigate}: ClientsViewProps) {
  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      <section className="mx-auto w-full max-w-[1240px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
            01 / Client Web Builds
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl sm:text-6xl font-bold leading-[0.98] tracking-[-0.05em]">
            Shipped for real businesses.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
            Production client websites and web applications. Inspect each build directly inside the
            interactive desktop and phone preview below, or open the live deployment in a new tab.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16 space-y-12">
        {CLIENT_SITES.map((site, idx) => (
          <Reveal key={site.id} delay={idx * 0.08}>
            <article className="border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-6 sm:p-9">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Column */}
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-teal dark:text-teal-dark">
                      0{idx + 1} · {site.sector} · {site.hostLabel}
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em]">
                      {site.name}
                    </h2>
                  </div>

                  <p className="text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    {site.summary}
                  </p>

                  <div className="border-t border-rule dark:border-dark-border pt-4 space-y-2 text-xs">
                    <div>
                      <span className="font-mono uppercase tracking-wider font-semibold text-teal dark:text-teal-dark">
                        Role:{' '}
                      </span>
                      <span className="text-ink dark:text-dark-text">{site.role}</span>
                    </div>
                    <div>
                      <span className="font-mono uppercase tracking-wider font-semibold text-teal dark:text-teal-dark">
                        Stack:{' '}
                      </span>
                      <span className="font-mono text-slate-copy dark:text-dark-text/75">
                        {site.stack.join(' · ')}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-rule dark:border-dark-border pt-4">
                    <p className="font-mono text-xs uppercase tracking-wider font-semibold text-teal dark:text-teal-dark">
                      Highlights
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                      {site.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-teal dark:text-teal-dark"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors"
                    >
                      <span>Open {site.hostLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7">
                  <LiveSitePreview
                    id={site.id}
                    name={site.name}
                    url={site.url}
                    hostLabel={site.hostLabel}
                  />
                </div>
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal>
          <div className="border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-8 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider font-semibold text-teal dark:text-teal-dark">
                Client engagements
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em]">
                Need a fast business website or web app security review?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-copy dark:text-dark-text/75">
                End-to-end websites, checkout security audits, and backend builds.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="group inline-flex min-h-[46px] shrink-0 items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-7 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Discuss a build</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
