import {useState} from 'react';
import {ArrowUpRight, BookOpen, Feather, Search} from 'lucide-react';
import {EDITORIAL_ESSAYS, EditorialEssay, SITE_INFO} from '../data/portfolioData';
import EditorialImage from './EditorialImage';
import {Reveal} from './Reveal';

interface WritingViewProps {
  onSelectEssay: (essay: EditorialEssay) => void;
}

const ESSAY_CATEGORIES = [
  'All',
  'Culture',
  'Society',
  'Technology',
  'Sports',
  'Ideas and Personal Essays',
];

export default function WritingView({onSelectEssay}: WritingViewProps) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = EDITORIAL_ESSAYS.filter((essay) => {
    const matchCategory = category === 'All' || essay.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      essay.title.toLowerCase().includes(q) ||
      essay.summary.toLowerCase().includes(q) ||
      essay.category.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold lowercase text-teal dark:text-teal-dark">
                <Feather className="h-3.5 w-3.5 text-copper dark:text-copper-dark" aria-hidden="true" />
                <span>substack · independent writing</span>
              </div>
              <h1 className="mt-4 font-display text-5xl sm:text-6xl font-bold lowercase leading-[1.02] tracking-tight">
                essays on culture, ideas, technology and how people live.
              </h1>
              <p className="mt-5 max-w-xl text-lg lowercase leading-relaxed text-slate-copy dark:text-dark-text/80">
                written in my own voice. substack remains the home of the original essays, while
                selected pieces live here as a reading archive.
              </p>
              <div className="mt-7">
                <a
                  href={SITE_INFO.substackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-7 py-3 text-sm font-semibold lowercase text-white dark:text-dark-bg dark:hover:text-white shadow-md shadow-teal/20 hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <span>read on substack</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-rule dark:border-dark-border aspect-[4/3] bg-paper-deep dark:bg-dark-surface shadow-md">
                <EditorialImage
                  src={SITE_INFO.deskImage}
                  alt="Handwritten notebooks and essay drafts on a studio desk"
                  fallbackTitle="independent essays."
                  fallbackSubtitle="essays & independent publishing"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Filter & Search */}
        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter essays by topic">
            {ESSAY_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold lowercase border transition-all whitespace-nowrap shrink-0 ${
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

          <div className="relative w-full md:w-64">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-copy dark:text-dark-text/60"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search essays..."
              aria-label="Search independent essays"
              className="h-10 w-full rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface pl-10 pr-4 text-sm text-ink dark:text-dark-text placeholder:text-slate-copy/70 dark:placeholder:text-dark-text/50"
            />
          </div>
        </div>
      </section>

      {/* Essay Archive with Featured Lead Essay when unfiltered */}
      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface py-14 text-center">
            <p className="font-serif text-2xl font-semibold lowercase">
              no essays match that filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-full bg-teal dark:bg-teal-dark px-6 py-2 text-xs font-semibold text-white dark:text-dark-bg"
            >
              reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {category === 'All' && !query.trim() && (
              <Reveal>
                <article className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-7 sm:p-10 shadow-xs">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-3 text-xs lowercase">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-teal dark:text-teal-dark">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          featured essay · {filtered[0].category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-copy dark:text-dark-text/60">
                          {filtered[0].publishedDate}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-copy dark:text-dark-text/60 tabular-nums">
                          {filtered[0].readTime}
                        </span>
                      </div>

                      <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold lowercase leading-[1.12] tracking-tight">
                        <button
                          type="button"
                          onClick={() => onSelectEssay(filtered[0])}
                          className="text-left hover:text-teal dark:hover:text-teal-dark transition-colors"
                        >
                          {filtered[0].title}
                        </button>
                      </h2>

                      <p className="mt-3 text-base lowercase leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {filtered[0].summary}
                      </p>

                      {filtered[0].excerpt[0] && (
                        <p className="mt-4 border-t border-rule/80 dark:border-dark-border pt-4 font-serif text-lg lowercase leading-relaxed text-ink/85 dark:text-dark-text/85">
                          “{filtered[0].excerpt[0]}”
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-3 border-t lg:border-t-0 lg:border-l border-rule dark:border-dark-border pt-5 lg:pt-0 lg:pl-8">
                      <button
                        type="button"
                        onClick={() => onSelectEssay(filtered[0])}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-6 py-2.5 text-sm font-semibold lowercase text-white dark:text-dark-bg dark:hover:text-white transition-colors"
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        <span>read opening excerpt</span>
                      </button>

                      <a
                        href={filtered[0].externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-rule dark:border-dark-border px-6 py-2.5 text-xs font-semibold lowercase text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
                      >
                        <span>read full essay on substack</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {(category === 'All' && !query.trim() ? filtered.slice(1) : filtered).map(
                (essay, idx) => (
                  <Reveal key={essay.id} delay={(idx % 3) * 0.06} className="h-full">
                    <article className="group flex h-full flex-col justify-between rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6 sm:p-7 shadow-xs hover:-translate-y-1 hover:border-teal/45 dark:hover:border-teal-dark/50 hover:shadow-xl hover:shadow-teal/5 transition-all duration-300">
                      <div>
                        <div className="flex items-center justify-between text-xs lowercase">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-teal dark:text-teal-dark">
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            {essay.category}
                          </span>
                          <span className="font-mono text-slate-copy dark:text-dark-text/60 tabular-nums">
                            {essay.readTime}
                          </span>
                        </div>

                        <h2 className="mt-3 font-serif text-2xl sm:text-[26px] font-semibold lowercase leading-snug">
                          <button
                            type="button"
                            onClick={() => onSelectEssay(essay)}
                            className="text-left hover:text-teal dark:hover:text-teal-dark transition-colors"
                          >
                            {essay.title}
                          </button>
                        </h2>

                        <p className="mt-2.5 text-sm lowercase leading-relaxed text-slate-copy dark:text-dark-text/80">
                          {essay.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-rule/80 dark:border-dark-border pt-4 text-xs lowercase">
                        <button
                          type="button"
                          onClick={() => onSelectEssay(essay)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-paper-deep dark:bg-dark-bg px-4 py-2 font-semibold text-ink dark:text-dark-text group-hover:bg-teal group-hover:text-white dark:group-hover:bg-teal-dark dark:group-hover:text-dark-bg transition-colors"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>read excerpt</span>
                        </button>

                        <a
                          href={essay.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-slate-copy dark:text-dark-text/75 hover:text-teal dark:hover:text-teal-dark transition-colors"
                        >
                          <span>substack</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </Reveal>
                )
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
