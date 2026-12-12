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
  },
  {
    title: 'Documentation developers trust',
    description:
      'READMEs, API references, setup guides, and system overviews written by someone who actually reads and writes the code.',
    linkLabel: 'See technical case studies',
    path: '/work',
    icon: Terminal,
  },
  {
    title: 'Essays & technical content',
    description:
      'Technology explainers, business analysis, UX copy, and cultural essays written with a distinct human point of view.',
    linkLabel: 'Read 2-minute samples',
    path: '/samples',
    icon: PenTool,
  },
];

export default function HomeView({onNavigate, onSelectEssay}: HomeViewProps) {
  const featuredWork = CASE_STUDIES.slice(0, 4);
  const archiveWork = CASE_STUDIES.slice(4);
  const teaserEssays = EDITORIAL_ESSAYS.slice(0, 3);

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text transition-colors overflow-hidden">
      {/* 1. Swiss Editorial Hero */}
      <section className="mx-auto w-full max-w-[1240px] px-5 pt-12 pb-16 sm:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal yOffset={12}>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{SITE_INFO.availability}</span>
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-5xl font-bold leading-[0.96] tracking-[-0.055em] sm:text-6xl lg:text-[72px]">
                Clear writing for{' '}
                <span className="text-teal dark:text-teal-dark">complicated</span> systems.
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-copy dark:text-dark-text/85">
                I’m {SITE_INFO.fullName}, a Computer Science graduate who builds backend software
                and writes about how systems work. Technical documentation, Master’s research
                proposals, and essays readers grasp on the first pass.
              </p>

              <p className="mt-3 font-mono text-xs uppercase tracking-[0.06em] text-slate-copy/85 dark:text-dark-text/65">
                {SITE_INFO.supportingLine}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/work')}
                  className="group inline-flex min-h-[46px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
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
                  className="group inline-flex min-h-[46px] items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
                >
                  <FileText className="h-4 w-4 text-teal dark:text-teal-dark" aria-hidden="true" />
                  <span>Read my resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/samples')}
                  className="group inline-flex min-h-[46px] items-center gap-1.5 px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:underline whitespace-nowrap"
                >
                  <span>Quick writing samples</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex">
            <Reveal delay={0.08} yOffset={16} className="w-full">
              <div className="relative h-[380px] sm:h-[440px] lg:h-full lg:min-h-[470px] overflow-hidden border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-paper-deep dark:bg-dark-surface">
                <EditorialImage
                  src={SITE_INFO.portraitImage}
                  alt="Portrait of Abdulrahman Suleiman Adama"
                  fallbackTitle={SITE_INFO.fullName}
                  fallbackSubtitle={SITE_INFO.primaryIdentity}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111315]/90 via-[#111315]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-[#111315]/75 backdrop-blur-xs p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-bold tracking-tight text-[#eae7df]">
                        {SITE_INFO.fullName}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#d6a840]">
                        {SITE_INFO.primaryIdentity}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#eae7df]/70">
                      {SITE_INFO.location}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. What I Bring: Hairline Divided Columns */}
      <section className="border-t border-rule dark:border-dark-border py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                  01 / What I bring to the page
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-[1.05] tracking-[-0.04em]">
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
                className="group inline-flex min-h-[42px] shrink-0 self-start lg:self-auto items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
              >
                <span>More about my background</span>
                <ArrowRight
                  className="h-4 w-4 text-teal dark:text-teal-dark transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface divide-y md:divide-y-0 md:divide-x divide-rule dark:divide-dark-border">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={i * 0.06} className="h-full">
                  <div className="group flex h-full flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between border-b border-rule/80 dark:border-dark-border pb-4">
                        <div className="inline-flex h-9 w-9 items-center justify-center border border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-bg text-teal dark:text-teal-dark">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-teal dark:text-teal-dark tabular-nums">
                          0{i + 1}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-tight">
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
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:underline"
                      >
                        <span>{cap.linkLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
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

      {/* 3. Selected Work: Sharp 2x2 Project Cards + Companion Archive */}
      <section className="border-t border-rule dark:border-dark-border bg-paper-deep/55 dark:bg-dark-surface/35 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                  02 / Selected work
                </p>
                <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold leading-[1.02] tracking-[-0.045em]">
                  Real projects, clearly documented.
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/skills')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
                >
                  <Layers className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                  <span>Skills inventory</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/work')}
                  className="group inline-flex min-h-[40px] items-center gap-1.5 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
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

          {/* 4 Featured Project Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredWork.map((project, idx) => (
              <Reveal key={project.slug} delay={(idx % 2) * 0.06} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface hover:border-teal/60 dark:hover:border-teal-dark/60 transition-colors">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/work/${project.slug}`)}
                    aria-label={`Open ${project.title} case study`}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-rule dark:border-dark-border bg-paper-deep dark:bg-dark-bg text-left"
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
                      <div className="flex items-center justify-between font-mono text-xs text-slate-copy dark:text-dark-text/70">
                        <span className="font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                          {project.category} · {project.role}
                        </span>
                        <span className="tabular-nums">{project.readTime}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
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
                      <span className="font-mono text-[11px] text-slate-copy dark:text-dark-text/65 truncate">
                        {project.skills.slice(0, 3).join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/work/${project.slug}`)}
                        className="inline-flex shrink-0 items-center gap-1.5 border border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-bg px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink dark:text-dark-text group-hover:border-[#7a5810] group-hover:bg-[#7a5810] group-hover:text-[#f6f5f1] dark:group-hover:border-[#d6a840] dark:group-hover:bg-[#d6a840] dark:group-hover:text-[#111315] transition-colors whitespace-nowrap"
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

          {/* Remaining Projects */}
          {archiveWork.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {archiveWork.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.06} className="h-full">
                  <article className="group flex h-full flex-col justify-between border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6 hover:border-teal/55 dark:hover:border-teal-dark/55 transition-colors">
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-slate-copy dark:text-dark-text/70">
                        <span className="font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                          {project.category} · {project.role}
                        </span>
                        <span className="tabular-nums">{project.number}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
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
                      <span className="font-mono text-xs text-slate-copy dark:text-dark-text/65">
                        {project.timeframe}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/work/${project.slug}`)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:underline"
                      >
                        <span>Read case study</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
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

      {/* 5. Independent Writing Ink Contrast Band */}
      <section className="border-t border-rule dark:border-dark-border bg-[#111315] text-[#eae7df] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#d6a840]">
                  <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>03 / Substack · Independent writing</span>
                </div>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-[1.03] tracking-[-0.045em] text-[#eae7df]">
                  I also write for the love of it.
                </h2>
                <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#a3a7a9]">
                  Away from technical specs and academic proposals, I publish essays on Substack
                  about Nigerian society, culture, football, film, and the small things people
                  rarely say out loud.
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <div className="w-full max-w-md overflow-hidden border border-[#34393c] border-t-2 border-t-[#d6a840] aspect-[16/10] bg-[#191c1f]">
                  <EditorialImage
                    src={SITE_INFO.deskImage}
                    alt="Handwritten notebooks and essay drafts on a desk"
                    fallbackTitle="Substack Essays"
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
                <article className="group border border-[#34393c] border-t-2 border-t-[#d6a840] bg-[#191c1f] p-7 sm:p-10 hover:border-[#d6a840]/60 transition-colors">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#d6a840]">
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          Featured · {teaserEssays[0].category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#a3a7a9]">{teaserEssays[0].publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#a3a7a9] tabular-nums">{teaserEssays[0].readTime}</span>
                      </div>
                      <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-[1.1] tracking-tight text-[#eae7df]">
                        <button
                          type="button"
                          onClick={() => onSelectEssay(teaserEssays[0])}
                          className="text-left hover:text-[#d6a840] transition-colors"
                        >
                          {teaserEssays[0].title}
                        </button>
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#a3a7a9]">
                        {teaserEssays[0].summary}
                      </p>
                    </div>
                    <div className="lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectEssay(teaserEssays[0])}
                        className="bg-[#d6a840] hover:bg-[#e2ba5c] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors"
                      >
                        Read excerpt
                      </button>
                      <a
                        href={teaserEssays[0].externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border border-[#34393c] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#eae7df] hover:border-[#d6a840] hover:text-[#d6a840] transition-colors"
                      >
                        <span>Substack</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>

              {/* Two Companion Essays */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {teaserEssays.slice(1).map((essay, idx) => (
                  <Reveal key={essay.id} delay={idx * 0.06} className="h-full">
                    <article className="group flex h-full flex-col justify-between border border-[#34393c] bg-[#191c1f] p-6 sm:p-7 hover:border-[#d6a840]/60 transition-colors">
                      <div>
                        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#d6a840]">
                          <span className="inline-flex items-center gap-1.5 font-semibold">
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            {essay.category}
                          </span>
                          <span className="text-[#a3a7a9] tabular-nums">{essay.readTime}</span>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-[#eae7df]">
                          <button
                            type="button"
                            onClick={() => onSelectEssay(essay)}
                            className="text-left hover:text-[#d6a840] transition-colors"
                          >
                            {essay.title}
                          </button>
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#a3a7a9]">
                          {essay.summary}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-[#34393c] pt-4">
                        <button
                          type="button"
                          onClick={() => onSelectEssay(essay)}
                          className="border border-[#34393c] bg-[#111315] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#eae7df] hover:border-[#d6a840] hover:bg-[#d6a840] hover:text-[#111315] transition-colors"
                        >
                          Read excerpt
                        </button>
                        <a
                          href={essay.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#a3a7a9] hover:text-[#d6a840] transition-colors"
                        >
                          <span>Substack</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <Reveal delay={0.12}>
            <div className="mt-10">
              <button
                type="button"
                onClick={() => onNavigate('/writing')}
                className="group inline-flex min-h-[44px] items-center gap-2 border border-[#34393c] bg-[#191c1f] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#eae7df] hover:border-[#d6a840] hover:bg-[#d6a840] hover:text-[#111315] transition-colors"
              >
                <span>Browse all independent essays</span>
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

      {/* 7. Closing Invite Panel */}
      <section className="border-t border-rule dark:border-dark-border bg-paper dark:bg-dark-bg py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <div className="border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-8 sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                    05 / Next step
                  </p>
                  <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.03] tracking-[-0.045em]">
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
                      className="group inline-flex min-h-[46px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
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
                      className="inline-flex min-h-[46px] items-center gap-2 border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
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
