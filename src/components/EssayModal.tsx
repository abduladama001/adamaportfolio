import {useEffect, useRef} from 'react';
import {ArrowUpRight, BookOpen, X} from 'lucide-react';
import {EditorialEssay} from '../data/portfolioData';

interface EssayModalProps {
  essay: EditorialEssay | null;
  onClose: () => void;
}

export default function EssayModal({essay, onClose}: EssayModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!essay) return;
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
  }, [essay, onClose]);

  if (!essay) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="essay-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/85 p-4 sm:p-6 backdrop-blur-xs"
    >
      <div
        ref={dialogRef}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-paper dark:bg-dark-surface text-ink dark:text-dark-text p-6 sm:p-10 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-rule dark:border-dark-border pb-5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-copy dark:text-dark-text/70">
            <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {essay.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{essay.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{essay.readTime}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close essay preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-rule dark:border-dark-border bg-white dark:bg-dark-bg text-ink dark:text-dark-text hover:border-[#7a5810] hover:bg-[#7a5810] hover:text-[#f6f5f1] dark:hover:border-[#d6a840] dark:hover:bg-[#d6a840] dark:hover:text-[#111315] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-6">
          <h2
            id="essay-modal-title"
            className="font-display text-3xl sm:text-4xl font-bold leading-[1.08] tracking-tight text-ink dark:text-dark-text"
          >
            {essay.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-ink/85 dark:text-dark-text/85">
            {essay.summary}
          </p>

          <div className="mt-6 space-y-5 border-t border-rule dark:border-dark-border pt-6 font-serif text-lg leading-[1.8] text-slate-copy dark:text-dark-text/80">
            {essay.excerpt.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule dark:border-dark-border pt-6">
            <a
              href={essay.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
            >
              <span>Read full essay on Substack</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center border border-rule dark:border-dark-border bg-white dark:bg-dark-bg px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-copy dark:text-dark-text/80 hover:border-ink dark:hover:border-dark-text hover:text-ink dark:hover:text-dark-text transition-colors"
            >
              Close preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
