import {ArrowLeft} from 'lucide-react';
import {Reveal} from './Reveal';

interface NotFoundViewProps {
  onNavigate: (path: string) => void;
}

export default function NotFoundView({onNavigate}: NotFoundViewProps) {
  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 py-24 sm:px-8">
      <Reveal>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
          Error / 404
        </p>
        <h1 className="mt-4 font-display text-5xl sm:text-6xl font-bold tracking-[-0.045em]">
          Page not found.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
          The route you requested does not exist on this portfolio. Use one of the links below to
          return to the portfolio chooser or open either side directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Portfolio Chooser</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/writer')}
            className="inline-flex min-h-[46px] items-center border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
          >
            <span>Writing Home</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/dev')}
            className="inline-flex min-h-[46px] items-center border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
          >
            <span>Developer Home</span>
          </button>
        </div>
      </Reveal>
    </section>
  );
}
