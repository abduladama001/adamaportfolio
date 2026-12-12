import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Eye, Globe, Monitor, Smartphone, X} from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';

interface LiveSitePreviewProps {
  id: string;
  name: string;
  url: string;
  hostLabel: string;
}

function isSafeHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function LiveSitePreview({id, name, url, hostLabel}: LiveSitePreviewProps) {
  const [device, setDevice] = useState<'desktop' | 'phone'>('desktop');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const timerRef = useRef<number | null>(null);

  const safeUrl = isSafeHttpsUrl(url) ? url : '';

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleTogglePreview = () => {
    if (!safeUrl) return;

    if (previewOpen) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setPreviewOpen(false);
      setLoading(false);
      setLoaded(false);
      setStatusMessage('');
      return;
    }

    setPreviewOpen(true);
    setLoading(true);
    setLoaded(false);
    setStatusMessage('Loading live site preview...');

    timerRef.current = window.setTimeout(() => {
      setStatusMessage(
        'If the embedded frame stays blank, the host blocks third-party framing. Use Open live site to view directly.'
      );
    }, 5500);
  };

  return (
    <div className="overflow-hidden border border-rule dark:border-dark-border bg-white dark:bg-dark-surface">
      {/* Top Browser Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule dark:border-dark-border px-4 py-3 bg-paper-deep dark:bg-dark-bg">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-3.5 py-1.5">
          <Globe className="h-3.5 w-3.5 shrink-0 text-teal dark:text-teal-dark" aria-hidden="true" />
          <span className="truncate font-mono text-xs text-ink dark:text-dark-text">
            {hostLabel}
          </span>
        </div>

        {/* Desktop / Phone Viewport Switch */}
        <div
          className="inline-flex items-center border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-0.5"
          role="group"
          aria-label={`Switch preview viewport for ${name}`}
        >
          <button
            type="button"
            onClick={() => setDevice('desktop')}
            aria-pressed={device === 'desktop'}
            className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors whitespace-nowrap ${
              device === 'desktop'
                ? 'bg-[#7a5810] text-[#f6f5f1] dark:bg-[#d6a840] dark:text-[#111315] font-semibold'
                : 'text-slate-copy dark:text-dark-text/75 hover:text-ink dark:hover:text-dark-text'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setDevice('phone')}
            aria-pressed={device === 'phone'}
            className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors whitespace-nowrap ${
              device === 'phone'
                ? 'bg-[#7a5810] text-[#f6f5f1] dark:bg-[#d6a840] dark:text-[#111315] font-semibold'
                : 'text-slate-copy dark:text-dark-text/75 hover:text-ink dark:hover:text-dark-text'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Phone</span>
          </button>
        </div>
      </div>

      {/* Stage Area */}
      <div className="relative flex h-[290px] sm:h-[340px] items-center justify-center bg-paper-deep/60 dark:bg-dark-bg p-3 sm:p-4">
        <div
          className={`relative h-full overflow-hidden bg-white dark:bg-dark-surface border border-rule dark:border-dark-border transition-all duration-300 ${
            device === 'phone' ? 'w-[240px] sm:w-[270px]' : 'w-full'
          }`}
        >
          {previewOpen && safeUrl ? (
            <>
              <iframe
                src={safeUrl}
                title={`${name} live website preview`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                referrerPolicy="no-referrer"
                onLoad={() => {
                  if (timerRef.current) window.clearTimeout(timerRef.current);
                  setLoading(false);
                  setLoaded(true);
                  setStatusMessage(
                    'Interactive preview open. If the host restricts embedding, use Open live site.'
                  );
                }}
                className="h-full w-full border-0 bg-white"
              />
              {loading && !loaded && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-paper/90 dark:bg-dark-bg/90 font-mono text-xs text-slate-copy dark:text-dark-text/75">
                  Loading {hostLabel}...
                </div>
              )}
            </>
          ) : (
            <ProjectArtwork slug={id} className="h-full w-full" />
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule dark:border-dark-border px-4 py-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          {safeUrl && (
            <a
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[38px] items-center gap-1.5 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors whitespace-nowrap"
            >
              <span>Open live site</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          )}

          <button
            type="button"
            onClick={handleTogglePreview}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
          >
            {previewOpen ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close preview</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                <span>Preview here</span>
              </>
            )}
          </button>
        </div>

        {statusMessage && (
          <p className="text-xs text-slate-copy dark:text-dark-text/70" role="status" aria-live="polite">
            {statusMessage}
          </p>
        )}
      </div>
    </div>
  );
}
