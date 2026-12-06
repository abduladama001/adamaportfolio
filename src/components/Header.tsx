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
  {id: 'home', path: '/writer', label: 'Writing Side'},
  {id: 'dev-home', path: '/dev', label: 'Developer Side'},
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
    <header className="sticky top-0 z-40 h-16 border-b border-rule dark:border-dark-border bg-paper/92 dark:bg-dark-bg/92 text-ink dark:text-dark-text backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between gap-3 lg:gap-6 px-4 sm:px-8">
        {/* Zone 1: Brand wordmark returns to dual-portfolio gateway (#/) */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          title="Return to Portfolio Chooser"
          className="font-display text-lg sm:text-xl lg:text-2xl font-bold tracking-tight whitespace-nowrap shrink-0 text-ink dark:text-dark-text transition-opacity hover:opacity-85"
        >
          {SITE_INFO.wordmark}
          <span className={isDevActive ? 'text-copper dark:text-copper-dark' : 'text-teal dark:text-teal-dark'}>
            .
          </span>
        </a>

        {/* Zone 2: Mode-aware navigation links */}
        <nav className="hidden md:flex items-center gap-3 lg:gap-5" aria-label="Primary navigation">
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
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? isDevActive
                      ? 'text-copper dark:text-copper-dark'
                      : 'text-teal dark:text-teal-dark'
                    : 'text-slate-copy dark:text-dark-text/75 hover:text-ink dark:hover:text-dark-text'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full ${
                      isDevActive ? 'bg-copper dark:bg-copper-dark' : 'bg-teal dark:bg-teal-dark'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Bold Writing | Dev Mode Switcher + Light/Dark + Contact CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Switch between Writing and Developer portfolios"
            className="inline-flex h-9 sm:h-10 items-center rounded-full border border-rule dark:border-dark-border bg-paper-deep/90 dark:bg-dark-surface p-0.5 sm:p-1 shadow-xs shrink-0"
          >
            <button
              type="button"
              onClick={() => handleModeSelect('writing')}
              aria-pressed={isWritingActive}
              className={`inline-flex h-full items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 text-xs font-semibold whitespace-nowrap transition-all ${
                isWritingActive
                  ? 'bg-teal dark:bg-teal-dark text-white dark:text-dark-bg shadow-sm'
                  : 'text-ink/80 dark:text-dark-text/80 hover:text-teal dark:hover:text-teal-dark'
              }`}
            >
              <PenTool className="hidden sm:inline h-3.5 w-3.5" aria-hidden="true" />
              <span>Writing</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSelect('developer')}
              aria-pressed={isDevActive}
              className={`inline-flex h-full items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 text-xs font-semibold whitespace-nowrap transition-all ${
                isDevActive
                  ? 'bg-copper dark:bg-copper-dark text-white dark:text-dark-bg shadow-sm'
                  : 'text-ink/80 dark:text-dark-text/80 hover:text-copper dark:hover:text-copper-dark'
              }`}
            >
              <Terminal className="hidden sm:inline h-3.5 w-3.5" aria-hidden="true" />
              <span>Developer</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 xl:w-auto items-center justify-center gap-1.5 rounded-full border border-rule dark:border-dark-border bg-white/85 dark:bg-dark-surface/90 xl:px-3 text-xs font-medium text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-all whitespace-nowrap shrink-0"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-copper-dark" aria-hidden="true" />
                <span className="hidden xl:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                <span className="hidden xl:inline">Dark</span>
              </>
            )}
          </button>

          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/contact');
            }}
            className={`group hidden md:inline-flex items-center justify-center gap-1.5 rounded-full px-4 lg:px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
              currentRoute === 'contact'
                ? 'bg-teal dark:bg-teal-dark text-white dark:text-dark-bg shadow-md shadow-teal/25'
                : 'bg-teal hover:bg-teal-hover dark:bg-teal-dark dark:hover:bg-teal text-white dark:text-dark-bg dark:hover:text-white shadow-sm shadow-teal/20 hover:shadow-md hover:shadow-teal/30 hover:-translate-y-0.5'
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
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule dark:border-dark-border text-ink dark:text-dark-text hover:border-teal dark:hover:border-teal-dark transition-colors"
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
                  className={`flex min-h-[44px] items-center justify-between border-b border-rule dark:border-dark-border py-2 text-base font-medium ${
                    active ? 'text-teal dark:text-teal-dark' : ''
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
                  className="py-2 text-sm text-slate-copy dark:text-dark-text/75 hover:text-ink dark:hover:text-dark-text"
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
                className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-teal dark:bg-teal-dark px-5 py-3 text-sm font-semibold text-white dark:text-dark-bg hover:bg-teal-hover transition-colors"
              >
                <span>Contact</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rule dark:border-dark-border px-4 py-2 text-xs font-mono text-ink dark:text-dark-text"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-copper-dark" aria-hidden="true" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-teal" aria-hidden="true" />
                    <span>Dark</span>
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
