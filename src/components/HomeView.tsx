import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Feather,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  PenTool,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  CASE_STUDIES,
  EDITORIAL_ESSAYS,
  EditorialEssay,
  SITE_INFO,
} from '../data/portfolioData';
import EditorialImage from './EditorialImage';
import FaqSection from './FaqSection';
import {Reveal} from './Reveal';
import TestimonialCarousel from './TestimonialCarousel';

interface HomeViewProps {
  onNavigate: (path: string) => void;
  onSelectEssay: (essay: EditorialEssay) => void;
}

const CAPABILITIES = [
  {
    title: 'Master’s projects & proposals',
    description:
      'Structuring research proposals, literature reviews, methodology chapters, and technical project reports so the core argument holds together.',
    linkLabel: 'Academic & proposal work',
    path: '/services',
    icon: GraduationCap,
    accentClass: 'bg-teal/10 text-teal dark:bg-teal-dark/15 dark:text-teal-dark',
  },
  {
    title: 'Documentation developers trust',
    description:
      'READMEs, API references, setup guides, and system overviews written by someone who actually reads and writes the code.',
    linkLabel: 'See technical case studies',
    path: '/work',
    icon: Terminal,
    accentClass: 'bg-copper/12 text-copper dark:bg-copper-dark/15 dark:text-copper-dark',
  },
  {
    title: 'Essays & technical content',
    description:
      'Technology explainers, business analysis, UX copy, and cultural essays written with a distinct human point of view.',
    linkLabel: 'Read 2-minute samples',
    path: '/samples',
    icon: PenTool,
    accentClass: 'bg-teal/10 text-teal dark:bg-teal-dark/15 dark:text-teal-dark',
  },
];

export default function HomeView({onNavigate, onSelectEssay}: HomeViewProps) {
  const featuredWork = CASE_STUDIES.slice(0, 4);
  const archiveWork = CASE_STUDIES.slice(4);
  const teaserEssays = EDITORIAL_ESSAYS.slice(0, 3);

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text transition-colors overflow-hidden">
      {/* 1. Hero: Vibrant ambient backdrop + Outfit headline + stylish pill buttons */}
      <section className="relative mx-auto w-full max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 lg:pt-20 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-teal/10 blur-3xl dark:bg-teal/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-copper/10 blur-3xl dark:bg-copper-dark/10"
        />

        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal yOffset={16}>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-teal dark:text-teal-dark">
                <Sparkles className="h-3.5 w-3.5 text-copper dark:text-copper-dark" aria-hidden="true" />
                <span>{SITE_INFO.availability}</span>
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[68px]">
                Clear writing for{' '}
                <span className="text-teal dark:text-teal-dark">complicated</span> systems.
              </h1>

              <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-slate-copy dark:text-dark-text/85">
                I’m Abdul Adama, a Computer Science graduate who builds backend software and writes
                about how systems work. Technical documentation, Master’s research proposals, and
                essays people grasp on the first read.
              </p>

              <p className="mt-3 font-display text-base sm:text-lg font-medium text-ink/75 dark:text-dark-text/75">
                {SITE_INFO.supportingLine}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/work')}
                  className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-7 py-3 text-sm font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-md shadow-teal/25 hover:shadow-lg hover:shadow-teal/35 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                >
                  <span>See my work</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/resume')}
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-6 py-3 text-sm font-semibold text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark hover:-translate-y-0.5 shadow-xs transition-all duration-200 whitespace-nowrap"
                >
                  <FileText
                    className="h-4 w-4 text-teal dark:text-teal-dark transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>Read my resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/samples')}
                  className="group inline-flex min-h-[46px] items-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold text-teal dark:text-teal-dark hover:bg-teal/8 dark:hover:bg-teal-dark/15 transition-colors whitespace-nowrap"
                >
                  <span>Quick writing samples</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12} yOffset={24}>
              <div className="relative h-[380px] sm:h-[440px] lg:h-[490px] overflow-hidden rounded-2xl border border-rule dark:border-dark-border bg-paper-deep dark:bg-dark-surface shadow-xl shadow-ink/5 dark:shadow-black/30">
                <EditorialImage
                  src={SITE_INFO.heroImage}
                  alt="Abdulrahman Suleiman Adama working at a wooden desk beside books and an open notebook"
                  fallbackTitle={SITE_INFO.fullName}
                  fallbackSubtitle={SITE_INFO.primaryIdentity}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-bg/85 via-dark-bg/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-display text-xl font-semibold text-white">
                    {SITE_INFO.fullName}
                  </p>
                  <p className="mt-1 text-xs font-medium text-white/80">
                    {SITE_INFO.primaryIdentity} · Nigeria
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. What I Bring: Structured Capability Cards with Icons */}
      <section className="border-t border-rule dark:border-dark-border py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                  What I bring to the page
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-[1.1] tracking-tight">
                  Different subjects. One habit: understanding the work before explaining it.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-copy dark:text-dark-text/75">
                  I studied Computer Science at AFIT Kaduna, contributed to research and
                  implementation planning with NITDA, built backend applications in Python and
                  TypeScript, and spent the past two years writing across software documentation,
                  academic projects, and independent essays.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="group inline-flex min-h-[42px] shrink-0 self-start lg:self-auto items-center gap-2 rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-2.5 text-sm font-semibold text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-all hover:-translate-y-0.5"
              >
                <span>More about my background</span>
                <ArrowRight
                  className="h-4 w-4 text-teal dark:text-teal-dark transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-y border-rule dark:border-dark-border divide-y md:divide-y-0 md:divide-x divide-rule dark:divide-dark-border">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={i * 0.08} className="h-full">
                  <div className="group flex h-full flex-col justify-between py-8 md:px-8 first:md:pl-0 last:md:pr-0">
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${cap.accentClass}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-medium text-slate-copy/70 dark:text-dark-text/50 tabular-nums">
                          0{i + 1}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-semibold leading-snug">
                        {cap.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/75">
                        {cap.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(cap.path)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal dark:text-teal-dark hover:underline"
                      >
                        <span>{cap.linkLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Selected Work: Image-rich 2x2 Project Cards + Compact Archive Row Cards */}
      <section className="border-t border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-surface/40 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                  Selected work
                </p>
                <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold leading-[1.04] tracking-tight">
                  Real projects, clearly documented.
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/skills')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-2 text-xs font-semibold text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
                >
                  <Layers className="h-3.5 w-3.5 text-copper dark:text-copper-dark" aria-hidden="true" />
                  <span>Skills inventory</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/work')}
                  className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-ink dark:bg-dark-text px-5 py-2 text-xs font-semibold text-white dark:text-dark-bg hover:bg-teal dark:hover:bg-teal-dark transition-colors whitespace-nowrap"
                >
                  <span>All case studies</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </Reveal>

          {/* 4 Featured Project Cards with Visual Thumbnails */}
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {featuredWork.map((project, idx) => (
              <Reveal key={project.slug} delay={(idx % 2) * 0.08} className="h-full">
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

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-copy dark:text-dark-text/70">
                        <span className="font-semibold text-teal dark:text-teal-dark">
                          {project.category} · {project.role}
                        </span>
                        <span className="font-mono tabular-nums">{project.readTime}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold leading-tight">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/work/${project.slug}`)}
                          className="text-left hover:text-teal dark:hover:text-teal-dark transition-colors"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {project.oneLiner}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-rule/80 dark:border-dark-border pt-4">
                      <span className="text-xs text-slate-copy dark:text-dark-text/65 truncate">
                        {project.skills.slice(0, 3).join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/work/${project.slug}`)}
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

          {/* Remaining 2 Projects as Neat Matched Cards */}
          {archiveWork.length > 0 && (
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              {archiveWork.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.08} className="h-full">
                  <article className="group flex h-full flex-col justify-between rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6 shadow-xs hover:-translate-y-1 hover:border-teal/40 dark:hover:border-teal-dark/50 transition-all duration-300">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-copy dark:text-dark-text/70">
                        <span className="font-semibold text-teal dark:text-teal-dark">
                          {project.category} · {project.role}
                        </span>
                        <span className="font-mono tabular-nums">{project.number}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/work/${project.slug}`)}
                          className="text-left hover:text-teal dark:hover:text-teal-dark transition-colors"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {project.oneLiner}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-rule/80 dark:border-dark-border pt-4">
                      <span className="text-xs text-slate-copy dark:text-dark-text/65">
                        {project.timeframe}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/work/${project.slug}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal dark:text-teal-dark hover:underline"
                      >
                        <span>Read case study</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Collaborator Testimonial Carousel */}
      <TestimonialCarousel onNavigate={onNavigate} />

      {/* 5. Nervy Noise Dark Contrast Band with Essay Cards */}
      <section className="bg-dark-bg text-dark-text py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-semibold lowercase text-copper-dark">
                  <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>nervy noise · independent writing</span>
                </div>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-[1.05] tracking-tight text-white">
                  I also write for the love of it.
                </h2>
                <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-dark-text/80">
                  Away from technical specs and academic proposals, I publish essays on Substack
                  under Nervy Noise about Nigerian society, culture, football, film, and the small
                  things people rarely say out loud.
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 aspect-[16/10] shadow-xl">
                  <EditorialImage
                    src={SITE_INFO.deskImage}
                    alt="Handwritten notebooks and essay drafts on a desk"
                    fallbackTitle="Nervy Noise"
                    fallbackSubtitle="Independent essays on Substack"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {teaserEssays.length > 0 && (
            <div className="mt-12 space-y-6">
              {/* Featured Lead Essay */}
              <Reveal>
                <article className="group rounded-2xl border border-white/15 bg-dark-surface p-7 sm:p-10 hover:border-teal-dark/60 transition-colors">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-3 text-xs lowercase text-teal-dark">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          featured · {teaserEssays[0].category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-dark-text/60">
                          {teaserEssays[0].publishedDate}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-dark-text/60">{teaserEssays[0].readTime}</span>
                      </div>
                      <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold lowercase leading-[1.12] text-white">
                        <button
                          type="button"
                          onClick={() => onSelectEssay(teaserEssays[0])}
                          className="text-left hover:text-teal-dark transition-colors"
                        >
                          {teaserEssays[0].title}
                        </button>
                      </h3>
                      <p className="mt-3 text-base lowercase leading-relaxed text-dark-text/80">
                        {teaserEssays[0].summary}
                      </p>
                    </div>
                    <div className="lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-3 text-xs lowercase">
                      <button
                        type="button"
                        onClick={() => onSelectEssay(teaserEssays[0])}
                        className="rounded-full bg-teal-dark px-5 py-2.5 font-semibold text-dark-bg hover:bg-white transition-colors"
                      >
                        read excerpt
                      </button>
                      <a
                        href={teaserEssays[0].externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2.5 text-dark-text/80 hover:border-white hover:text-white transition-colors"
                      >
                        <span>substack</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>

              {/* Two Companion Essays */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {teaserEssays.slice(1).map((essay, idx) => (
                  <Reveal key={essay.id} delay={idx * 0.08} className="h-full">
                    <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-dark-surface p-6 sm:p-7 hover:-translate-y-1 hover:border-teal-dark/60 transition-all duration-300">
                      <div>
                        <div className="flex items-center justify-between text-xs lowercase text-teal-dark">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            {essay.category}
                          </span>
                          <span className="font-mono text-dark-text/60">{essay.readTime}</span>
                        </div>
                        <h3 className="mt-3 font-serif text-2xl sm:text-[26px] font-semibold lowercase leading-snug text-white">
                          <button
                            type="button"
                            onClick={() => onSelectEssay(essay)}
                            className="text-left hover:text-teal-dark transition-colors"
                          >
                            {essay.title}
                          </button>
                        </h3>
                        <p className="mt-2.5 text-sm lowercase leading-relaxed text-dark-text/75">
                          {essay.summary}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs lowercase">
                        <button
                          type="button"
                          onClick={() => onSelectEssay(essay)}
                          className="rounded-full bg-white/10 px-4 py-1.5 font-semibold text-white hover:bg-teal-dark hover:text-dark-bg transition-colors"
                        >
                          read excerpt
                        </button>
                        <a
                          href={essay.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-dark-text/70 hover:text-white transition-colors"
                        >
                          <span>substack</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <Reveal delay={0.15}>
            <div className="mt-10">
              <button
                type="button"
                onClick={() => onNavigate('/writing')}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-dark-surface px-6 py-2.5 text-sm font-semibold lowercase text-white hover:border-teal-dark hover:bg-teal-dark hover:text-dark-bg transition-all"
              >
                <span>browse all nervy noise essays</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. FAQ Accordion Section */}
      <FaqSection onNavigate={onNavigate} />

      {/* 7. Closing Invite Card */}
      <section className="bg-paper dark:bg-dark-bg py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-8 sm:p-12 shadow-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal/10 blur-3xl dark:bg-teal/20"
              />
              <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                    Let’s talk
                  </p>
                  <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-tight">
                    Have something complicated that needs explaining?
                  </h2>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    Whether it is a Master’s project, a research proposal, technical documentation,
                    or an editorial piece, send a note and tell me what you are working on.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-7 py-3 text-sm font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-md shadow-teal/25 hover:-translate-y-0.5 transition-all whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email me</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-6 py-3 text-sm font-semibold hover:border-teal dark:hover:border-teal-dark hover:-translate-y-0.5 transition-all whitespace-nowrap"
                    >
                      <span>Explore services</span>
                    </button>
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
