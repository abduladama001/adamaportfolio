import {ArrowUpRight, Moon, Sun} from 'lucide-react';
import {PortfolioMode, RouteId, SITE_INFO} from '../data/portfolioData';

interface FooterProps {
  currentRoute: RouteId;
  mode: PortfolioMode;
  onNavigate: (path: string) => void;
  onSwitchMode: (nextMode: PortfolioMode) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const GATEWAY_FOOTER_LINKS = [
  {path: '/writer', label: 'Writing Side'},
  {path: '/dev', label: 'Developer Side'},
  {path: '/skills', label: 'Skills'},
  {path: '/resume', label: 'Resume'},
  {path: '/about', label: 'About'},
  {path: '/contact', label: 'Contact'},
];

const WRITING_FOOTER_LINKS = [
  {path: '/writer', label: 'Writing Home'},
  {path: '/work', label: 'Work'},
  {path: '/samples', label: 'Samples'},
  {path: '/writing', label: 'Writing'},
  {path: '/services', label: 'Services'},
  {path: '/resume', label: 'Resume'},
  {path: '/about', label: 'About'},
  {path: '/contact', label: 'Contact'},
];

const DEV_FOOTER_LINKS = [
  {path: '/dev', label: 'Dev Overview'},
  {path: '/dev/work', label: 'Projects'},
  {path: '/dev/clients', label: 'Client Builds'},
  {path: '/skills', label: 'Skills'},
  {path: '/resume', label: 'Resume'},
  {path: '/about', label: 'About'},
  {path: '/contact', label: 'Contact'},
];

export default function Footer({
  currentRoute,
  mode,
  onNavigate,
  onSwitchMode,
  theme,
  onToggleTheme,
}: FooterProps) {
  const isGateway = currentRoute === 'gateway';
  const links = isGateway
    ? GATEWAY_FOOTER_LINKS
    : mode === 'developer'
    ? DEV_FOOTER_LINKS
    : WRITING_FOOTER_LINKS;

  return (
    <footer className="border-t border-rule dark:border-dark-border bg-paper-deep dark:bg-dark-surface text-ink dark:text-dark-text transition-colors">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="font-display text-2xl font-bold tracking-[-0.05em] text-ink dark:text-dark-text"
              >
                {SITE_INFO.wordmark}
                <span className="text-teal dark:text-teal-dark">.</span>
              </a>
              <span className="inline-grid h-7 w-7 place-items-center bg-[#111315] font-display text-xs font-bold tracking-[-0.06em] text-[#eae7df] border border-rule dark:border-dark-border">
                AS<span className="text-[#d6a840]">.</span>
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-sm text-slate-copy dark:text-dark-text/80">
              {SITE_INFO.supportingLine}
            </p>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-slate-copy dark:text-dark-text/65">
              {SITE_INFO.handle} · {SITE_INFO.location}
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:items-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono uppercase tracking-wider">
              {links.map((link) => (
                <a
                  key={link.path}
                  href={`#${link.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.path);
                  }}
                  className="text-slate-copy dark:text-dark-text/75 hover:text-teal dark:hover:text-teal-dark transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-teal dark:text-teal-dark hover:underline whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-teal dark:text-teal-dark hover:underline whitespace-nowrap"
              >
                <span>Substack</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              {!isGateway && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="inline-flex min-h-[38px] items-center border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-copy dark:text-dark-text/75 hover:border-teal dark:hover:border-teal-dark hover:text-ink dark:hover:text-dark-text transition-colors"
                  >
                    Chooser
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchMode(mode === 'developer' ? 'writing' : 'developer')}
                    className="inline-flex min-h-[38px] items-center border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-teal dark:text-teal-dark hover:border-teal dark:hover:border-teal-dark transition-colors"
                  >
                    {mode === 'developer' ? 'Switch to Writing' : 'Switch to Dev'}
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'Paper light' : 'Ink dark'} mode`}
                className="inline-flex min-h-[38px] items-center gap-2 border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#d6a840]" aria-hidden="true" />
                    <span>Paper mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#7a5810]" aria-hidden="true" />
                    <span>Ink mode</span>
                  </>
                )}
              </button>

              <p className="font-mono text-xs text-slate-copy dark:text-dark-text/60">
                © 2026 {SITE_INFO.fullName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
