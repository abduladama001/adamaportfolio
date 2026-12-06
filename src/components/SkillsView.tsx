import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Feather,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Layout,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {SKILL_GROUPS} from '../data/portfolioData';
import {Reveal} from './Reveal';

interface SkillsViewProps {
  onNavigate: (path: string) => void;
}

const SKILL_ICONS: Record<string, typeof Terminal> = {
  'tech-docs': Terminal,
  'academic-research': GraduationCap,
  'proposals-business': FileSpreadsheet,
  'ux-writing': Layout,
  'editorial-copy': Feather,
  'editing-qa': ShieldCheck,
  'research-data': BarChart3,
  'software-dev': Code2,
  'it-systems': Server,
  'languages-style': Globe,
};

export default function SkillsView({onNavigate}: SkillsViewProps) {
  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      <section className="mx-auto w-full max-w-[1200px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
            Skills Inventory
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight">
            Writing craft grounded in engineering and research.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
            Rather than progress bars or arbitrary ratings, here is what I work with and where you
            can read the evidence.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = SKILL_ICONS[group.id] || Terminal;
            return (
              <Reveal key={group.id} delay={(idx % 2) * 0.06} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-6 sm:p-8 shadow-xs hover:border-teal/40 dark:hover:border-teal-dark/50 transition-colors">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal dark:bg-teal-dark/15 dark:text-teal-dark">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-copy/70 dark:text-dark-text/55 tabular-nums">
                        {group.number}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-2xl sm:text-3xl font-bold leading-tight">
                      {group.title}
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                      {group.statement}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-rule/80 dark:border-dark-border pt-5 sm:grid-cols-2 text-sm text-slate-copy dark:text-dark-text/85">
                      {group.items.map((item, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal dark:text-teal-dark"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-rule/80 dark:border-dark-border pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/${group.evidenceRoute}`)}
                      className="group inline-flex items-center gap-1.5 rounded-full bg-paper-deep dark:bg-dark-bg px-4 py-2 text-xs font-semibold text-teal dark:text-teal-dark hover:bg-teal hover:text-white dark:hover:bg-teal-dark dark:hover:text-dark-bg transition-colors"
                    >
                      <span>{group.evidenceLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
