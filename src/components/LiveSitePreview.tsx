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
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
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

    const started = performance.now();
    fetch(safeUrl, {mode: 'no-cors', cache: 'no-store'})
      .then(() => {
        setLatencyMs(Math.round(performance.now() - started));
      })
      .catch(() => {
        setLatencyMs(null);
      });

    timerRef.current = window.setTimeout(() => {
      setStatusMessage(
        'If the embedded frame stays blank, the host blocks third-party framing. Use Open live site to view directly.'
      );
    }, 5500);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-rule dark:border-dark-border bg-white dark:bg-dark-surface shadow-xs">
      {/* Top Browser Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule dark:border-dark-border px-4 py-3 bg-paper-deep/50 dark:bg-dark-bg/70">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface px-3.5 py-1.5">
          <Globe className="h-3.5 w-3.5 shrink-0 text-teal dark:text-teal-dark" aria-hidden="true" />
          <span className="truncate font-mono text-xs text-ink dark:text-dark-text">
            {hostLabel}
          </span>
          {latencyMs !== null && (
            <span className="ml-auto shrink-0 font-mono text-[11px] tabular-nums text-slate-copy dark:text-dark-text/60">
              {latencyMs} ms
            </span>
          )}
        </div>

        {/* Desktop / Phone Viewport Switch */}
        <div
          className="inline-flex items-center rounded-full border border-rule dark:border-dark-border bg-white dark:bg-dark-surface p-0.5"
          role="group"
          aria-label={`Switch preview viewport for ${name}`}
        >
          <button
            type="button"
            onClick={() => setDevice('desktop')}
            aria-pressed={device === 'desktop'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
              device === 'desktop'
                ? 'bg-teal dark:bg-teal-dark text-white dark:text-dark-bg'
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
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
              device === 'phone'
                ? 'bg-teal dark:bg-teal-dark text-white dark:text-dark-bg'
                : 'text-slate-copy dark:text-dark-text/75 hover:text-ink dark:hover:text-dark-text'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Phone</span>
          </button>
        </div>
      </div>

      {/* Stage Area */}
      <div className="relative flex h-[290px] sm:h-[340px] items-center justify-center bg-paper-deep/45 dark:bg-dark-bg/80 p-3 sm:p-4">
        <div
          className={`relative h-full overflow-hidden bg-white dark:bg-dark-surface border border-rule dark:border-dark-border transition-all duration-500 ${
            device === 'phone' ? 'w-[240px] sm:w-[270px] rounded-2xl shadow-lg' : 'w-full rounded-xl'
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
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-paper/90 dark:bg-dark-bg/90 text-xs font-medium text-slate-copy dark:text-dark-text/75">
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
              className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal px-4 py-1.5 text-xs font-semibold text-white dark:text-dark-bg dark:hover:text-white transition-all whitespace-nowrap"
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
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-4 py-1.5 text-xs font-semibold text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap"
          >
            {previewOpen ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close preview</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                <span>Preview it here</span>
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
