import {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowRight, ChevronDown, HelpCircle} from 'lucide-react';
import {FAQ_ITEMS} from '../data/portfolioData';
import {Reveal} from './Reveal';

interface FaqSectionProps {
  onNavigate: (path: string) => void;
}

export default function FaqSection({onNavigate}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-label="Frequently asked questions"
      className="border-t border-rule dark:border-dark-border bg-paper-deep/55 dark:bg-dark-surface/35 py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="lg:sticky lg:top-24">
                <div className="inline-flex h-10 w-10 items-center justify-center border border-rule dark:border-dark-border bg-white dark:bg-dark-surface text-teal dark:text-teal-dark">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </div>

                <p className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
                  04 / Questions & Clarity
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold leading-[1.06] tracking-[-0.04em]">
                  Frequently asked questions.
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                  Straight answers on how I work with postgraduate researchers, engineering teams,
                  and editorial partners.
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="group mt-6 inline-flex min-h-[44px] items-center gap-2 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
                >
                  <span>Ask a different question</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-teal dark:text-teal-dark transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <div
                    className={`border bg-white dark:bg-dark-surface transition-colors ${
                      isOpen
                        ? 'border-[#7a5810] dark:border-[#d6a840]'
                        : 'border-rule dark:border-dark-border hover:border-teal/50 dark:hover:border-teal-dark/50'
                    }`}
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left"
                    >
                      <div>
                        <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                          {item.topic}
                        </span>
                        <span className="mt-1 block font-display text-lg sm:text-xl font-bold leading-snug tracking-tight text-ink dark:text-dark-text">
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-200 ${
                          isOpen
                            ? 'border-[#7a5810] bg-[#7a5810] text-[#f6f5f1] dark:border-[#d6a840] dark:bg-[#d6a840] dark:text-[#111315] rotate-180'
                            : 'border-rule dark:border-dark-border text-slate-copy dark:text-dark-text/75'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: -6}}
                          animate={{opacity: 1, y: 0}}
                          exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -6}}
                          transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                          className="border-t border-rule/70 dark:border-dark-border/80 px-5 pt-4 pb-6 sm:px-6"
                        >
                          <p className="text-sm sm:text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
