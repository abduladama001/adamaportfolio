import {useState} from 'react';
import {ArrowRight, Search, X} from 'lucide-react';
import {CASE_STUDIES} from '../data/portfolioData';
import EditorialImage from './EditorialImage';
import {Reveal} from './Reveal';

interface WorkIndexViewProps {
  onNavigate: (path: string) => void;
}

const CATEGORY_FILTERS = ['All', 'Documentation', 'Proposals', 'Content', 'UX Writing'];

const SKILL_FILTERS = [
  'All skills',
  'Documentation',
  'Technical Writing',
  'Proposals',
  'Academic Research',
  'UX Writing',
  'Content',
  'Python',
  'React',
  'Data Analysis',
];

export default function WorkIndexView({onNavigate}: WorkIndexViewProps) {
  const [category, setCategory] = useState('All');
  const [skill, setSkill] = useState('All skills');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'relevant' | 'newest'>('relevant');

  const hasActiveFilters = category !== 'All' || skill !== 'All skills' || query.trim() !== '';

  const filtered = CASE_STUDIES.filter((project) => {
    const matchCategory = category === 'All' || project.category === category;
    const matchSkill = skill === 'All skills' || project.skills.includes(skill);
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.oneLiner.toLowerCase().includes(q) ||
      project.skills.some((s) => s.toLowerCase().includes(q));
    return matchCategory && matchSkill && matchQuery;
  }).sort((a, b) => {
    if (sortOrder === 'relevant') {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return Number(a.number) - Number(b.number);
    }
    return Number(b.number) - Number(a.number);
  });

  const clearAll = () => {
    setCategory('All');
    setSkill('All skills');
    setQuery('');
  };

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-12 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
            Work & Case Studies
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight">
            Real projects, clearly documented.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
            Each case study walks through the problem in front of me, how I approached it, and what
            we shipped.
          </p>
        </Reveal>

        {/* Filter Controls */}
        <div className="mt-10 space-y-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {CATEGORY_FILTERS.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    aria-pressed={active}
                    className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold border transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-teal dark:bg-teal-dark text-white dark:text-dark-bg border-teal dark:border-teal-dark shadow-sm shadow-teal/20'
                        : 'border-rule dark:border-dark-border bg-white dark:bg-dark-surface text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-64 sm:flex-none">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-copy dark:text-dark-text/60"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects..."
                  aria-label="Search projects by title"
                  className="h-10 w-full rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface pl-10 pr-4 text-sm text-ink dark:text-dark-text placeholder:text-slate-copy/70 dark:placeholder:text-dark-text/50"
                />
              </div>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'relevant' | 'newest')}
                aria-label="Sort projects"
                className="h-10 rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 text-xs font-medium text-ink dark:text-dark-text"
              >
                <option value="relevant">Most relevant</option>
                <option value="newest">Newest first</option>
              </select>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 pt-1"
            role="group"
            aria-label="Filter by skill"
          >
            <span className="text-xs font-medium text-slate-copy dark:text-dark-text/65 mr-1">
              Skills:
            </span>
            {SKILL_FILTERS.map((sk) => {
              const active = skill === sk;
              return (
                <button
                  key={sk}
                  type="button"
                  onClick={() => setSkill(sk)}
                  aria-pressed={active}
                  className={`rounded-full px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-teal/15 dark:bg-teal-dark/20 text-teal dark:text-teal-dark font-semibold'
                      : 'text-slate-copy dark:text-dark-text/70 hover:text-ink dark:hover:text-dark-text'
                  }`}
                >
                  {sk}
                </button>
              );
            })}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="ml-2 inline-flex items-center gap-1 rounded-full bg-paper-deep dark:bg-dark-surface px-3 py-1 text-xs font-semibold text-teal dark:text-teal-dark hover:underline"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear filters</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Case Study Cards Grid */}
      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface py-14 text-center">
            <p className="font-display text-2xl font-semibold">
              No case studies match these filters.
            </p>
            <p className="mt-2 text-sm text-slate-copy dark:text-dark-text/75">
              Clear your filters to browse every documented project.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-full bg-teal dark:bg-teal-dark px-6 py-2 text-xs font-semibold text-white dark:text-dark-bg hover:bg-teal-hover transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} delay={(idx % 3) * 0.06} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface shadow-xs hover:-translate-y-1 hover:border-teal/45 dark:hover:border-teal-dark/50 hover:shadow-xl hover:shadow-teal/5 transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/work/${project.slug}`)}
                    aria-label={`Open ${project.title} case study`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-paper-deep dark:bg-dark-bg text-left"
                  >
                    <EditorialImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      fallbackSubtitle={project.category}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-copy dark:text-dark-text/70">
                        <span className="font-semibold text-teal dark:text-teal-dark">
                          {project.category}
                        </span>
                        <span className="font-mono tabular-nums">{project.readTime}</span>
                      </div>

                      <h2 className="mt-2 font-display text-2xl font-semibold leading-tight">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/work/${project.slug}`)}
                          className="text-left hover:text-teal dark:hover:text-teal-dark transition-colors"
                        >
                          {project.title}
                        </button>
                      </h2>

                      <p className="mt-1 text-xs font-medium text-slate-copy dark:text-dark-text/65">
                        {project.role} · {project.timeframe}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {project.oneLiner}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-rule/80 dark:border-dark-border pt-4">
                      <span className="text-xs text-slate-copy dark:text-dark-text/65 truncate">
                        {project.skills.slice(0, 2).join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/work/${project.slug}`)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-paper-deep dark:bg-dark-bg px-4 py-1.5 text-xs font-semibold text-ink dark:text-dark-text group-hover:bg-teal group-hover:text-white dark:group-hover:bg-teal-dark dark:group-hover:text-dark-bg transition-colors whitespace-nowrap"
                      >
                        <span>Read case study</span>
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
