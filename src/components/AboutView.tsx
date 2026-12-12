import {ArrowRight, Briefcase, FileText, Globe, GraduationCap, PenTool} from 'lucide-react';
import {
  CURRENT_DESK_NOTE,
  EDUCATION_RECORD,
  EXPERIENCE_ENTRIES,
  SITE_INFO,
} from '../data/portfolioData';
import EditorialImage from './EditorialImage';
import {Reveal} from './Reveal';

interface AboutViewProps {
  onNavigate: (path: string) => void;
}

export default function AboutView({onNavigate}: AboutViewProps) {
  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      <section className="mx-auto w-full max-w-[1240px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
            01 / About
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl sm:text-6xl font-bold leading-[0.98] tracking-[-0.045em]">
            A technical mind. An editorial perspective. A curiosity about how things work.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4 space-y-6">
            <Reveal>
              <div className="overflow-hidden border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] aspect-[3/4] bg-paper-deep dark:bg-dark-surface">
                <EditorialImage
                  src={SITE_INFO.portraitImage}
                  alt="Portrait of Abdulrahman Suleiman Adama"
                  fallbackTitle={SITE_INFO.fullName}
                  fallbackSubtitle={SITE_INFO.primaryIdentity}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-5 sm:p-6 space-y-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Education</span>
                  </div>
                  <p className="mt-2 text-base font-semibold">{EDUCATION_RECORD.degree}</p>
                  <p className="text-sm text-slate-copy dark:text-dark-text/75">
                    {EDUCATION_RECORD.honours}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-copy dark:text-dark-text/75">
                    {EDUCATION_RECORD.institution} · {EDUCATION_RECORD.period}
                  </p>
                </div>

                <div className="border-t border-rule dark:border-dark-border pt-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    <span>Languages</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-copy dark:text-dark-text/80">
                    {EDUCATION_RECORD.languages.join(' · ')}
                  </p>
                </div>

                <div className="border-t border-rule dark:border-dark-border pt-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                    <PenTool className="h-4 w-4" aria-hidden="true" />
                    <span>{CURRENT_DESK_NOTE.heading}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-copy dark:text-dark-text/80">
                    {CURRENT_DESK_NOTE.focus}
                  </p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-slate-copy/75 dark:text-dark-text/65">
                    {CURRENT_DESK_NOTE.reading}
                  </p>
                </div>
              </div>
            </Reveal>
          </aside>

          <div className="lg:col-span-8 max-w-prose space-y-6 text-base sm:text-[17px] leading-[1.85] text-ink/90 dark:text-dark-text/85">
            <Reveal>
              <div className="space-y-6">
                <p>
                  I’m Abdulrahman Suleiman Adama, a writer and Computer Science graduate interested
                  in the relationship between technology, information and society.
                </p>
                <p>
                  My professional work sits at the intersection of technical communication, research
                  and writing. I enjoy understanding complex systems, organising information and
                  explaining ideas in ways people can follow.
                </p>
                <p>
                  My experience includes technical writing, software development, project
                  documentation and research-related work. Outside technical subjects, I write about
                  culture, business, sports, entertainment and the ideas shaping everyday life.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <blockquote className="my-8 border-y border-rule dark:border-dark-border border-l-4 border-l-[#7a5810] dark:border-l-[#d6a840] bg-white dark:bg-dark-surface px-6 py-7 font-serif italic text-2xl sm:text-3xl font-medium leading-snug text-ink dark:text-dark-text">
                “Whether I’m documenting an API, reviewing a research proposal or writing an essay,
                I approach the work with the same commitment to clarity and substance.”
              </blockquote>
            </Reveal>

            <Reveal>
              <p>
                I believe good writing requires more than good sentences. It requires understanding
                the subject, knowing the audience and being deliberate about what needs to be
                communicated.
              </p>
            </Reveal>

            <div className="pt-8 border-t border-rule dark:border-dark-border">
              <Reveal>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span>02 / Career timeline</span>
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                  Experience and placements
                </h2>
              </Reveal>

              <div className="mt-6 border-t border-rule dark:border-dark-border divide-y divide-rule dark:divide-dark-border">
                {EXPERIENCE_ENTRIES.map((exp, idx) => (
                  <Reveal key={exp.id} delay={idx * 0.05}>
                    <div className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                      <div className="sm:col-span-4">
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                          {exp.period}
                        </p>
                        <p className="mt-1 text-sm font-medium text-ink dark:text-dark-text">
                          {exp.organisation}
                        </p>
                      </div>
                      <div className="sm:col-span-8">
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                          {exp.role}
                        </h3>
                        <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/75">
                          {exp.highlights.join(' ')}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal>
              <div className="pt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/resume')}
                  className="group inline-flex min-h-[46px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View & download resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="group inline-flex min-h-[46px] items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
                >
                  <span>Get in touch</span>
                  <ArrowRight
                    className="h-4 w-4 text-teal dark:text-teal-dark transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
