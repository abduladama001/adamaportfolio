import {ArrowRight, ArrowUpRight, CheckCircle2, Mail} from 'lucide-react';
import {CLIENT_SITES} from '../data/devPortfolioData';
import LiveSitePreview from './LiveSitePreview';
import {Reveal} from './Reveal';

interface ClientsViewProps {
  onNavigate: (path: string) => void;
}

export default function ClientsView({onNavigate}: ClientsViewProps) {
  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
            Client Web Builds
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight">
            Shipped for real businesses.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
            Production client websites and web applications. Inspect each build directly inside the
            interactive desktop and mobile frame below, or open the live site in a new tab.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16 space-y-12">
        {CLIENT_SITES.map((site, idx) => (
          <Reveal key={site.id} delay={idx * 0.08}>
            <article className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6 sm:p-9 shadow-xs">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Column: Details & Engineering/Security Highlights */}
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <p className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                      {site.sector} · {site.status} · {site.hostLabel}
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight">
                      {site.name}
                    </h2>
                  </div>

                  <p className="text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    {site.summary}
                  </p>

                  <div className="border-t border-rule/80 dark:border-dark-border pt-4 space-y-2 text-xs">
                    <div>
                      <span className="font-mono font-semibold text-teal dark:text-teal-dark">
                        Role:{' '}
                      </span>
                      <span className="text-ink dark:text-dark-text">{site.role}</span>
                    </div>
                    <div>
                      <span className="font-mono font-semibold text-teal dark:text-teal-dark">
                        Stack:{' '}
                      </span>
                      <span className="text-slate-copy dark:text-dark-text/75">
                        {site.stack.join(' · ')}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-rule/80 dark:border-dark-border pt-4">
                    <p className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                      Highlights
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                      {site.highlights.map((item) => (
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

                  <div className="pt-2">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-6 py-2 text-xs font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-sm shadow-teal/20 hover:-translate-y-0.5 transition-all"
                    >
                      <span>Open {site.hostLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right Column: Interactive Live Site Preview */}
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

        {/* Closing Client Build Invite */}
        <Reveal>
          <div className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-8 sm:p-10 shadow-xs flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">
                Client engagements
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
                Need a fast business website or web app security review?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-copy dark:text-dark-text/75">
                I take on end-to-end websites, checkout security audits, and backend builds.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="group inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-7 py-3 text-sm font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-md shadow-teal/20 hover:-translate-y-0.5 transition-all whitespace-nowrap"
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
