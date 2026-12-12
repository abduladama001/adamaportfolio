import {useEffect, useState} from 'react';
import {ArrowRight, Menu, Moon, PenTool, Sun, Terminal, X} from 'lucide-react';
import {PortfolioMode, RouteId, SITE_INFO} from '../data/portfolioData';

interface HeaderProps {
  currentRoute: RouteId;
  mode: PortfolioMode;
  onNavigate: (path: string) => void;
  onSwitchMode: (nextMode: PortfolioMode) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const GATEWAY_NAV: {id: RouteId; path: string; label: string}[] = [
  {id: 'home', path: '/writer', label: 'Writing'},
  {id: 'dev-home', path: '/dev', label: 'Developer'},
  {id: 'resume', path: '/resume', label: 'Resume'},
  {id: 'about', path: '/about', label: 'About'},
];

const WRITING_NAV: {id: RouteId; path: string; label: string}[] = [
  {id: 'home', path: '/writer', label: 'Home'},
  {id: 'work', path: '/work', label: 'Work'},
  {id: 'samples', path: '/samples', label: 'Samples'},
  {id: 'writing', path: '/writing', label: 'Writing'},
  {id: 'services', path: '/services', label: 'Services'},
  {id: 'about', path: '/about', label: 'About'},
];

const DEV_NAV: {id: RouteId; path: string; label: string}[] = [
  {id: 'dev-home', path: '/dev', label: 'Overview'},
  {id: 'dev-work', path: '/dev/work', label: 'Projects'},
  {id: 'dev-clients', path: '/dev/clients', label: 'Clients'},
  {id: 'resume', path: '/resume', label: 'Resume'},
  {id: 'about', path: '/about', label: 'About'},
];

const SECONDARY_WRITING_MOBILE: {path: string; label: string}[] = [
  {path: '/', label: 'Portfolio Chooser'},
  {path: '/samples', label: 'Writing Samples'},
  {path: '/skills', label: 'Skills Inventory'},
  {path: '/resume', label: 'Resume / CV'},
];

const SECONDARY_DEV_MOBILE: {path: string; label: string}[] = [
  {path: '/', label: 'Portfolio Chooser'},
  {path: '/skills', label: 'Skills Inventory'},
  {path: '/samples', label: 'Writing Samples'},
];

export default function Header({
  currentRoute,
  mode,
  onNavigate,
  onSwitchMode,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const isGateway = currentRoute === 'gateway';

  const handleLink = (path: string) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  const handleModeSelect = (nextMode: PortfolioMode) => {
    setMenuOpen(false);
    onSwitchMode(nextMode);
  };

  const navItems = isGateway
    ? GATEWAY_NAV
    : mode === 'developer'
    ? DEV_NAV
    : WRITING_NAV;

  const secondaryMobile =
    mode === 'developer' ? SECONDARY_DEV_MOBILE : SECONDARY_WRITING_MOBILE;

  const isNavItemActive = (id: RouteId) => {
    if (isGateway) return false;
    if (id === 'work') return currentRoute === 'work' || currentRoute === 'case-study';
    if (id === 'dev-work') return currentRoute === 'dev-work' || currentRoute === 'dev-case-study';
    return currentRoute === id;
  };

  const isWritingActive = !isGateway && mode === 'writing';
  const isDevActive = !isGateway && mode === 'developer';

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-rule dark:border-dark-border bg-paper/95 dark:bg-dark-bg/95 text-ink dark:text-dark-text backdrop-blur-sm transition-colors">
      <div className="mx-auto flex h-full w-full max-w-[1240px] items-center justify-between gap-4 lg:gap-8 px-5 sm:px-8">
        {/* Zone 1: ABDUL. Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          title="Return to Portfolio Chooser"
          className="font-display text-lg sm:text-xl font-bold tracking-[-0.04em] whitespace-nowrap shrink-0 text-ink dark:text-dark-text transition-opacity hover:opacity-85"
        >
          {SITE_INFO.wordmark}
          <span className="text-teal dark:text-teal-dark">.</span>
        </a>

        {/* Zone 2: Swiss monospace navigation links */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = isNavItemActive(item.id);
            return (
              <a
                key={item.id}
                href={`#${item.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.path);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1.5 font-mono text-xs uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-teal dark:text-teal-dark font-semibold'
                    : 'text-slate-copy dark:text-dark-text/75 hover:text-ink dark:hover:text-dark-text'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-teal dark:bg-teal-dark"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Track switcher + Ink/Paper toggle + Contact CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Switch between Writing and Developer portfolios"
            className="inline-flex h-9 items-center border border-rule dark:border-dark-border bg-paper-deep dark:bg-dark-surface p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => handleModeSelect('writing')}
              aria-pressed={isWritingActive}
              className={`inline-flex h-full items-center gap-1.5 px-2.5 sm:px-3 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap transition-colors ${
                isWritingActive
                  ? 'bg-[#7a5810] text-[#f6f5f1] dark:bg-[#d6a840] dark:text-[#111315] font-semibold'
                  : 'text-ink/80 dark:text-dark-text/80 hover:text-teal dark:hover:text-teal-dark'
              }`}
            >
              <PenTool className="hidden sm:inline h-3 w-3" aria-hidden="true" />
              <span>Writing</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSelect('developer')}
              aria-pressed={isDevActive}
              className={`inline-flex h-full items-center gap-1.5 px-2.5 sm:px-3 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap transition-colors ${
                isDevActive
                  ? 'bg-[#7a5810] text-[#f6f5f1] dark:bg-[#d6a840] dark:text-[#111315] font-semibold'
                  : 'text-ink/80 dark:text-dark-text/80 hover:text-teal dark:hover:text-teal-dark'
              }`}
            >
              <Terminal className="hidden sm:inline h-3 w-3" aria-hidden="true" />
              <span>Dev</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'Paper light' : 'Ink dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'Paper light' : 'Ink dark'} mode`}
            className="inline-flex h-9 w-9 xl:w-auto items-center justify-center gap-1.5 border border-rule dark:border-dark-border bg-white dark:bg-dark-surface xl:px-3 font-mono text-[11px] uppercase tracking-wider text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors whitespace-nowrap shrink-0"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#d6a840]" aria-hidden="true" />
                <span className="hidden xl:inline">Paper</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#7a5810]" aria-hidden="true" />
                <span className="hidden xl:inline">Ink</span>
              </>
            )}
          </button>

          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/contact');
            }}
            className={`group hidden md:inline-flex h-9 items-center justify-center gap-1.5 px-4 font-mono text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
              currentRoute === 'contact'
                ? 'bg-[#5e430b] text-[#f6f5f1] dark:bg-[#e2ba5c] dark:text-[#111315]'
                : 'bg-[#7a5810] hover:bg-[#5e430b] text-[#f6f5f1] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] dark:text-[#111315]'
            }`}
          >
            <span>Contact</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center border border-rule dark:border-dark-border text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden border-b border-rule dark:border-dark-border bg-paper dark:bg-dark-bg text-ink dark:text-dark-text px-5 py-5 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const active = isNavItemActive(item.id);
              return (
                <a
                  key={item.id}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(item.path);
                  }}
                  className={`flex min-h-[44px] items-center justify-between border-b border-rule dark:border-dark-border py-2 font-mono text-sm uppercase tracking-wider ${
                    active ? 'text-teal dark:text-teal-dark font-semibold' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="font-mono text-xs">Current</span>}
                </a>
              );
            })}

            <div className="pt-3 pb-1 flex flex-wrap gap-4 border-b border-rule dark:border-dark-border">
              {secondaryMobile.map((sec) => (
                <a
                  key={sec.path}
                  href={`#${sec.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(sec.path);
                  }}
                  className="py-2 font-mono text-xs uppercase tracking-wider text-slate-copy dark:text-dark-text/75 hover:text-ink dark:hover:text-dark-text"
                >
                  {sec.label}
                </a>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLink('/contact');
                }}
                className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#7a5810] dark:bg-[#d6a840] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315]"
              >
                <span>Contact</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'Paper light' : 'Ink dark'} mode`}
                className="inline-flex min-h-[44px] items-center gap-2 border border-rule dark:border-dark-border px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink dark:text-dark-text"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-[#d6a840]" aria-hidden="true" />
                    <span>Paper</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[#7a5810]" aria-hidden="true" />
                    <span>Ink</span>
                  </>
                )}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
