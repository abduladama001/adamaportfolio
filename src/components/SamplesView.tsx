import {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Code2,
  Cpu,
  FileDown,
  FileText,
  GraduationCap,
  Layout,
  Newspaper,
  Search,
  X,
} from 'lucide-react';
import {SITE_INFO, WRITING_SAMPLES, WritingSample} from '../data/portfolioData';
import {downloadProposalSamplePdf} from '../utils/pdfGenerator';
import CodeBlock from './CodeBlock';
import EditorialImage from './EditorialImage';
import {Reveal} from './Reveal';

interface SamplesViewProps {
  onNavigate: (path: string) => void;
  activeAnchor?: string;
}

const SAMPLE_GROUPS = [
  'All',
  'Technical Documentation',
  'Proposals & Project Writing',
  'Academic Writing',
  'UX Writing',
  'Editorial & Content',
] as const;

function getSampleIcon(category: WritingSample['category']) {
  switch (category) {
    case 'Technical Documentation':
      return Code2;
    case 'Technology':
      return Cpu;
    case 'Academic':
    case 'Academic Research':
      return GraduationCap;
    case 'Business':
      return Briefcase;
    case 'UX Writing':
      return Layout;
    case 'Editorial':
      return Newspaper;
    default:
      return BookOpen;
  }
}

function getSampleOrigin(sample: WritingSample): string {
  if (sample.selfInitiated) return 'Portfolio Demonstration';
  if (
    sample.filterGroup === 'Academic Writing' ||
    sample.filterGroup === 'Proposals & Project Writing'
  ) {
    return 'Research Sample';
  }
  return 'Project Documentation';
}

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-ink dark:text-dark-text">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

interface SampleReaderModalProps {
  sample: WritingSample | null;
  samplesList: WritingSample[];
  onSelectSample: (sample: WritingSample) => void;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

function SampleReaderModal({
  sample,
  samplesList,
  onSelectSample,
  onClose,
  onNavigate,
}: SampleReaderModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!sample) return;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [sample, onClose]);

  useEffect(() => {
    if (sample && dialogRef.current) {
      dialogRef.current.scrollTop = 0;
    }
  }, [sample?.id]);

  if (!sample) return null;

  const Icon = getSampleIcon(sample.category);
  const currentIdx = samplesList.findIndex((item) => item.id === sample.id);
  const prevSample = currentIdx > 0 ? samplesList[currentIdx - 1] : null;
  const nextSample =
    currentIdx >= 0 && currentIdx < samplesList.length - 1 ? samplesList[currentIdx + 1] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/85 p-4 sm:p-6 backdrop-blur-xs"
    >
      <div
        ref={dialogRef}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-paper dark:bg-dark-surface p-6 sm:p-10 text-ink dark:text-dark-text shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-rule dark:border-dark-border pb-5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-copy dark:text-dark-text/70">
            <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{sample.category}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{sample.number}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{sample.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{getSampleOrigin(sample)}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close writing sample"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-rule dark:border-dark-border bg-white dark:bg-dark-bg text-ink dark:text-dark-text hover:border-[#7a5810] hover:bg-[#7a5810] hover:text-[#f6f5f1] dark:hover:border-[#d6a840] dark:hover:bg-[#d6a840] dark:hover:text-[#111315] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-6">
          <h2
            id="sample-modal-title"
            className="font-display text-2xl sm:text-4xl font-bold leading-[1.08] tracking-tight text-ink dark:text-dark-text"
          >
            {sample.title}
          </h2>

          <p className="mt-3 text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
            {sample.contextNote}
          </p>

          {/* Hairline-divided Audience & Goal context */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-y border-rule dark:border-dark-border py-4 text-sm sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                Audience
              </p>
              <p className="mt-1 text-slate-copy dark:text-dark-text/80">
                {sample.intendedAudience}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                Goal
              </p>
              <p className="mt-1 text-slate-copy dark:text-dark-text/80">
                {sample.writingObjective}
              </p>
            </div>
          </div>

          <div
            className={`mt-6 space-y-4 leading-[1.82] text-ink/90 dark:text-dark-text/90 ${
              sample.filterGroup === 'Editorial & Content'
                ? 'font-serif text-lg sm:text-[19px]'
                : 'text-base sm:text-[17px]'
            }`}
          >
            {sample.excerpt.map((para, pIdx) => (
              <p key={pIdx}>{renderInlineBold(para)}</p>
            ))}
          </div>

          {sample.codeBlock && (
            <CodeBlock
              label={sample.codeBlock.label}
              language={sample.codeBlock.language}
              code={sample.codeBlock.code}
            />
          )}

          {sample.citations && sample.citations.length > 0 && (
            <div className="mt-6 border-t border-rule dark:border-dark-border pt-5">
              <div className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>References</span>
              </div>
              <ul className="mt-2.5 space-y-1.5 font-mono text-xs leading-relaxed text-slate-copy dark:text-dark-text/75">
                {sample.citations.map((cite, cIdx) => (
                  <li key={cIdx}>{cite}</li>
                ))}
              </ul>
            </div>
          )}

          {(sample.id === 'sample-cs-research-proposal' || sample.relatedCaseStudySlug) && (
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-rule dark:border-dark-border pt-6">
              {sample.id === 'sample-cs-research-proposal' && (
                <button
                  type="button"
                  onClick={() => downloadProposalSamplePdf()}
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                >
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF sample</span>
                </button>
              )}
              {sample.relatedCaseStudySlug && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate(`/work/${sample.relatedCaseStudySlug}`);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-bg px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
                >
                  <span>Read related case study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-rule dark:border-dark-border pt-5">
            <div className="flex items-center gap-3">
              {prevSample && (
                <button
                  type="button"
                  onClick={() => onSelectSample(prevSample)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-rule dark:border-dark-border bg-white dark:bg-dark-bg px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-copy dark:text-dark-text/80 hover:border-teal dark:hover:border-teal-dark hover:text-teal dark:hover:text-teal-dark transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous ({prevSample.number})</span>
                </button>
              )}
              {nextSample && (
                <button
                  type="button"
                  onClick={() => onSelectSample(nextSample)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-rule dark:border-dark-border bg-white dark:bg-dark-bg px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-copy dark:text-dark-text/80 hover:border-teal dark:hover:border-teal-dark hover:text-teal dark:hover:text-teal-dark transition-colors whitespace-nowrap"
                >
                  <span>Next ({nextSample.number})</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center border border-rule dark:border-dark-border bg-white dark:bg-dark-bg px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-copy dark:text-dark-text/80 hover:border-ink dark:hover:border-dark-text hover:text-ink dark:hover:text-dark-text transition-colors whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SamplesView({onNavigate, activeAnchor}: SamplesViewProps) {
  const [group, setGroup] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [activeSample, setActiveSample] = useState<WritingSample | null>(null);

  useEffect(() => {
    if (!activeAnchor) return;
    const matched = WRITING_SAMPLES.find((s) => s.id === activeAnchor);
    if (matched) {
      setGroup('All');
      setQuery('');
      setActiveSample(matched);
    }
  }, [activeAnchor]);

  const filtered = WRITING_SAMPLES.filter((sample) => {
    const matchesGroup = group === 'All' || sample.filterGroup === group;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      sample.title.toLowerCase().includes(q) ||
      sample.category.toLowerCase().includes(q) ||
      sample.contextNote.toLowerCase().includes(q) ||
      sample.intendedAudience.toLowerCase().includes(q) ||
      sample.writingObjective.toLowerCase().includes(q) ||
      sample.excerpt.some((p) => p.toLowerCase().includes(q));
    return matchesGroup && matchesQuery;
  });

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      <section className="mx-auto w-full max-w-[1240px] px-5 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-12 border-b border-rule dark:border-dark-border">
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                01 / Writing Samples
              </p>
              <h1 className="mt-4 max-w-2xl font-display text-5xl sm:text-6xl font-bold leading-[0.98] tracking-[-0.045em]">
                Short pieces you can read in two minutes.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
                Select any sample summary below to read the full excerpt, code reference, or
                editorial edit across documentation, proposals, academic synthesis, UX copy, and
                essays.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => downloadProposalSamplePdf()}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Master’s proposal sample (PDF)</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] aspect-[4/3] lg:h-full bg-paper-deep dark:bg-dark-surface">
                <EditorialImage
                  src={SITE_INFO.researchImage}
                  alt="Printed research chapters, handwritten notes, and study documents arranged on a desk"
                  fallbackTitle="Research & Samples"
                  fallbackSubtitle="Technical, Academic & Editorial Excerpts"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Filters */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter writing samples">
            {SAMPLE_GROUPS.map((g) => {
              const active = group === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroup(g)}
                  aria-pressed={active}
                  className={`min-h-[38px] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#7a5810] dark:bg-[#d6a840] text-[#f6f5f1] dark:text-[#111315] border-[#7a5810] dark:border-[#d6a840]'
                      : 'border-rule dark:border-dark-border bg-white dark:bg-dark-surface text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark'
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-copy dark:text-dark-text/60"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter samples..."
              aria-label="Filter samples by keyword"
              className="h-10 w-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface pl-10 pr-4 font-mono text-xs text-ink dark:text-dark-text placeholder:text-slate-copy/70 dark:placeholder:text-dark-text/50"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-5 py-10 sm:px-8 sm:py-14">
        {filtered.length === 0 ? (
          <div className="border border-rule dark:border-dark-border bg-white dark:bg-dark-surface py-14 text-center">
            <p className="font-display text-2xl font-bold">No samples match your search.</p>
            <button
              type="button"
              onClick={() => {
                setGroup('All');
                setQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((sample: WritingSample, idx) => {
              const Icon = getSampleIcon(sample.category);
              return (
                <Reveal key={sample.id} delay={(idx % 2) * 0.04} className="h-full">
                  <article
                    id={sample.id}
                    className="group scroll-mt-24 flex h-full flex-col justify-between border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-6 sm:p-7 hover:border-teal/60 dark:hover:border-teal-dark/60 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveSample(sample)}
                      className="flex flex-1 flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      <div className="flex w-full items-center justify-between gap-3 font-mono text-xs text-slate-copy dark:text-dark-text/70">
                        <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{sample.category}</span>
                        </span>
                        <span className="tabular-nums text-slate-copy/75 dark:text-dark-text/55">
                          {sample.number} · {sample.readTime}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-xl sm:text-2xl font-bold leading-snug tracking-tight text-ink dark:text-dark-text group-hover:text-teal dark:group-hover:text-teal-dark transition-colors">
                        {sample.title}
                      </h2>

                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-copy dark:text-dark-text/80">
                        {sample.contextNote}
                      </p>

                      <p className="mt-4 text-xs leading-relaxed text-slate-copy/85 dark:text-dark-text/65">
                        <span className="font-mono uppercase tracking-wider font-semibold text-ink/80 dark:text-dark-text/80">
                          Audience:
                        </span>{' '}
                        {sample.intendedAudience}
                      </p>
                    </button>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule/80 dark:border-dark-border pt-4">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-copy/80 dark:text-dark-text/60">
                        {getSampleOrigin(sample)}
                      </span>

                      <div className="flex items-center gap-3">
                        {sample.relatedCaseStudySlug && (
                          <button
                            type="button"
                            onClick={() => onNavigate(`/work/${sample.relatedCaseStudySlug}`)}
                            className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-copy dark:text-dark-text/70 hover:text-teal dark:hover:text-teal-dark transition-colors whitespace-nowrap"
                          >
                            Case study
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveSample(sample)}
                          className="inline-flex items-center gap-1.5 border border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-bg px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink dark:text-dark-text group-hover:border-[#7a5810] group-hover:bg-[#7a5810] group-hover:text-[#f6f5f1] dark:group-hover:border-[#d6a840] dark:group-hover:bg-[#d6a840] dark:group-hover:text-[#111315] transition-colors whitespace-nowrap"
                        >
                          <span>Read sample</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>

      <SampleReaderModal
        sample={activeSample}
        samplesList={filtered.length > 0 ? filtered : WRITING_SAMPLES}
        onSelectSample={setActiveSample}
        onClose={() => setActiveSample(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
