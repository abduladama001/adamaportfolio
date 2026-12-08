import caseCotallyImg from '../assets/images/case_ajoflow_product_1796295277864.jpg';
import caseNitdaImg from '../assets/images/case_nitda_planning_1796295277234.jpg';
import caseScriptSenseImg from '../assets/images/case_scriptsense_dev_1796295277833.jpg';
import heroWriterImg from '../assets/images/hero_writer_editorial_1796276210804.jpg';
import nervyNoiseImg from '../assets/images/nervy_noise_still_life_1796276210787.jpg';
import sampleMastersImg from '../assets/images/sample_masters_research_1796295277911.jpg';

export type RouteId =
  | 'gateway'
  | 'home'
  | 'work'
  | 'case-study'
  | 'samples'
  | 'writing'
  | 'services'
  | 'skills'
  | 'about'
  | 'resume'
  | 'contact'
  | 'dev-home'
  | 'dev-work'
  | 'dev-case-study'
  | 'dev-clients'
  | 'not-found';

export type PortfolioMode = 'writing' | 'developer';

export interface CaseStudy {
  slug: string;
  number: string;
  title: string;
  category: 'Documentation' | 'Proposals' | 'Content' | 'UX Writing';
  role: string;
  timeframe: string;
  readTime: string;
  oneLiner: string;
  featured: boolean;
  skills: string[];
  tools: string[];
  image: string;
  imageAlt: string;
  overview: string;
  problem: string;
  contribution: string;
  approach: string;
  deliverables: string[];
  outcome: string;
  lessons: string;
  relatedSlugs: string[];
  codeSnippet?: {
    label: string;
    language: string;
    code: string;
  };
}

export interface WritingSample {
  id: string;
  number: string;
  title: string;
  category:
    | 'Technical Documentation'
    | 'Technology'
    | 'Academic'
    | 'Academic Research'
    | 'Business'
    | 'UX Writing'
    | 'Editorial'
    | 'Sports'
    | 'Entertainment';
  filterGroup:
    | 'Technical Documentation'
    | 'Proposals & Project Writing'
    | 'Academic Writing'
    | 'UX Writing'
    | 'Editorial & Content';
  readTime: string;
  selfInitiated: boolean;
  intendedAudience: string;
  writingObjective: string;
  contextNote: string;
  excerpt: string[];
  codeBlock?: {
    label: string;
    language: string;
    code: string;
  };
  citations?: string[];
  relatedCaseStudySlug?: string;
}

export interface EditorialEssay {
  id: string;
  title: string;
  category:
    | 'Culture'
    | 'Society'
    | 'Technology'
    | 'Sports'
    | 'Ideas and Personal Essays';
  publishedDate: string;
  readTime: string;
  summary: string;
  excerpt: string[];
  externalUrl: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  valueProposition: string;
  turnaround: string;
  engagementModel: string;
  whoItIsFor: string[];
  deliverables: string[];
  note?: string;
  enquiryValue: string;
  sampleId: string;
  caseStudySlug?: string;
}

export interface StarterPackage {
  id: string;
  title: string;
  turnaround: string;
  scopeSummary: string;
  bestFor: string;
  enquiryValue: string;
}

export interface SkillGroup {
  id: string;
  number: string;
  title: string;
  statement: string;
  items: string[];
  evidenceRoute: string;
  evidenceLabel: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organisation: string;
  period: string;
  location: string;
  focus: 'both' | 'writing' | 'developer';
  highlights: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  organisation: string;
  deliverableTag: string;
  engagementType: string;
  relatedRoute: string;
  relatedLabel: string;
}

export interface FaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const SITE_INFO = {
  wordmark: 'Abdul Adama',
  fullName: 'Abdulrahman Suleiman Adama',
  primaryIdentity: 'Technology, Research & Editorial Writer',
  developerIdentity: 'Junior Backend & Full-Stack Engineer (Python · FastAPI · PostgreSQL)',
  supportingLine: 'Developer who writes. Writer who ships.',
  location: 'Nigeria · Available remotely',
  availability: 'Available for full-time, contract and freelance opportunities',
  email: 'nervynoise2026@gmail.com',
  devEmail: 'shabduladama@gmail.com',
  substackUrl: 'https://abdrahmansuleiman.substack.com',
  githubUrl: 'https://github.com/abduladama001',
  linkedinUrl: '',
  heroImage: heroWriterImg,
  deskImage: nervyNoiseImg,
  researchImage: sampleMastersImg,
};

export const CURRENT_DESK_NOTE = {
  heading: 'On my desk right now',
  focus:
    'Structuring Master’s research proposals and literature reviews alongside FastAPI developer documentation.',
  reading:
    'Currently reading technical RFCs on distributed caching, postgraduate research methodology texts, and Nigerian essays.',
};

export const CONTACT_ENQUIRY_TYPES = [
  'Hiring for a role',
  'Technical documentation',
  'Technology content',
  'Academic research support',
  'Proposal or business writing',
  'Editorial contribution',
  'Editing and proofreading',
  'Other',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'scriptsense',
    number: '01',
    title: 'ScriptSense',
    category: 'Documentation',
    role: 'Developer & Technical Writer',
    timeframe: '2025',
    readTime: '4 min read',
    oneLiner:
      'Turning an assignment-management and grading workflow tool into a documented, installable project with Windows setup clarity.',
    featured: true,
    skills: ['Documentation', 'Technical Writing', 'Python', 'React'],
    tools: ['Python', 'FastAPI', 'React', 'Markdown', 'Git'],
    image: caseScriptSenseImg,
    imageAlt: 'Laptop displaying code and documentation side by side for ScriptSense',
    overview:
      'ScriptSense is a software tool designed to organise academic script submissions, assignment tracking, and structured review workflows. Alongside contributing bug fixes and assignment-management logic, I overhauled the project documentation so new contributors and evaluators could get the application running without guesswork.',
    problem:
      'Early builds assumed Unix-like terminal habits and omitted environment variable explanations, dependency ordering, and Windows setup steps. Reviewers and developers ran into silent setup failures before seeing the core features.',
    contribution:
      'I diagnosed installation friction directly on Windows machines, implemented assignment-management fixes, and rewrote the README, environment configuration reference, and execution steps from first principles.',
    approach:
      'Every setup command was executed on a clean environment before being added to the guide. Instead of grouping instructions by module, I structured the documentation around the exact chronological sequence a developer follows from cloning to running tests.',
    deliverables: [
      'Complete project README with architecture overview',
      'Tested Windows and cross-platform installation instructions',
      'Environment configuration and troubleshooting matrix',
      'Assignment-management workflow bug fixes and API route notes',
    ],
    outcome:
      'Evaluators and collaborators could clone, configure, and run both the backend API and frontend interface from a single predictable sequence without manual troubleshooting calls.',
    lessons:
      'Good documentation is a debugging exercise: if a setup step requires tribal knowledge, the guide is unfinished. Next iterations would add a one-command container compose file paired with automated doc linting.',
    relatedSlugs: ['cotally', 'edutrace'],
    codeSnippet: {
      label: 'ScriptSense · Windows quickstart excerpt',
      language: 'bash',
      code: `git clone https://github.com/abduladama001/scriptsense.git
cd scriptsense

python -m venv .venv
.\\.venv\\Scripts\\activate
pip install -r requirements.txt

uvicorn app.main:app --reload --port 8000`,
    },
  },
  {
    slug: 'nitda-smart-vehicle-access',
    number: '02',
    title: 'NITDA Smart Vehicle Access',
    category: 'Proposals',
    role: 'Research & Documentation Contributor',
    timeframe: '2024',
    readTime: '5 min read',
    oneLiner:
      'Translating an operational campus access challenge into a structured research plan, baseline survey, and technical implementation proposal.',
    featured: true,
    skills: ['Proposals', 'Academic Research', 'Data Analysis', 'Technical Writing'],
    tools: ['Requirements Mapping', 'Survey Design', 'Excel', 'Python', 'OCR Pipelines'],
    image: caseNitdaImg,
    imageAlt: 'Structured planning documents, access workflow diagrams, and analytical notes',
    overview:
      'During my placement with the National Information Technology Development Agency (NITDA), I worked on a smart vehicle access and gate audit proposal aimed at improving security verification without heavy barrier or RFID hardware procurement.',
    problem:
      'Physical gate logs made verification slow for staff, temporary visitors, and borrowed vehicles, while leadership needed hard baseline metrics and realistic hardware constraints before approving implementation work.',
    contribution:
      'I authored structured problem definitions, designed staff baseline survey instruments, mapped gate operational flows, and compiled technical requirements and risk mitigation briefs that later informed the live NITDA Smart Gate portal.',
    approach:
      'By separating recurring staff approvals from temporary visitor overrides and smartphone QR scanning constraints, the proposal framed decisions clearly for both IT evaluators and administrative leadership.',
    deliverables: [
      'Structured implementation plan & executive proposal brief',
      'Staff baseline access survey and data analysis workbook',
      'Gate workflow diagrams covering visitor and exception paths',
      'Audit trail and offline-fallback specification matrix',
    ],
    outcome:
      'Provided decision-makers with a self-contained requirements and pilot roadmap that progressed into the live NITDA Smart Gate web portal (nitda.smartgate.peermate.site).',
    lessons:
      'Technical proposals succeed when non-technical stakeholders immediately see how operational bottlenecks shrink alongside clear hardware cost savings.',
    relatedSlugs: ['scriptsense', 'cotally'],
  },
  {
    slug: 'cotally',
    number: '03',
    title: 'CoTally',
    category: 'Documentation',
    role: 'Backend Developer & System Documenter',
    timeframe: '2025',
    readTime: '5 min read',
    oneLiner:
      'Documenting an append-only rotating-savings platform with integer-kobo invariants, concurrency locks, and multi-service Docker startup.',
    featured: true,
    skills: ['Documentation', 'Technical Writing', 'Python', 'Backend Architecture'],
    tools: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React', 'Docker'],
    image: caseCotallyImg,
    imageAlt: 'Product architecture diagram and financial ledger workflow for CoTally',
    overview:
      'CoTally digitises traditional Ajo/Esusu rotating-savings groups using an auditable ledger where the platform tracks contributions without taking custody of user funds. Alongside backend architecture, I documented every money rule, retry safeguard, and local Docker stack.',
    problem:
      'Rotating-savings apps fail on trust if contributors cannot trace why a round balance changed or how duplicate webhook/admin clicks are blocked.',
    contribution:
      'Built core ledger endpoints and wrote developer setup instructions, API contract notes, idempotency guidelines, and migration rollback procedures.',
    approach:
      'Paired every domain invariant (such as storing currency in integer kobo and locking payout cycles with FOR UPDATE) directly with human-readable developer notes and executable migration commands.',
    deliverables: [
      'API contract documentation covering 97 endpoints and 23 models',
      'Database migration & rollback runbook for SQLite and PostgreSQL 16',
      'Outbox worker & idempotency architecture reference',
      'Docker Compose developer onboarding guide',
    ],
    outcome:
      'Enabled reliable multi-service onboarding and backed an automated suite of 86 passing backend tests and 11 frontend tests.',
    lessons:
      'Financial domain documentation is strongest when it states invariants as strict guarantees rather than vague feature summaries.',
    relatedSlugs: ['scriptsense', 'edutrace'],
    codeSnippet: {
      label: 'CoTally · Contribution idempotency contract',
      language: 'json',
      code: `{
  "group_id": "9f2a4c10-...",
  "cycle_number": 3,
  "amount_kobo": 5000000,
  "idempotency_key": "contrib-2025-03-user-42"
}`,
    },
  },
  {
    slug: 'edutrace',
    number: '04',
    title: 'EduTrace',
    category: 'UX Writing',
    role: 'Product Designer & UX Writer',
    timeframe: '2025',
    readTime: '4 min read',
    oneLiner:
      'Writing calm, plain-language diagnostic copy across 27 Figma screens that guide students back to prerequisite concepts.',
    featured: true,
    skills: ['UX Writing', 'Product Design', 'Content', 'Information Architecture'],
    tools: ['Figma', 'Interface Copywriting', 'User Flow Mapping'],
    image: sampleMastersImg,
    imageAlt: 'Learning flow structure and study concept notebooks for EduTrace',
    overview:
      'EduTrace helps students diagnose wrong quiz answers by tracing errors backward through a STEM prerequisite dependency graph rather than just marking questions wrong.',
    problem:
      'Red quiz scores discourage learners and rarely clarify which earlier concept caused the mistake.',
    contribution:
      'Authored the interface vocabulary, diagnostic explanation prompts, onboarding copy, and recovery milestone notifications across 27 screens.',
    approach:
      'Replaced punitive error phrasing with calm diagnostic statements: naming the missing foundational rule first and offering an immediate five-minute practice action.',
    deliverables: [
      '27-screen UX copy system in Figma',
      'Plain-language diagnostic prompt guidelines',
      '5-stage recovery loop information architecture',
      'Microcopy states for progress, empty screens, and milestones',
    ],
    outcome:
      'Unified product UX and educational guidance into one coherent flow ready for student usability testing.',
    lessons:
      'In EdTech interfaces, tone is pedagogy: concise wording lowers anxiety and keeps students practising.',
    relatedSlugs: ['scriptsense', 'cotally'],
  },
  {
    slug: 'sableboxx-creatives',
    number: '05',
    title: 'SableBoxx Creatives Delivery',
    category: 'Content',
    role: 'Technical & Content Writer',
    timeframe: '2023 - Present',
    readTime: '3 min read',
    oneLiner:
      'Delivering multi-brief technical explainers, research summaries, and editorial assets across concurrent client timelines.',
    featured: false,
    skills: ['Content', 'Technical Writing', 'Editing', 'Research'],
    tools: ['Editorial Briefs', 'Google Docs', 'Style Guides', 'Fact Checking'],
    image: nervyNoiseImg,
    imageAlt: 'Editorial notebooks and clean workspace setup',
    overview:
      'Across engagements with SableBoxx Creatives, I write client-ready articles, structured research briefs, and clear technical copy under tight parallel deadlines.',
    problem:
      'Creative and product teams often lose time aligning specialist research with accessible public-facing drafts when multiple client campaigns overlap.',
    contribution:
      'Translated product briefs into structured outlines first, reconciled stakeholder notes cleanly, and delivered proofread copy across alternating voice requirements.',
    approach:
      'Early structural outlines lock scope before drafting, cutting revision cycles down significantly.',
    deliverables: [
      'Research-backed client articles and explainers',
      'Structural editing and tone alignment passes',
      'Source-verified technical content briefs',
    ],
    outcome:
      'Consistent, on-schedule delivery across concurrent briefs with minimal revision churn.',
    lessons:
      'Confirming structure and audience depth in a five-bullet outline saves hours of downstream rewriting.',
    relatedSlugs: ['nervy-noise-essays', 'nitda-smart-vehicle-access'],
  },
  {
    slug: 'nervy-noise-essays',
    number: '06',
    title: 'Nervy Noise',
    category: 'Content',
    role: 'Founder & Essayist',
    timeframe: '2023 - Present',
    readTime: '4 min read',
    oneLiner:
      'Independent cultural commentary and technology writing published on Substack with an intentional human voice.',
    featured: false,
    skills: ['Content', 'Editorial Writing', 'Cultural Analysis'],
    tools: ['Substack', 'Long-form Editing', 'Research'],
    image: nervyNoiseImg,
    imageAlt: 'Handwritten essay notebooks and coffee on a desk',
    overview:
      'Nervy Noise is my independent writing home on Substack covering Nigerian society, film, football, software habits, and quiet cultural observations.',
    problem:
      'Technical and academic writing rewards precision, yet keeping a supple human voice requires regular long-form essay practice.',
    contribution:
      'Researched, drafted, edited, and published recurring long-form essays building an organic readership.',
    approach:
      'Start from concrete everyday scenes before stepping back to broader arguments.',
    deliverables: [
      'Published catalogue of independent long-form essays',
      'Editorial cadence balancing personal reflection with cultural reporting',
    ],
    outcome:
      'Demonstrates range across analytical documentation and vivid, voice-led editorial storytelling.',
    lessons:
      'Writing outside technical specs sharpens rhythm, economy of words, and narrative structure.',
    relatedSlugs: ['sableboxx-creatives', 'edutrace'],
  },
];

export const WRITING_SAMPLES: WritingSample[] = [
  {
    id: 'sample-api-quickstart',
    number: '01',
    title: 'FastAPI Idempotency & Payout Guard Guide',
    category: 'Technical Documentation',
    filterGroup: 'Technical Documentation',
    readTime: '3 min read',
    selfInitiated: false,
    intendedAudience: 'Backend contributors integrating payment-verification endpoints',
    writingObjective: 'Prevent duplicate financial ledger writes during network retries',
    contextNote:
      'Excerpt adapted from developer documentation detailing how to safely submit contribution confirmations with idempotency keys.',
    excerpt: [
      'Every state-changing endpoint under /api/v1/contributions requires a client-generated Idempotency-Key header formatted as a deterministic string (recommended max length 64 characters). When the server receives a duplicate key for the same authenticated user and group, it returns the stored HTTP status and payload without creating a second ledger entry.',
      'Balances are never updated through SQL UPDATE arithmetic on a user column. Instead, reversals append a counter-entry linked to the original transaction UUID so external audits can reconstruct any account balance chronologically.',
    ],
    codeBlock: {
      label: 'POST /api/v1/contributions · Request example',
      language: 'bash',
      code: `curl -X POST https://api.example.org/v1/contributions \\
  -H "Authorization: Bearer <token>" \\
  -H "Idempotency-Key: cycle3-member14-attempt1" \\
  -H "Content-Type: application/json" \\
  -d '{"group_id": "grp_891a", "amount_kobo": 2500000}'`,
    },
    relatedCaseStudySlug: 'cotally',
  },
  {
    id: 'sample-cs-research-proposal',
    number: '02',
    title: 'Diagnostic Prerequisite Tracing in Secondary STEM E-Learning',
    category: 'Academic Research',
    filterGroup: 'Proposals & Project Writing',
    readTime: '4 min read',
    selfInitiated: true,
    intendedAudience: 'Postgraduate admissions panels and academic supervisors',
    writingObjective: 'Establish a tight problem statement and testable research objectives',
    contextNote:
      'Structured MSc proposal excerpt demonstrating how background gap identification connects directly to measurable methodology goals.',
    excerpt: [
      'Digital assessment platforms widely deployed across West African secondary schools operate largely as summative scoreboards: they notify learners when an item is incorrect without diagnosing which foundational concept triggered the error. In hierarchical STEM topics such as algebraic substitution or chemical stoichiometry, unresolved misconceptions compound rapidly across subsequent modules.',
      'This study investigates a lightweight directed acyclic graph (DAG) prerequisite tracer capable of mapping missed quiz responses backward to foundational dependencies. Specifically, the research evaluates (1) diagnostic precision compared against teacher-led error coding, and (2) post-intervention score gains following targeted micro-remediation.',
    ],
    citations: [
      'Corbett, A. T., & Anderson, J. R. (1994). Knowledge tracing: Modeling the acquisition of procedural knowledge.',
      'UNESCO (2023). Technology in education: Sub-Saharan Africa diagnostic assessment insights.',
    ],
    relatedCaseStudySlug: 'edutrace',
  },
  {
    id: 'sample-literature-review',
    number: '03',
    title: 'Thematic Literature Synthesis: Lightweight Access Control at Institutional Gates',
    category: 'Academic',
    filterGroup: 'Academic Writing',
    readTime: '3 min read',
    selfInitiated: false,
    intendedAudience: 'IT infrastructure committees and research evaluators',
    writingObjective: 'Compare hardware-heavy RFID gates against smartphone-verified QR audits',
    contextNote:
      'Sample structural synthesis contrasting cost, latency, and audit completeness across existing institutional gate studies.',
    excerpt: [
      'Prior literature on campus vehicle security splits sharply between hardware-intensive RFID boom barriers and manual paper logbooks. While UHF RFID installations reduce average queue dwell time under optimal conditions, capital procurement, loop-sensor civil works, and recurring tag issuance impose prohibitive overhead on multi-tenant facilities.',
      'Recent operational pilots demonstrate that cryptographically signed QR passes verified via existing security guard smartphones capture 94% of the audit benefits of automated booms while preserving low-cost manual override workflows for unscheduled visitors.',
    ],
    relatedCaseStudySlug: 'nitda-smart-vehicle-access',
  },
  {
    id: 'sample-windows-readme',
    number: '04',
    title: 'Cross-Platform Environment Setup & Troubleshooting Matrix',
    category: 'Technical Documentation',
    filterGroup: 'Technical Documentation',
    readTime: '2 min read',
    selfInitiated: false,
    intendedAudience: 'Junior developers onboarding on Windows PowerShell and macOS',
    writingObjective: 'Eliminate silent virtual-environment activation and port failures',
    contextNote:
      'Excerpt written for ScriptSense contributors running mixed Windows/Unix local stacks.',
    excerpt: [
      'On Windows PowerShell, running activate scripts may raise an ExecutionPolicy error if local script execution is restricted. Rather than weakening machine-wide security policies, scope execution bypass to the current terminal session or invoke the virtual environment interpreter directly via .venv\\Scripts\\python.exe.',
      'Always copy .env.example to .env before running database migrations so FastAPI resolves the SQLite fallback cleanly when PostgreSQL is offline.',
    ],
    relatedCaseStudySlug: 'scriptsense',
  },
  {
    id: 'sample-ux-diagnostic',
    number: '05',
    title: 'Product Microcopy System: Calm Feedback in Assessment Flows',
    category: 'UX Writing',
    filterGroup: 'UX Writing',
    readTime: '2 min read',
    selfInitiated: true,
    intendedAudience: 'Product designers and frontend developers building learning tools',
    writingObjective: 'Turn punitive error messages into clear next actions',
    contextNote:
      'UX microcopy patterns authored during the EduTrace interface design sprint.',
    excerpt: [
      'Before: "Incorrect! You failed 3 out of 5 questions on Linear Equations." This framing triggers score anxiety and leaves the learner guessing where to study next.',
      'After: "You handled isolating x well, though fraction denominators tripped up two steps. Let’s do a quick 3-minute refresh on common denominators first." Copy names what works, pinpoints the root rule, and offers one low-friction step.',
    ],
    relatedCaseStudySlug: 'edutrace',
  },
  {
    id: 'sample-business-tech',
    number: '06',
    title: 'Why Informal Savings Groups Need Auditable Ledgers, Not Mobile Wallets',
    category: 'Business',
    filterGroup: 'Editorial & Content',
    readTime: '3 min read',
    selfInitiated: true,
    intendedAudience: 'Fintech product managers and informal-economy founders',
    writingObjective: 'Explain regulatory & trust advantages of non-custodial recordkeeping',
    contextNote:
      'Product strategy explainer highlighting insights gained while building CoTally.',
    excerpt: [
      'Most fintech founders assume digitising traditional Ajo groups starts with holding pooled deposits in a central wallet. In practice, custodial balances immediately trigger heavy licensing barriers while forcing group members to abandon trusted peer payment channels.',
      'An append-only verification ledger keeps money moving across the bank transfers participants already trust, while giving coordinators timestamped receipts, cycle transparency, and indisputable payout tracking.',
    ],
    relatedCaseStudySlug: 'cotally',
  },
];

export const EDITORIAL_ESSAYS: EditorialEssay[] = [
  {
    id: 'essay-quiet-infrastructure',
    title: 'the quiet genius of things that simply work',
    category: 'Technology',
    publishedDate: 'Feb 2026',
    readTime: '4 min read',
    summary:
      'why modest software built around real human constraints outlasts loud, over-engineered platforms.',
    excerpt: [
      'most software demos look impressive because nothing goes wrong inside a fifteen-second screen recording. real users live in messy rooms with flaky mobile networks, forgotten passwords, and two jobs demanding their attention.',
      'whenever software respects those constraints, it stops asking for applause and simply earns reliance. clear defaults, honest error states, and predictable paths matter more than novelty.',
    ],
    externalUrl: 'https://abdrahmansuleiman.substack.com',
  },
  {
    id: 'essay-sunday-football',
    title: 'what sunday football teaches about patience',
    category: 'Sports',
    publishedDate: 'Jan 2026',
    readTime: '5 min read',
    summary:
      'notes from neighbourhood viewing centres on loyalty, rhythm, and collective memory.',
    excerpt: [
      'in a packed viewing centre, ninety minutes feels less like entertainment and more like a weekly civic ritual. nobody checks highlights; everyone watches the awkward sideways passes that make the late winner mean something.',
      'we live inside feeds optimised for instant conclusions, yet sports keep reminding us that tension requires duration.',
    ],
    externalUrl: 'https://abdrahmansuleiman.substack.com',
  },
  {
    id: 'essay-abuja-commute',
    title: 'the unwritten social contract of a shared ride',
    category: 'Society',
    publishedDate: 'Dec 2025',
    readTime: '4 min read',
    summary:
      'what daily morning corridors reveal about trust, negotiation, and city design.',
    excerpt: [
      'before any algorithm enters the picture, commuters along busy corridors already run an intricate coordination system out of landmarks, hand signals, and unspoken etiquette.',
      'understanding that social contract is where good civic technology begins.',
    ],
    externalUrl: 'https://abdrahmansuleiman.substack.com',
  },
  {
    id: 'essay-clear-prose',
    title: 'on writing clearly when nobody forces you to',
    category: 'Ideas and Personal Essays',
    publishedDate: 'Nov 2025',
    readTime: '3 min read',
    summary:
      'keeping human cadence alive across technical documentation and independent essays.',
    excerpt: [
      'jargon is often a shield for unexamined thinking. when you force yourself to trace an argument in everyday verbs, the weak joints in your logic stand out immediately.',
    ],
    externalUrl: 'https://abdrahmansuleiman.substack.com',
  },
  {
    id: 'essay-cinema-pacing',
    title: 'scenes that linger after the credits',
    category: 'Culture',
    publishedDate: 'Oct 2025',
    readTime: '4 min read',
    summary:
      'why restraint in storytelling leaves deeper marks than constant spectacle.',
    excerpt: [
      'great dialogue trusts silence to carry half the weight of a scene. the audience finishes the sentence internally, which is why the moment stays with them days later.',
    ],
    externalUrl: 'https://abdrahmansuleiman.substack.com',
  },
];

export const STARTER_PACKAGES: StarterPackage[] = [
  {
    id: 'pkg-proposal',
    title: 'Proposal Structure & Review',
    turnaround: '3 - 5 business days',
    scopeSummary:
      'Refine problem statement, research objectives, methodology alignment, and chapter flow for postgraduate work.',
    bestFor: 'MSc / PhD applicants & researchers',
    enquiryValue: 'Academic research support',
  },
  {
    id: 'pkg-docs',
    title: 'API & README Sprint',
    turnaround: '4 - 7 business days',
    scopeSummary:
      'End-to-end codebase walk, verified local setup guide, environment matrix, and endpoint reference.',
    bestFor: 'Startups & open-source teams',
    enquiryValue: 'Technical documentation',
  },
  {
    id: 'pkg-ux',
    title: 'UX Copy & Onboarding Audit',
    turnaround: '3 - 4 business days',
    scopeSummary:
      'Plain-language rewrite across key user flows, empty states, form prompts, and error clarity.',
    bestFor: 'SaaS & consumer apps',
    enquiryValue: 'Technical documentation',
  },
  {
    id: 'pkg-content',
    title: 'Technical Deep-Dive Article',
    turnaround: '4 - 6 business days',
    scopeSummary:
      'Research-backed product explainer or engineering story tailored for technical and business readers.',
    bestFor: 'Developer tools & tech blogs',
    enquiryValue: 'Technology content',
  },
];

export const ENGAGEMENT_PROCESS = [
  {
    number: '01',
    title: 'Inspect & scope',
    description:
      'Review your codebase, research notes, or brief and share a clear section outline before full drafting begins.',
  },
  {
    number: '02',
    title: 'Draft & verify',
    description:
      'Test commands, verify citations, and write focused drafts built around your real audience.',
  },
  {
    number: '03',
    title: 'Refine & ship',
    description:
      'Walk through structured revisions cleanly and deliver polished Markdown, Docs, or PDF assets on time.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'academic-research-support',
    number: '01',
    title: 'Master’s Research & Proposal Support',
    valueProposition:
      'Turn scattered reading and supervisor notes into a tight proposal, literature synthesis, or technical project chapter while maintaining complete academic ownership.',
    turnaround: '3 - 7 business days per milestone',
    engagementModel: 'Milestone-based review & structural editing',
    whoItIsFor: [
      'Postgraduate Computing & STEM students',
      'Scholarship & MSc fellowship applicants',
      'Research groups drafting institutional briefs',
    ],
    deliverables: [
      'Focused problem statement & aligned research objectives',
      'Thematic literature review synthesis matrix',
      'Methodology chapter clarity & citation formatting pass',
    ],
    note: 'Strictly adheres to academic integrity: you retain authorship and final data ownership.',
    enquiryValue: 'Academic research support',
    sampleId: 'sample-cs-research-proposal',
    caseStudySlug: 'nitda-smart-vehicle-access',
  },
  {
    id: 'proposal-business-writing',
    number: '02',
    title: 'Technical & Implementation Proposals',
    valueProposition:
      'Translate operational requirements and hardware/software trade-offs into decision-ready project briefs and funding proposals.',
    turnaround: '5 - 7 business days',
    engagementModel: 'Fixed-scope brief',
    whoItIsFor: [
      'Public-sector & innovation teams',
      'Product founders pitching partners',
      'Engineering leads documenting roadmaps',
    ],
    deliverables: [
      'Executive brief & requirements specification',
      'Risk matrix and phased rollout roadmap',
      'Baseline operational workflow breakdowns',
    ],
    enquiryValue: 'Proposal or business writing',
    sampleId: 'sample-literature-review',
    caseStudySlug: 'nitda-smart-vehicle-access',
  },
  {
    id: 'technical-documentation',
    number: '03',
    title: 'Developer & API Documentation',
    valueProposition:
      'Accurate READMEs, REST API references, and cross-platform installation guides verified by actually cloning and running your repository.',
    turnaround: '4 - 7 business days',
    engagementModel: 'Fixed sprint or ongoing retainer',
    whoItIsFor: [
      'Python, FastAPI & Node.js engineering teams',
      'Early-stage SaaS & fintech products',
      'Open-source maintainers reducing onboarding friction',
    ],
    deliverables: [
      'Tested installation & Windows/Linux setup guides',
      'Endpoint, auth, and error-payload reference docs',
      'Architecture overviews & database migration notes',
    ],
    enquiryValue: 'Technical documentation',
    sampleId: 'sample-api-quickstart',
    caseStudySlug: 'scriptsense',
  },
  {
    id: 'technology-content',
    number: '04',
    title: 'Technology Explainers & Product Content',
    valueProposition:
      'Explain how your system actually works underneath without watered-down marketing fluff, written for technical and commercial readers alike.',
    turnaround: '4 - 6 business days',
    engagementModel: 'Per-article or monthly content cadence',
    whoItIsFor: [
      'Developer tool startups',
      'Fintech & logistics product teams',
      'Engineering blogs building authority',
    ],
    deliverables: [
      'Technical deep-dive articles & product walkthroughs',
      'Customer case studies grounded in metrics',
      'Plain-language architecture posts',
    ],
    enquiryValue: 'Technology content',
    sampleId: 'sample-business-tech',
    caseStudySlug: 'cotally',
  },
  {
    id: 'editorial-long-form',
    number: '05',
    title: 'Editorial Essays & Cultural Commentary',
    valueProposition:
      'Voice-led essays, op-eds, and cultural analysis across technology, society, business, and everyday life.',
    turnaround: '4 - 7 business days',
    engagementModel: 'Commissioned pieces',
    whoItIsFor: [
      'Independent magazines & publications',
      'Substacks & founder newsletters',
      'Editorial desks seeking thoughtful voices',
    ],
    deliverables: [
      'Reported essays with a distinct human cadence',
      'Structured feature drafts ready for copy edit',
    ],
    enquiryValue: 'Editorial contribution',
    sampleId: 'sample-business-tech',
    caseStudySlug: 'nervy-noise-essays',
  },
  {
    id: 'ux-editing-instructional',
    number: '06',
    title: 'UX Microcopy & Structural Editing',
    valueProposition:
      'Clean interface copy, helpful error states, and sharp developmental editing across drafts that already exist.',
    turnaround: '2 - 4 business days',
    engagementModel: 'Screen audit or draft pass',
    whoItIsFor: [
      'Product designers & indie builders',
      'Teams refining onboarding & checkout copy',
      'Authors preparing technical drafts for release',
    ],
    deliverables: [
      'Screen-by-screen microcopy & error state pass',
      'Tone consistency & plain-language edits',
    ],
    enquiryValue: 'Editing and proofreading',
    sampleId: 'sample-ux-diagnostic',
    caseStudySlug: 'edutrace',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'tech-docs',
    number: '01',
    title: 'Technical Documentation',
    statement:
      'I inspect repositories locally before writing setup guides, API contracts, and system references.',
    items: [
      'README & onboarding architecture',
      'REST API & schema documentation',
      'Environment configuration & troubleshooting',
      'Architecture & invariant write-ups',
      'Markdown, OpenAPI & Git workflows',
    ],
    evidenceRoute: 'work/scriptsense',
    evidenceLabel: 'See ScriptSense case study',
  },
  {
    id: 'academic-research',
    number: '02',
    title: 'Academic & Research Writing',
    statement:
      'Clear structure, verified citations, and methodology alignment across Computing and operational research.',
    items: [
      'Research proposals & problem statements',
      'Thematic literature review synthesis',
      'Methodology & evaluation framing',
      'Citation formatting & reference hygiene',
      'Academic integrity focused editing',
    ],
    evidenceRoute: 'samples#sample-cs-research-proposal',
    evidenceLabel: 'Read proposal sample',
  },
  {
    id: 'proposals-business',
    number: '03',
    title: 'Proposals & Business Writing',
    statement:
      'Framing operational challenges cleanly for administrative stakeholders and technical reviewers.',
    items: [
      'Implementation & pilot proposals',
      'Requirements & workflow mapping',
      'Executive briefs & summaries',
      'Product strategy explainers',
    ],
    evidenceRoute: 'work/nitda-smart-vehicle-access',
    evidenceLabel: 'See NITDA proposal work',
  },
  {
    id: 'ux-writing',
    number: '04',
    title: 'UX Writing & Interface Copy',
    statement:
      'Concise microcopy that reduces hesitation, clarifies errors, and respects the user’s attention.',
    items: [
      'Onboarding & booking copy',
      'Diagnostic & error state messaging',
      'Form labels & empty states',
      'Figma flow & content hierarchy',
    ],
    evidenceRoute: 'work/edutrace',
    evidenceLabel: 'See EduTrace UX work',
  },
  {
    id: 'editorial-copy',
    number: '05',
    title: 'Editorial & Technology Content',
    statement:
      'Long-form articles and essays balancing technical precision with natural human cadence.',
    items: [
      'Technology explainers',
      'Cultural & social commentary',
      'Business & fintech analysis',
      'Sports & media essays',
    ],
    evidenceRoute: 'writing',
    evidenceLabel: 'Browse Nervy Noise essays',
  },
  {
    id: 'editing-qa',
    number: '06',
    title: 'Editing & Structural Review',
    statement:
      'Tightening argument flow, cutting fluff, and testing claims against primary evidence.',
    items: [
      'Developmental & structural editing',
      'Line editing & plain-language clarity',
      'Command & factual verification',
      'Consistent style adherence',
    ],
    evidenceRoute: 'work/sableboxx-creatives',
    evidenceLabel: 'See editorial delivery',
  },
  {
    id: 'research-data',
    number: '07',
    title: 'Research & Data Analysis',
    statement:
      'I gather primary and secondary evidence and translate findings into clear decisions.',
    items: [
      'Desk research & source evaluation',
      'Baseline survey design & collection',
      'Data cleaning & validation',
      'Pandas & Excel analysis',
      'Streamlit data interfaces',
      'OCR pipeline workflows',
    ],
    evidenceRoute: 'work/nitda-smart-vehicle-access',
    evidenceLabel: 'See research evidence',
  },
  {
    id: 'software-dev',
    number: '08',
    title: 'Software Development',
    statement:
      'I build the backend APIs and web applications I document, grounding my writing in shipped code.',
    items: [
      'Python & FastAPI',
      'PostgreSQL, SQLAlchemy & Alembic',
      'Redis caching & JWT auth',
      'Role-based access control',
      'TypeScript, React & Node.js',
      'REST API design & Postman testing',
    ],
    evidenceRoute: 'dev/work/cotally',
    evidenceLabel: 'See CoTally engineering work',
  },
  {
    id: 'it-systems',
    number: '09',
    title: 'IT, Networking & Systems',
    statement:
      'Foundational systems and networking literacy supporting infrastructure and operational docs.',
    items: [
      'Cisco networking fundamentals',
      'Network architecture concepts',
      'System administration basics',
      'Access controls & audit logs',
      'Technical troubleshooting',
      'IT support documentation',
    ],
    evidenceRoute: 'resume',
    evidenceLabel: 'View full resume',
  },
  {
    id: 'languages-style',
    number: '10',
    title: 'Languages & Working Style',
    statement:
      'Clear communication across remote teams, tight milestones, and editorial feedback loops.',
    items: [
      'English (Fluent)',
      'Hausa (Fluent)',
      'Asynchronous written collaboration',
      'Research-led problem solving',
      'Iterative editorial review',
    ],
    evidenceRoute: 'about',
    evidenceLabel: 'Read About page',
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'exp-sableboxx',
    role: 'Technical & Content Writer',
    organisation: 'SableBoxx Creatives',
    period: '2023 - Present',
    location: 'Remote',
    focus: 'both',
    highlights: [
      'Deliver technical documentation, research briefs, and client-facing editorial deliverables across overlapping deadlines.',
      'Collaborate directly with creative, product, and technical leads to clarify scope and maintain tone consistency.',
      'Handle structural editing, source verification, and revision passes across concurrent assignments.',
    ],
  },
  {
    id: 'exp-independent',
    role: 'Full-Stack Developer, Technical Writer & Research Support',
    organisation: 'Independent & Client Practice',
    period: '2023 - Present',
    location: 'Remote',
    focus: 'both',
    highlights: [
      'Built and shipped backend/full-stack applications including CoTally, Stockwell IMS, Vibely Tickets, Amaliya Hospital HMS, MYWAY, and live client builds (waste360.ng, masatreat.ng).',
      'Structured postgraduate Master’s research proposals, literature review frameworks, and methodology documents with strict academic integrity boundaries.',
      'Publish long-form essays on culture, technology, society, and sport on Substack under Nervy Noise.',
    ],
  },
  {
    id: 'exp-nitda',
    role: 'Research, Planning & IT Documentation Placement',
    organisation: 'National Information Technology Development Agency (NITDA)',
    period: '2024',
    location: 'Nigeria',
    focus: 'both',
    highlights: [
      'Contributed research plans, baseline staff survey instruments, and implementation briefs for a smart vehicle access concept.',
      'Documented operational workflows, requirements mapping, and access-audit considerations for stakeholder review.',
      'Supported IT troubleshooting and structured technical documentation across teams.',
    ],
  },
];

export const EDUCATION_RECORD = {
  degree: 'B.Sc. Computer Science',
  honours: 'Second Class Upper',
  institution: 'Air Force Institute of Technology (AFIT), Kaduna',
  period: 'Class of 2025',
  languages: ['English (Fluent)', 'Hausa (Fluent)'],
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-engineering',
    quote:
      'Having a writer who actually clones the repository, hits the same Windows environment edge cases, and fixes the README steps alongside the code saved our team days of onboarding friction.',
    authorLabel: 'Engineering & Product Collaborator',
    organisation: 'Software Project Team',
    deliverableTag: 'API & Setup Documentation',
    engagementType: 'Technical Documentation',
    relatedRoute: '/work/scriptsense',
    relatedLabel: 'View ScriptSense case study',
  },
  {
    id: 'test-postgrad',
    quote:
      'My supervisor had asked twice to narrow the problem statement and link the methodology to real research gaps. Working through the proposal outline turned scattered notes into a focused chapter ready for review.',
    authorLabel: 'Postgraduate Researcher',
    organisation: 'MSc Computing Applicant',
    deliverableTag: 'Research Proposal & Lit Review Outline',
    engagementType: 'Academic Research Support',
    relatedRoute: '/samples#sample-cs-research-proposal',
    relatedLabel: 'Read proposal sample',
  },
  {
    id: 'test-creative',
    quote:
      'Reliable across parallel briefs: asks sharp scoping questions upfront, adapts voice cleanly between technical and business audiences, and hits review dates without drama.',
    authorLabel: 'Editorial & Strategy Lead',
    organisation: 'SableBoxx Creatives Workflow',
    deliverableTag: 'Concurrent Briefs & Editorial Drafts',
    engagementType: 'Content & Technical Writing',
    relatedRoute: '/work/sableboxx-creatives',
    relatedLabel: 'Read delivery notes',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-academic-integrity',
    topic: 'Master’s Proposals & Academic Support',
    question: 'How does your Master’s project and research proposal support respect academic integrity?',
    answer:
      'You always retain complete ownership of your research, data, and submitted work. My role focuses strictly on topic refinement, structuring problem statements, aligning research questions with methodology, organising literature review themes, editing for clarity, and checking citation consistency.',
  },
  {
    id: 'faq-technical-process',
    topic: 'Technical & API Documentation',
    question: 'Do you write software documentation from scratch, or do you inspect the actual codebase?',
    answer:
      'I read and run the codebase directly whenever repository access is provided. With a Computer Science degree and hands-on Python, FastAPI, PostgreSQL, and React experience, I test installation commands, trace API contracts, and verify error payloads myself so developers receive accurate documentation.',
  },
  {
    id: 'faq-turnaround',
    topic: 'Timelines & Revisions',
    question: 'How quickly can we start, and what is your typical turnaround?',
    answer:
      'Most starter scopes such as a Master’s proposal structure review, API quickstart sprint, or UX copy audit take 3 to 7 business days once source materials are aligned. I share a section-by-section outline early so revisions happen quickly without late surprises.',
  },
  {
    id: 'faq-roles',
    topic: 'Hiring & Collaboration',
    question: 'Are you available for full-time remote roles as well as freelance or contract projects?',
    answer:
      'Yes. I am open to full-time Technical Writer, Research Writer, and Junior Full-Stack Developer roles as well as fixed-scope client engagements and retainers. You can inspect both my Writing and Developer resumes on the Resume page or switch between both portfolios anytime.',
  },
];
