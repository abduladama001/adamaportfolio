import {
  ArrowRight,
  BarChart3,
  Check,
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
      <section className="mx-auto w-full max-w-[1240px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
            01 / Skills Inventory
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl sm:text-6xl font-bold leading-[0.98] tracking-[-0.045em]">
            Writing craft grounded in engineering and research.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
            Rather than progress bars or arbitrary ratings, here is what I work with and where you
            can inspect the evidence.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = SKILL_ICONS[group.id] || Terminal;
            return (
              <Reveal key={group.id} delay={(idx % 2) * 0.05} className="h-full">
                <article className="flex h-full flex-col justify-between border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-6 sm:p-8 hover:border-teal/60 dark:hover:border-teal-dark/60 transition-colors">
                  <div>
                    <div className="flex items-center justify-between border-b border-rule/80 dark:border-dark-border pb-4">
                      <div className="inline-flex h-10 w-10 items-center justify-center border border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-bg text-teal dark:text-teal-dark">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-teal dark:text-teal-dark tabular-nums">
                        {group.number}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
                      {group.title}
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                      {group.statement}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-rule/80 dark:border-dark-border pt-5 sm:grid-cols-2 text-sm text-slate-copy dark:text-dark-text/85">
                      {group.items.map((item, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-2">
                          <Check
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
                      className="group inline-flex items-center gap-1.5 border border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-bg px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-[#7a5810] hover:bg-[#7a5810] hover:text-[#f6f5f1] dark:hover:border-[#d6a840] dark:hover:bg-[#d6a840] dark:hover:text-[#111315] transition-colors"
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
