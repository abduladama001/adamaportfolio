import {useState} from 'react';
import {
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
} from 'lucide-react';
import {SITE_INFO, WRITING_SAMPLES, WritingSample} from '../data/portfolioData';
import {downloadProposalSamplePdf} from '../utils/pdfGenerator';
import CodeBlock from './CodeBlock';
import EditorialImage from './EditorialImage';
import {Reveal} from './Reveal';

interface SamplesViewProps {
  onNavigate: (path: string) => void;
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

export default function SamplesView({onNavigate}: SamplesViewProps) {
  const [group, setGroup] = useState<string>('All');
  const [query, setQuery] = useState('');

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
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-12 border-b border-rule dark:border-dark-border">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                Writing Samples
              </p>
              <h1 className="mt-4 font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight">
                Short pieces you can read in two minutes.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
                Excerpts across API references, Master’s research proposals, literature reviews, UX
                microcopy, business analysis, and essays.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => downloadProposalSamplePdf()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-6 py-2.5 text-xs font-semibold text-white dark:text-dark-bg dark:hover:text-white shadow-sm shadow-teal/20 hover:-translate-y-0.5 transition-all"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Master’s proposal sample (PDF)</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-rule dark:border-dark-border aspect-[4/3] bg-paper-deep dark:bg-dark-surface shadow-md">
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
                  className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold border transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-teal dark:bg-teal-dark text-white dark:text-dark-bg border-teal dark:border-teal-dark shadow-sm shadow-teal/20'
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
              className="h-10 w-full rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface pl-10 pr-4 text-sm text-ink dark:text-dark-text placeholder:text-slate-copy/70 dark:placeholder:text-dark-text/50"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface py-14 text-center">
            <p className="font-display text-2xl font-semibold">No samples match your search.</p>
            <button
              type="button"
              onClick={() => {
                setGroup('All');
                setQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-full bg-teal dark:bg-teal-dark px-6 py-2 text-xs font-semibold text-white dark:text-dark-bg"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filtered.map((sample: WritingSample, idx) => {
              const Icon = getSampleIcon(sample.category);
              return (
                <Reveal key={sample.id} delay={(idx % 2) * 0.05}>
                  <article
                    id={sample.id}
                    className="scroll-mt-24 rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6 sm:p-9 shadow-xs hover:border-teal/35 dark:hover:border-teal-dark/45 transition-colors"
                  >
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                      {/* Left Context Column */}
                      <div className="lg:col-span-4 space-y-5">
                        <div className="flex items-center justify-between">
                          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal dark:bg-teal-dark/15 dark:text-teal-dark">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-xs text-slate-copy/70 dark:text-dark-text/55 tabular-nums">
                            {sample.number} · {sample.readTime}
                          </span>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-teal dark:text-teal-dark">
                            {sample.category}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-slate-copy dark:text-dark-text/65">
                            Origin:{' '}
                            {sample.selfInitiated
                              ? 'Portfolio Demonstration'
                              : sample.filterGroup === 'Academic Writing' ||
                                  sample.filterGroup === 'Proposals & Project Writing'
                                ? 'Research Sample'
                                : 'Project Documentation'}
                          </p>
                        </div>

                        <div className="border-t border-rule dark:border-dark-border pt-4 space-y-3 text-sm">
                          <div>
                            <p className="text-xs font-semibold text-ink dark:text-dark-text">
                              Audience
                            </p>
                            <p className="mt-0.5 text-slate-copy dark:text-dark-text/75">
                              {sample.intendedAudience}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-ink dark:text-dark-text">
                              Goal
                            </p>
                            <p className="mt-0.5 text-slate-copy dark:text-dark-text/75">
                              {sample.writingObjective}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {sample.id === 'sample-cs-research-proposal' && (
                            <button
                              type="button"
                              onClick={() => downloadProposalSamplePdf()}
                              className="inline-flex items-center gap-1.5 rounded-full bg-teal/10 dark:bg-teal-dark/15 px-4 py-2 text-xs font-semibold text-teal dark:text-teal-dark hover:bg-teal hover:text-white dark:hover:bg-teal-dark dark:hover:text-dark-bg transition-colors"
                            >
                              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Download PDF sample</span>
                            </button>
                          )}

                          {sample.relatedCaseStudySlug && (
                            <button
                              type="button"
                              onClick={() => onNavigate(`/work/${sample.relatedCaseStudySlug}`)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-paper-deep dark:bg-dark-bg px-4 py-2 text-xs font-semibold text-teal dark:text-teal-dark hover:bg-teal hover:text-white dark:hover:bg-teal-dark dark:hover:text-dark-bg transition-colors"
                            >
                              <span>Read related case study</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Right Prose Column */}
                      <div className="lg:col-span-8 max-w-prose">
                        <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                          {sample.title}
                        </h2>

                        <p className="mt-3 text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                          {sample.contextNote}
                        </p>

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
                          <div className="mt-6 rounded-xl border border-rule/80 dark:border-dark-border bg-paper-deep/50 dark:bg-dark-bg/60 p-4">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-teal dark:text-teal-dark">
                              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>References</span>
                            </div>
                            <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-copy dark:text-dark-text/75">
                              {sample.citations.map((cite, cIdx) => (
                                <li key={cIdx}>{cite}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
