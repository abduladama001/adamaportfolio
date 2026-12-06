import {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowRight, ChevronLeft, ChevronRight, Quote} from 'lucide-react';
import {TESTIMONIALS} from '../data/portfolioData';
import {Reveal} from './Reveal';

interface TestimonialCarouselProps {
  onNavigate: (path: string) => void;
}

export default function TestimonialCarousel({onNavigate}: TestimonialCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();

  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <section
      aria-label="Collaborator testimonials"
      className="border-t border-rule dark:border-dark-border bg-paper dark:bg-dark-bg py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                Feedback & Collaborations
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-tight">
                What teams and researchers say.
              </h2>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark hover:text-teal dark:hover:text-teal-dark hover:-translate-y-0.5 transition-all"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal text-white dark:text-dark-bg dark:hover:text-white shadow-sm shadow-teal/20 hover:-translate-y-0.5 transition-all"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-7 sm:p-11 shadow-xs">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={
                  shouldReduceMotion
                    ? {opacity: 0}
                    : {opacity: 0, x: direction * 24}
                }
                animate={{opacity: 1, x: 0}}
                exit={
                  shouldReduceMotion
                    ? {opacity: 0}
                    : {opacity: 0, x: direction * -24}
                }
                transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-copper/12 text-copper dark:bg-copper-dark/15 dark:text-copper-dark">
                      <Quote className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-teal dark:text-teal-dark">
                      {active.engagementType}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-slate-copy/70 dark:text-dark-text/55 tabular-nums">
                    0{activeIndex + 1} / 0{total}
                  </span>
                </div>

                <blockquote className="mt-6 max-w-4xl font-display text-xl sm:text-2xl lg:text-[26px] font-medium leading-[1.4] tracking-tight text-ink dark:text-dark-text">
                  “{active.quote}”
                </blockquote>

                <div className="mt-8 flex flex-col gap-5 border-t border-rule/80 dark:border-dark-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-base font-semibold text-ink dark:text-dark-text">
                      {active.authorLabel}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-copy dark:text-dark-text/75">
                      {active.organisation} · {active.deliverableTag}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(active.relatedRoute)}
                    className="group inline-flex self-start sm:self-auto items-center gap-1.5 rounded-full bg-paper-deep dark:bg-dark-bg px-5 py-2.5 text-xs font-semibold text-teal dark:text-teal-dark hover:bg-teal hover:text-white dark:hover:bg-teal-dark dark:hover:text-dark-bg transition-colors whitespace-nowrap"
                  >
                    <span>{active.relatedLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Indicators */}
            <div
              className="mt-7 flex items-center justify-between gap-4 border-t border-rule/60 dark:border-dark-border/60 pt-5"
              role="tablist"
              aria-label="Choose testimonial"
            >
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`View feedback from ${item.organisation}`}
                      onClick={() => handleSelect(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? 'w-8 bg-teal dark:bg-teal-dark'
                          : 'w-2.5 bg-rule dark:bg-dark-border hover:bg-teal/50 dark:hover:bg-teal-dark/50'
                      }`}
                    />
                  );
                })}
              </div>

              <span className="text-xs text-slate-copy/75 dark:text-dark-text/55">
                Engagement-verified summaries
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
