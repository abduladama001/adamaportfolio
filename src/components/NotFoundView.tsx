import {ArrowLeft} from 'lucide-react';
import {Reveal} from './Reveal';

interface NotFoundViewProps {
  onNavigate: (path: string) => void;
}

export default function NotFoundView({onNavigate}: NotFoundViewProps) {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-5 py-24 sm:px-8">
      <Reveal>
        <p className="font-mono text-xs font-semibold text-teal dark:text-teal-dark">404</p>
        <h1 className="mt-4 font-display text-5xl sm:text-6xl font-bold">Page not found.</h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
          The route you requested does not exist on this portfolio. Use one of the links below to
          return to the portfolio chooser or open either side directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark px-7 py-3 text-sm font-semibold text-white dark:text-dark-bg shadow-md shadow-teal/20 hover:-translate-y-0.5 transition-all"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Portfolio Chooser</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/writer')}
            className="inline-flex min-h-[46px] items-center rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-6 py-3 text-sm font-semibold hover:border-teal dark:hover:border-teal-dark transition-colors"
          >
            <span>Writing Home</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/dev')}
            className="inline-flex min-h-[46px] items-center rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-6 py-3 text-sm font-semibold hover:border-copper dark:hover:border-copper-dark transition-colors"
          >
            <span>Developer Home</span>
          </button>
        </div>
      </Reveal>
    </section>
  );
}
