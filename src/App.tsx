import {useEffect, useState} from 'react';
import AboutView from './components/AboutView';
import CaseStudyView from './components/CaseStudyView';
import ClientsView from './components/ClientsView';
import ContactView from './components/ContactView';
import DevCaseStudyView from './components/DevCaseStudyView';
import DevHomeView from './components/DevHomeView';
import DevWorkView from './components/DevWorkView';
import EssayModal from './components/EssayModal';
import Footer from './components/Footer';
import GatewayView from './components/GatewayView';
import Header from './components/Header';
import HomeView from './components/HomeView';
import NotFoundView from './components/NotFoundView';
import ResumeView from './components/ResumeView';
import {ScrollProgressBar} from './components/Reveal';
import SamplesView from './components/SamplesView';
import ServicesView from './components/ServicesView';
import SkillsView from './components/SkillsView';
import WorkIndexView from './components/WorkIndexView';
import WritingView from './components/WritingView';
import {DEV_PROJECTS} from './data/devPortfolioData';
import {
  CASE_STUDIES,
  EditorialEssay,
  PortfolioMode,
  RouteId,
} from './data/portfolioData';

interface ParsedRoute {
  routeId: RouteId;
  slug?: string;
  anchor?: string;
  explicitMode?: PortfolioMode;
}

const THEME_STORAGE_KEY = 'abdul_adama_theme';

function parseHashRoute(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#/, '') || '/';
  const [pathPart, anchor] = cleaned.split('#');
  const normalized = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;

  if (normalized === '/' || normalized === '/choose') {
    return {routeId: 'gateway', anchor};
  }
  if (normalized === '/writer' || normalized === '/home') {
    return {routeId: 'home', anchor, explicitMode: 'writing'};
  }
  if (normalized === '/writer/resume') {
    return {routeId: 'resume', anchor, explicitMode: 'writing'};
  }
  if (normalized === '/work') {
    return {routeId: 'work', anchor, explicitMode: 'writing'};
  }
  if (normalized.startsWith('/work/')) {
    const rawSlug = normalized.replace('/work/', '').replace(/\/+$/, '');
    const slug = rawSlug === 'ajoflow' ? 'cotally' : rawSlug;
    if (slug) return {routeId: 'case-study', slug, anchor, explicitMode: 'writing'};
  }
  if (normalized === '/samples') return {routeId: 'samples', anchor, explicitMode: 'writing'};
  if (normalized === '/writing') return {routeId: 'writing', anchor, explicitMode: 'writing'};
  if (normalized === '/services') return {routeId: 'services', anchor, explicitMode: 'writing'};
  if (normalized === '/skills') return {routeId: 'skills', anchor};
  if (normalized === '/about') return {routeId: 'about', anchor};
  if (normalized === '/resume') return {routeId: 'resume', anchor};
  if (normalized === '/contact') return {routeId: 'contact', anchor};

  if (normalized === '/dev' || normalized === '/dev/') {
    return {routeId: 'dev-home', anchor, explicitMode: 'developer'};
  }
  if (normalized === '/dev/resume') {
    return {routeId: 'resume', anchor, explicitMode: 'developer'};
  }
  if (normalized === '/dev/work') {
    return {routeId: 'dev-work', anchor, explicitMode: 'developer'};
  }
  if (normalized.startsWith('/dev/work/')) {
    const rawSlug = normalized.replace('/dev/work/', '').replace(/\/+$/, '');
    const slug = rawSlug === 'ajoflow' ? 'cotally' : rawSlug;
    if (slug) return {routeId: 'dev-case-study', slug, anchor, explicitMode: 'developer'};
  }
  if (normalized === '/dev/clients') {
    return {routeId: 'dev-clients', anchor, explicitMode: 'developer'};
  }

  return {routeId: 'not-found'};
}

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [parsed, setParsed] = useState<ParsedRoute>(() =>
    parseHashRoute(window.location.hash)
  );
  const [mode, setMode] = useState<PortfolioMode>(() => {
    const initial = parseHashRoute(window.location.hash);
    return initial.explicitMode ?? 'writing';
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getInitialTheme());
  const [activeEssay, setActiveEssay] = useState<EditorialEssay | null>(null);
  const [preselectedEnquiry, setPreselectedEnquiry] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);

    let metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!metaTheme) {
      metaTheme = document.createElement('meta');
      metaTheme.name = 'theme-color';
      document.head.appendChild(metaTheme);
    }
    metaTheme.content = theme === 'dark' ? '#090d16' : '#f8fafc';
  }, [theme]);

  useEffect(() => {
    const titles: Record<RouteId, string> = {
      gateway: 'Abdul Adama. Writing & Software Engineering Portfolios',
      home: 'Abdul Adama. Technical Writer, Research Writer & Content Specialist',
      work: 'Work & Case Studies. Abdul Adama.',
      'case-study': (() => {
        const match = CASE_STUDIES.find((c) => c.slug === parsed.slug);
        return match ? `${match.title}. Case Study. Abdul Adama.` : 'Case Study. Abdul Adama.';
      })(),
      samples: 'Writing Samples. Abdul Adama.',
      writing: 'Writing & Publications. Abdul Adama.',
      services: 'Services. Abdul Adama.',
      skills: 'Skills Inventory. Abdul Adama.',
      about: 'About. Abdul Adama.',
      resume: 'Resume. Abdul Adama.',
      contact: 'Contact. Abdul Adama.',
      'dev-home': 'Abdul Adama. Junior Full-Stack Developer',
      'dev-work': 'Engineering Projects. Abdul Adama.',
      'dev-case-study': (() => {
        const match = DEV_PROJECTS.find((c) => c.slug === parsed.slug);
        return match
          ? `${match.title}. Engineering Case Study. Abdul Adama.`
          : 'Engineering Case Study. Abdul Adama.';
      })(),
      'dev-clients': 'Client Web Builds. Abdul Adama.',
      'not-found': 'Not Found. Abdul Adama.',
    };
    document.title = titles[parsed.routeId];
  }, [parsed]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseHashRoute(window.location.hash);
      setParsed(next);
      if (next.explicitMode) setMode(next.explicitMode);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (parsed.anchor) {
      const target = document.getElementById(parsed.anchor);
      if (target) {
        target.scrollIntoView({behavior: 'smooth'});
        return;
      }
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [parsed]);

  const navigate = (path: string) => {
    const nextHash = `#${path.startsWith('/') ? path : `/${path}`}`;
    const nextParsed = parseHashRoute(nextHash);
    setParsed(nextParsed);
    if (nextParsed.explicitMode) {
      setMode(nextParsed.explicitMode);
    }
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  const handleSelectPortfolio = (targetMode: PortfolioMode, destination?: string) => {
    setMode(targetMode);
    if (destination) {
      navigate(destination);
      return;
    }
    navigate(targetMode === 'developer' ? '/dev' : '/writer');
  };

  const handleSwitchMode = (nextMode: PortfolioMode) => {
    // On the gateway launcher screen, clicking either Writing or Dev enters that portfolio immediately
    if (parsed.routeId === 'gateway') {
      handleSelectPortfolio(nextMode);
      return;
    }

    if (nextMode === mode) {
      return;
    }
    setMode(nextMode);

    // Keep shared routes (about, resume, contact, skills) in place while switching context
    if (
      parsed.routeId === 'about' ||
      parsed.routeId === 'resume' ||
      parsed.routeId === 'contact' ||
      parsed.routeId === 'skills'
    ) {
      return;
    }

    if (nextMode === 'developer') {
      if (parsed.routeId === 'work') {
        navigate('/dev/work');
        return;
      }
      if (parsed.routeId === 'case-study') {
        if (parsed.slug === 'cotally' || parsed.slug === 'edutrace') {
          navigate(`/dev/work/${parsed.slug}`);
          return;
        }
        if (parsed.slug === 'nitda-smart-vehicle-access') {
          navigate('/dev/work/smart-gate');
          return;
        }
        navigate('/dev/work');
        return;
      }
      navigate('/dev');
      return;
    }

    // Switching back to writing mode
    if (parsed.routeId === 'dev-work') {
      navigate('/work');
      return;
    }
    if (parsed.routeId === 'dev-case-study') {
      if (parsed.slug === 'cotally' || parsed.slug === 'edutrace') {
        navigate(`/work/${parsed.slug}`);
        return;
      }
      if (parsed.slug === 'smart-gate') {
        navigate('/work/nitda-smart-vehicle-access');
        return;
      }
      navigate('/work');
      return;
    }
    navigate('/writer');
  };

  const handleStartProjectFromService = (enquiryType: string) => {
    setPreselectedEnquiry(enquiryType);
    navigate('/contact');
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper dark:bg-dark-bg text-ink dark:text-dark-text transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-full bg-teal px-4 py-2 text-xs font-semibold text-white shadow-lg"
      >
        Skip to main content
      </a>
      <ScrollProgressBar />
      <Header
        currentRoute={parsed.routeId}
        mode={mode}
        onNavigate={navigate}
        onSwitchMode={handleSwitchMode}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {parsed.routeId === 'gateway' && (
          <GatewayView
            onSelectPortfolio={handleSelectPortfolio}
            onNavigate={navigate}
          />
        )}
        {parsed.routeId === 'home' && (
          <HomeView onNavigate={navigate} onSelectEssay={setActiveEssay} />
        )}
        {parsed.routeId === 'work' && <WorkIndexView onNavigate={navigate} />}
        {parsed.routeId === 'case-study' && (
          <CaseStudyView slug={parsed.slug || ''} onNavigate={navigate} />
        )}
        {parsed.routeId === 'samples' && <SamplesView onNavigate={navigate} />}
        {parsed.routeId === 'writing' && <WritingView onSelectEssay={setActiveEssay} />}
        {parsed.routeId === 'services' && (
          <ServicesView
            onNavigate={navigate}
            onStartProject={handleStartProjectFromService}
          />
        )}
        {parsed.routeId === 'skills' && <SkillsView onNavigate={navigate} />}
        {parsed.routeId === 'about' && <AboutView onNavigate={navigate} />}
        {parsed.routeId === 'resume' && (
          <ResumeView onNavigate={navigate} defaultMode={mode} />
        )}
        {parsed.routeId === 'contact' && (
          <ContactView preselectedEnquiry={preselectedEnquiry} mode={mode} />
        )}

        {parsed.routeId === 'dev-home' && (
          <DevHomeView
            onNavigate={navigate}
            onSwitchMode={() => handleSwitchMode('writing')}
          />
        )}
        {parsed.routeId === 'dev-work' && <DevWorkView onNavigate={navigate} />}
        {parsed.routeId === 'dev-case-study' && (
          <DevCaseStudyView slug={parsed.slug || ''} onNavigate={navigate} />
        )}
        {parsed.routeId === 'dev-clients' && <ClientsView onNavigate={navigate} />}

        {parsed.routeId === 'not-found' && <NotFoundView onNavigate={navigate} />}
      </main>

      <Footer
        currentRoute={parsed.routeId}
        mode={mode}
        onNavigate={navigate}
        onSwitchMode={handleSwitchMode}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <EssayModal essay={activeEssay} onClose={() => setActiveEssay(null)} />
    </div>
  );
}
