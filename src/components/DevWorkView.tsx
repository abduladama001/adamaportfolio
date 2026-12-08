import {useMemo, useState} from 'react';
import {ArrowRight, ArrowUpRight, Search} from 'lucide-react';
import {DEV_PROJECTS, DevProject} from '../data/devPortfolioData';
import ProjectArtwork from './ProjectArtwork';
import {Reveal} from './Reveal';

interface DevWorkViewProps {
  onNavigate: (path: string) => void;
}

type GroupFilter = 'All' | DevProject['group'];
type StatusFilter = 'All' | DevProject['status'];

const FILTER_OPTIONS: GroupFilter[] = ['All', 'Backend & API', 'Full-Stack', 'Product & UI'];
const STATUS_OPTIONS: StatusFilter[] = ['All', 'Built', 'Working Prototype', 'Planned'];

export default function DevWorkView({onNavigate}: DevWorkViewProps) {
  const [group, setGroup] = useState<GroupFilter>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEV_PROJECTS.filter((proj) => {
      if (group !== 'All' && proj.group !== group) return false;
      if (statusFilter !== 'All' && proj.status !== statusFilter) return false;
      if (!q) return true;
      return (
        proj.title.toLowerCase().includes(q) ||
        proj.oneLiner.toLowerCase().includes(q) ||
        proj.role.toLowerCase().includes(q) ||
        proj.stack.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [group, statusFilter, query]);

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
            Engineering & Product Index
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight">
            Software systems, prototypes, and plans.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
            Seven documented builds spanning FastAPI backends, PostgreSQL schemas, React
            interfaces, and end-to-end product architecture.
          </p>
        </Reveal>

        <div className="mt-9 space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by track">
              {FILTER_OPTIONS.map((item) => {
                const active = group === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGroup(item)}
                    className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                      active
                        ? 'border-teal bg-teal text-white dark:border-teal-dark dark:bg-teal-dark dark:text-dark-bg shadow-sm'
                        : 'border-rule dark:border-dark-border bg-white dark:bg-dark-surface text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-copy/70 dark:text-dark-text/50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stack or project..."
                aria-label="Search engineering projects"
                className="h-10 w-full rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface pl-10 pr-4 text-xs text-ink dark:text-dark-text placeholder:text-slate-copy/60 dark:placeholder:text-dark-text/45"
              />
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule/80 dark:border-dark-border pt-3 text-xs"
            role="group"
            aria-label="Filter projects by build maturity"
          >
            <span className="font-mono font-semibold text-slate-copy dark:text-dark-text/65">
              Status:
            </span>
            {STATUS_OPTIONS.map((st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStatusFilter(st)}
                  className={`font-medium transition-colors ${
                    active
                      ? 'text-teal dark:text-teal-dark underline underline-offset-4 font-semibold'
                      : 'text-slate-copy dark:text-dark-text/70 hover:text-ink dark:hover:text-dark-text'
                  }`}
                >
                  {st === 'All' ? 'All statuses' : st}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-10 text-center">
            <p className="font-display text-2xl font-semibold">No matching builds found.</p>
            <p className="mt-2 text-sm text-slate-copy dark:text-dark-text/75">
              Try clearing your search term or switching back to All.
            </p>
            <button
              type="button"
              onClick={() => {
                setGroup('All');
                setStatusFilter('All');
                setQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-full bg-teal dark:bg-teal-dark px-5 py-2 text-xs font-semibold text-white dark:text-dark-bg"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} delay={(idx % 2) * 0.06} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface shadow-xs hover:-translate-y-1 hover:border-teal/45 dark:hover:border-teal-dark/50 hover:shadow-xl hover:shadow-teal/5 transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/dev/work/${project.slug}`)}
                    aria-label={`Read ${project.title} case study`}
                    className="relative aspect-[16/9] w-full overflow-hidden border-b border-rule/80 dark:border-dark-border text-left"
                  >
                    <ProjectArtwork
                      slug={project.slug}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-copy dark:text-dark-text/70">
                        <span className="font-semibold text-teal dark:text-teal-dark">
                          {project.group} · {project.status}
                        </span>
                        <span className="font-mono tabular-nums">{project.metricBadge}</span>
                      </div>

                      <h2 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold leading-tight">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/dev/work/${project.slug}`)}
                          className="text-left hover:text-teal dark:hover:text-teal-dark transition-colors"
                        >
                          {project.title}
                        </button>
                      </h2>

                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {project.oneLiner}
                      </p>

                      <p className="mt-3 font-mono text-xs text-slate-copy dark:text-dark-text/65">
                        {project.stack.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule/80 dark:border-dark-border pt-4">
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-teal dark:text-teal-dark hover:underline"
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
                            className="inline-flex items-center gap-1 font-semibold text-slate-copy dark:text-dark-text/75 hover:text-teal dark:hover:text-teal-dark transition-colors"
                          >
                            <span>Repository</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          project.repoPrivate && (
                            <span className="text-slate-copy/70 dark:text-dark-text/55">
                              Private repo · On request
                            </span>
                          )
                        )}
                        {!project.liveUrl && !project.repoUrl && !project.repoPrivate && (
                          <span className="text-slate-copy/70 dark:text-dark-text/55">
                            {project.role}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate(`/dev/work/${project.slug}`)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-paper-deep dark:bg-dark-bg px-4 py-2 text-xs font-semibold text-ink dark:text-dark-text group-hover:bg-teal group-hover:text-white dark:group-hover:bg-teal-dark dark:group-hover:text-dark-bg transition-colors whitespace-nowrap"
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
        )}
      </section>
    </div>
  );
}
