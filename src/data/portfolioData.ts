import caseCotallyImg from '../assets/images/case_ajoflow_product_1796295277864.jpg';
import caseNitdaImg from '../assets/images/case_nitda_planning_1796295277234.jpg';
import caseScriptSenseImg from '../assets/images/case_scriptsense_dev_1796295277833.jpg';
import heroWriterImg from '../assets/images/hero_writer_editorial_1796276210804.jpg';
import nervyNoiseImg from '../assets/images/nervy_noise_still_life_1796276210787.jpg';
import edutraceShot from '../assets/screenshots/edutrace.png';
import edutraceDiagnoseShot from '../assets/screenshots/edutrace-diagnose.png';
import edutraceLearnShot from '../assets/screenshots/edutrace-learn.png';
import edutraceProgressShot from '../assets/screenshots/edutrace-progress.png';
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
  liveUrl?: string;
  screenshots?: {
    src: string;
    title: string;
    caption: string;
  }[];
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
  wordmark: 'ABDUL',
  monogram: 'AS',
  handle: '@abdulrahmansuleiman',
  fullName: 'Abdulrahman Suleiman Adama',
  primaryIdentity: 'Backend · Frontend · Technical Writing',
  developerIdentity: 'Backend · Frontend · Technical Writing',
  supportingLine: 'I build the system, design the screen, and write it down.',
  taglineHeadline: 'Think clearly. Build deliberately.',
  location: 'Nigeria · Available remotely',
  availability: 'Open to roles and freelance projects',
  email: 'shabduladama@gmail.com',
  devEmail: 'shabduladama@gmail.com',
  substackUrl: 'https://substack.com/@abdulrahmansuleiman',
  githubUrl: 'https://github.com/abduladama001',
  linkedinUrl: '',
  heroImage: heroWriterImg,
  portraitImage: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_17.25.20_62b0f131.jpeg',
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
    image: edutraceShot,
    imageAlt: 'Live EduTrace student dashboard showing root-cause recovery path and subject readiness',
    liveUrl: 'https://edutraceapp.vercel.app/',
    screenshots: [
      {
        src: edutraceShot,
        title: 'Student Dashboard',
        caption: 'Plain-language status cards replacing intimidating red error totals with an actionable recovery banner.',
      },
      {
        src: edutraceLearnShot,
        title: 'Structured Recovery Path',
        caption: 'Four-stage learning sequence and offline download microcopy built for low-bandwidth mobile sessions.',
      },
      {
        src: edutraceDiagnoseShot,
        title: 'Confidence-Paired Diagnostic',
        caption: 'Pre-quiz reassurance framing ("This isn’t a graded exam") and step-by-step instructions.',
      },
      {
        src: edutraceProgressShot,
        title: 'Progress & Mastery View',
        caption: 'Concise weekly summary copy and readiness tags ("On track", "Building", "Needs focus").',
      },
    ],
    overview:
      'EduTrace helps students diagnose wrong quiz answers by tracing errors backward through a STEM prerequisite dependency graph rather than just marking questions wrong.',
    problem:
      'Red quiz scores discourage learners and rarely clarify which earlier concept caused the mistake.',
    contribution:
      'Authored the interface vocabulary, diagnostic explanation prompts, onboarding copy, and recovery milestone notifications across the 27-screen Figma system and live prototype.',
    approach:
      'Replaced punitive error phrasing with calm diagnostic statements: naming the missing foundational rule first and offering an immediate five-minute practice action.',
    deliverables: [
      '27-screen UX copy system & live web prototype (edutraceapp.vercel.app)',
      'Plain-language diagnostic prompt guidelines',
      '5-stage recovery loop information architecture',
      'Microcopy states for progress, offline library, and milestones',
    ],
    outcome:
      'Unified product UX and educational guidance into one live interactive web prototype ready for student usability testing.',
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
    id: 'sample-cs-research-proposal',
    number: '01',
    title: 'Diagnostic Prerequisite Tracing in Secondary STEM E-Learning',
    category: 'Academic Research',
    filterGroup: 'Proposals & Project Writing',
    readTime: '3 min read',
    selfInitiated: true,
    intendedAudience: 'Postgraduate admissions panels and academic supervisors',
    writingObjective:
      'Move from a background gap to a tight problem statement, testable questions and a measurable method',
    contextNote:
      'Structured MSc proposal excerpt. Each section hands the reader to the next, so the methodology answers the questions and the questions answer the problem.',
    excerpt: [
      '**Background.** Digital assessment platforms used in many West African secondary schools work mainly as scoreboards. They tell a learner that an answer is wrong. They rarely say which earlier idea caused the mistake. In subjects that build on themselves, such as algebraic substitution or chemical stoichiometry, a misunderstanding left unresolved in one topic carries into every topic that depends on it.',
      '**Problem statement.** A learner who misses a question on solving linear equations may have a gap in equations, or in fraction arithmetic two levels below. Current platforms treat both cases the same way and send the learner back to the same lesson. Teachers can find the real cause, but with large classes they cannot do it for every learner on every quiz. The open question is whether a lightweight automated tracer can approximate that teacher judgement closely enough to be useful in a Nigerian classroom.',
      '**Research questions.** RQ1: How closely do the root causes identified by a prerequisite tracer match those identified by teachers coding the same errors? RQ2: Do learners who receive targeted micro-remediation based on the tracer improve more on a follow-up test than learners who repeat the original lesson?',
      '**Proposed method.** Subject teachers and I will map the prerequisite concepts for one topic area into a directed acyclic graph (DAG), so that each concept points to the ideas it depends on. Missed quiz items are tagged to concepts, and the tracer walks backward through the graph to the deepest concept the learner also missed. Two teachers will independently code a sample of the same errors, and I will measure agreement between the tracer and the teachers, and between the teachers themselves. For RQ2, two intact classes will sit a pre-test, receive either tracer-based remediation or the standard review, and sit a post-test.',
      '**Limitations.** Two intact classes cannot support broad claims. I treat this as a feasibility study and will report effect sizes with their uncertainty, not a single class gain as proof.',
      '**Expected contribution.** A reusable method, not just a product: a documented prerequisite graph, an error-coding guide that teachers can apply, and evidence on whether automated tracing is accurate enough to justify use in low-bandwidth schools.',
    ],
    codeBlock: {
      label: 'Question · Method · Measure alignment',
      language: 'text',
      code: `RQ1  Tracer diagnosis versus teacher diagnosis
     Method:   Independent error coding by two teachers
     Measure:  Agreement with the tracer, and agreement between teachers

RQ2  Effect of targeted micro-remediation
     Method:   Pre-test, intervention, post-test in two intact classes
     Measure:  Score change by group, reported with effect size`,
    },
    citations: [
      'Corbett, A. T., & Anderson, J. R. (1994). Knowledge tracing: Modeling the acquisition of procedural knowledge.',
      'UNESCO (2023). Technology in education: Sub-Saharan Africa diagnostic assessment insights.',
    ],
    relatedCaseStudySlug: 'edutrace',
  },
  {
    id: 'sample-literature-review',
    number: '02',
    title: 'Thematic Literature Synthesis: Lightweight Access Control at Institutional Gates',
    category: 'Academic',
    filterGroup: 'Academic Writing',
    readTime: '2 min read',
    selfInitiated: false,
    intendedAudience: 'IT infrastructure committees and research evaluators',
    writingObjective:
      'Compare paper logbooks, RFID barriers and smartphone-verified QR passes on one set of criteria',
    contextNote:
      'Structural synthesis excerpt. Sources are grouped by theme instead of listed one by one, and the review ends by naming the gap the project addresses. Citations are omitted here for length.',
    excerpt: [
      '**Capital and upkeep.** Studies of campus and estate vehicle security divide into two camps. One favours automated barriers with RFID readers. The other relies on guards and paper logbooks. Where they work well, automated barriers are generally reported to shorten queues, but the same studies describe heavy up-front costs, civil works for sensors and barriers, and a continuing need to issue and replace tags. For institutions with changing tenants or limited maintenance budgets, these costs come back every year in a way that a logbook never does.',
      '**Audit completeness.** Logbooks are cheap but weak as evidence. Entries are handwritten, rarely cross-checked and hard to search after an incident. RFID systems produce clean records, but only for vehicles that carry a tag. Unregistered and visiting vehicles fall back to manual handling, so the digital record has gaps in exactly the place where risk is highest.',
      '**A middle path.** A smaller set of studies and pilots looks at signed QR passes verified on devices the institution already owns. The argument is that this keeps most of the record-keeping benefit of automated systems at a fraction of the hardware cost, with a manual override for exceptions. The evidence here is thinner, mostly pilots and case reports, so I treat it as promising and not settled.',
      '**Gap.** The literature I reviewed says little about what happens when the people operating the gate do not use smartphones in their daily work, or when staff resist being tracked. Both came up in field feedback for the Smart Gate project and shape the research questions that follow.',
    ],
    codeBlock: {
      label: 'Synthesis matrix',
      language: 'text',
      code: `Paper logbook
  Upfront cost:  Very low
  Queue impact:  Slow and manual
  Audit record:  Partial, hard to search
  Weak point:    Skipped or illegible entries

RFID boom barrier
  Upfront cost:  High
  Queue impact:  Fast for tagged vehicles
  Audit record:  Strong for tagged vehicles only
  Weak point:    Visitors, tag upkeep, outages

Signed QR pass
  Upfront cost:  Low to medium
  Queue impact:  Moderate
  Audit record:  Strong when every scan is logged
  Weak point:    Needs a reliable scanner and a manual fallback`,
    },
    relatedCaseStudySlug: 'nitda-smart-vehicle-access',
  },
  {
    id: 'sample-implementation-brief',
    number: '03',
    title: 'Smart Gate: A Phased Implementation Brief for a Government Vehicle Gate',
    category: 'Business',
    filterGroup: 'Proposals & Project Writing',
    readTime: '3 min read',
    selfInitiated: false,
    intendedAudience: 'Government ICT leadership, security heads and procurement reviewers',
    writingObjective: 'Turn stakeholder feedback into a phased plan an institution can approve',
    contextNote:
      'Excerpt adapted from the Smart Gate proposal for NITDA. Stakeholder feedback is paraphrased and unattributed. The brief leads with the decision, then the evidence, then the plan.',
    excerpt: [
      '**Executive summary.** NITDA controls who enters its premises, but it has no reliable way to connect a vehicle that came in with a vehicle that left. Smart Gate closes that gap with registered QR passes, a scan at entry and exit, and an audit record that security and administrators can both trust. This brief sets out how to introduce it in three phases without disrupting the people who use the gate every day.',
      '**What the field work changed.** The first design assumed guards would scan passes on their own phones. Conversations with security leadership and staff showed that this does not match how the gate works. Guards do not use phones on duty, and leadership asked for a dedicated scanner that staff can simply present a pass to. The plan below is built on that correction. Security activity now sits on a single station screen, and each officer clocks in at the start of a shift so that every scan is tied to a named person.',
      '**Requirements that came from staff.** Staff asked for some assurance about the condition of their vehicle while parked, because damage disputes currently end in blame on security. Visitor passes were taken out of scope, since visiting vehicles are not recorded today. Some staff do not want their movements tracked, so the system limits who can see logs and states plainly what is recorded. Staff who cannot present a pass, for example someone on a call, can be admitted through manual entry, which is logged in the same way as a scan.',
      '**Roadmap.** Phase 1, baseline and design: confirm the survey findings, walk each gate with the security team, and agree the scanner specification and the rules for who can read logs. Phase 2, controlled pilot: run Smart Gate at one entry point with a dedicated scanner and a manual fallback, and review the results with security and a staff group. Phase 3, rollout and review: extend to all gates, add the vehicle condition snapshot if the pilot shows it is needed, and compare the audit data against the baseline.',
      '**How success is judged.** The pilot answers three questions. Does every vehicle that enters have a recorded exit? Does the gate move at least as fast as it does today? How often is the manual fallback used, and why? If the answers are not good enough, the pilot changes the plan before the rollout does.',
    ],
    codeBlock: {
      label: 'Risk register (excerpt)',
      language: 'text',
      code: `Risk: Guards do not adopt the system
  Likelihood: Medium    Impact: High
  Response:   Dedicated scanner, one station screen, a short clock-in at
              shift start, and on-site training during the pilot

Risk: Staff resist movement tracking
  Likelihood: Medium    Impact: Medium
  Response:   Role-based log access, a plain-language notice of what is
              recorded, and a policy review with a staff group

Risk: Staff cannot present a pass (no phone, on a call)
  Likelihood: High      Impact: Low
  Response:   Manual entry by the officer, logged as a manual admission

Risk: Disputes over vehicle damage
  Likelihood: Medium    Impact: Medium
  Response:   Optional check-in snapshot, evaluated during the pilot

Risk: Scanner or network outage
  Likelihood: Low       Impact: High
  Response:   Scanning that keeps working offline and syncs when the
              connection returns`,
    },
    relatedCaseStudySlug: 'nitda-smart-vehicle-access',
  },
  {
    id: 'sample-api-quickstart',
    number: '04',
    title: 'FastAPI Idempotency & Payout Guard Guide',
    category: 'Technical Documentation',
    filterGroup: 'Technical Documentation',
    readTime: '2 min read',
    selfInitiated: false,
    intendedAudience: 'Backend contributors integrating payment-verification endpoints',
    writingObjective: 'Prevent duplicate financial ledger writes during network retries',
    contextNote:
      'Excerpt adapted from developer documentation for submitting contribution confirmations safely. It states the rule, shows the request, then covers the failure cases a developer will actually hit.',
    excerpt: [
      '**Overview.** Every state-changing endpoint under /api/v1/contributions requires an Idempotency-Key header. The key lets a client retry a request after a timeout or a dropped connection without creating a second ledger entry.',
      '**Key format.** Generate the key on the client and make it deterministic for the action you are performing, for example cycle3-member14-attempt1. Use at most 64 characters. Reuse the same key when you retry the same request. Use a new key only when you intend a new contribution.',
      '**What the server does.** When a request arrives with a key the server has already seen for the same authenticated user and group, it returns the original HTTP status and response body and writes nothing new. If the same key arrives with a different request body, the server rejects it with 422 and the code idempotency_key_reuse, because that almost always means a client bug.',
      '**If a request is still processing.** A retry that arrives while the first request is in flight returns 409 with the code request_in_progress. Wait briefly and retry with the same key.',
      '**Reversals.** Balances are never changed with SQL UPDATE arithmetic on a user column. A reversal adds a new counter-entry linked to the original transaction UUID, so an auditor can rebuild any balance by reading the entries in order.',
      '**Common mistake.** Generating a new random key on every retry defeats the guard. If your client builds keys from a random UUID, store it with the pending action and send the stored value on every retry.',
    ],
    codeBlock: {
      label: 'POST /api/v1/contributions · Request and expected behaviour',
      language: 'bash',
      code: `curl -X POST https://api.example.org/v1/contributions \\
  -H "Authorization: Bearer <token>" \\
  -H "Idempotency-Key: cycle3-member14-attempt1" \\
  -H "Content-Type: application/json" \\
  -d '{"group_id": "grp_891a", "amount_kobo": 2500000}'

# First call:                    201 Created, one ledger entry written
# Retry with the same key:       201 Created, same body, nothing new written
# Same key, different amount:    422 idempotency_key_reuse`,
    },
    relatedCaseStudySlug: 'cotally',
  },
  {
    id: 'sample-api-error-reference',
    number: '05',
    title: 'Error Reference: What the Client Should Do After Every Failure',
    category: 'Technical Documentation',
    filterGroup: 'Technical Documentation',
    readTime: '2 min read',
    selfInitiated: false,
    intendedAudience: 'Developers building a client against the contributions API',
    writingObjective: 'Tell the developer exactly what to do next after each error',
    contextNote:
      'Error reference adapted from the same documentation set. Every row says what happened and what the client should do about it, not only what the status code means.',
    excerpt: [
      'All errors share one shape: an HTTP status, a stable code, a message for developers, and a request_id to quote when you contact support. Match on the code, never on the message text. Messages can be reworded. Codes will not be.',
      'Retry only when the table says to. Errors in the 4xx range mean the request itself has to change, except 409 and 429, which are about timing. Retrying a 4xx unchanged will fail again.',
      'Do not show the raw message to a member. Messages are written for developers. Map each code to your own wording in the interface.',
    ],
    codeBlock: {
      label: 'Error payload and codes',
      language: 'text',
      code: `{
  "error": {
    "code": "idempotency_key_reuse",
    "message": "This key was already used with a different request body.",
    "request_id": "req_7f3a91"
  }
}

400  missing_idempotency_key   Add the header and resend.
401  invalid_token             Refresh the token, then resend.
403  not_group_member          Stop. This user cannot act on this group.
404  group_not_found           Check group_id. Do not retry.
409  request_in_progress       Wait 2 seconds, retry with the SAME key.
422  idempotency_key_reuse     Use a new key only for a genuinely new request.
422  invalid_amount            amount_kobo must be a positive integer.
429  rate_limited              Wait for the Retry-After seconds, then retry.
500  internal_error            Retry once with the same key, then contact
                               support with the request_id.`,
    },
    relatedCaseStudySlug: 'cotally',
  },
  {
    id: 'sample-windows-readme',
    number: '06',
    title: 'Cross-Platform Environment Setup & Troubleshooting Matrix',
    category: 'Technical Documentation',
    filterGroup: 'Technical Documentation',
    readTime: '2 min read',
    selfInitiated: false,
    intendedAudience: 'Junior developers onboarding on Windows PowerShell and macOS',
    writingObjective: 'Eliminate silent virtual-environment activation and port failures',
    contextNote:
      'Excerpt written for ScriptSense contributors running mixed Windows and Unix machines. Every command was run on both platforms before it went into the guide.',
    excerpt: [
      '**Before you start.** You need Python 3, Git and a terminal: PowerShell on Windows, Terminal on macOS. PostgreSQL is optional. If it is not running, the app falls back to SQLite so you can keep working.',
      '**Create and activate the environment.** On macOS, run source .venv/bin/activate. On Windows PowerShell, run .venv\\Scripts\\Activate.ps1. If PowerShell refuses with an ExecutionPolicy error, do not loosen the policy for the whole machine. Allow scripts for the current terminal session only, or skip activation and call .venv\\Scripts\\python.exe directly.',
      '**Set up your environment file first.** Copy .env.example to .env before you run any migration. With the file in place, the app falls back to SQLite cleanly when PostgreSQL is offline.',
      'Start the server with python -m uvicorn app.main:app --reload. Using python -m runs the server from the environment you just activated, which avoids the common case where an older global install answers instead.',
      '**When something fails.** The matrix below lists the failures new contributors hit most often, in the order they usually appear.',
    ],
    codeBlock: {
      label: 'Troubleshooting matrix',
      language: 'text',
      code: `Symptom:  "running scripts is disabled on this system"
Cause:    PowerShell ExecutionPolicy
Fix:      Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
          (affects this terminal window only)

Symptom:  "uvicorn is not recognized"
Cause:    The virtual environment is not active
Fix:      Activate it, or run: python -m uvicorn ...

Symptom:  "Address already in use" on port 8000
Cause:    An earlier server is still running
Fix:      Windows: netstat -ano | findstr :8000, then taskkill /PID <pid> /F
          macOS:   lsof -i :8000, then kill <pid>
          Or start on another port with --port 8001

Symptom:  Cannot connect to the database
Cause:    PostgreSQL is off and .env is missing
Fix:      Copy .env.example to .env to use the SQLite fallback

Symptom:  ModuleNotFoundError
Cause:    Packages were installed outside the environment
Fix:      Activate the environment, then run pip install -r requirements.txt`,
    },
    relatedCaseStudySlug: 'scriptsense',
  },
  {
    id: 'sample-business-tech',
    number: '07',
    title: 'Why Informal Savings Groups Need Auditable Ledgers, Not Mobile Wallets',
    category: 'Business',
    filterGroup: 'Editorial & Content',
    readTime: '2 min read',
    selfInitiated: true,
    intendedAudience: 'Fintech product managers and informal-economy founders',
    writingObjective: 'Explain the regulatory and trust advantages of non-custodial recordkeeping',
    contextNote:
      'Product strategy explainer drawn from building CoTally. It opens with the common assumption, tests it against how Ajo groups actually work, and ends with the trade-off.',
    excerpt: [
      'Ask a fintech founder how to digitise an Ajo group and the first answer is usually a wallet: collect everyone’s contribution into one account, then pay out each cycle. It sounds clean. It also changes what the product is.',
      'The moment an app holds the pool, it is holding other people’s money. In Nigeria that typically brings licensing and compliance obligations that a small team cannot carry, and it makes the app the thing members must trust with their savings. Members also have to move their money off the transfer channels they already use. Many will not.',
      'Look at what an Ajo group actually needs. Contributions already move by bank transfer between people who know each other. What breaks is the record. Who paid this cycle? Who is next? Was the payout sent? When the answers live in a notebook or a WhatsApp thread, disputes start from memory, not from malice, and the coordinator carries all of the blame.',
      'An append-only ledger answers those questions without touching the money. Each contribution is a timestamped entry linked to its evidence. Corrections are new entries, never edits, so the history stays intact. Coordinators get receipts, members get a view of the whole cycle, and nobody has to trust a number that could be quietly changed.',
      'The trade-off is being honest about what the product does not do. A ledger does not move money and cannot stop a member from defaulting. It makes defaults visible early and makes payouts provable. For groups that run on reputation, that is often the missing piece. The lesson from building CoTally was to ask what actually fails before deciding what to build.',
    ],
    relatedCaseStudySlug: 'cotally',
  },
  {
    id: 'sample-essay-shared-ride',
    number: '08',
    title: 'The Unwritten Social Contract of a Shared Ride',
    category: 'Editorial',
    filterGroup: 'Editorial & Content',
    readTime: '2 min read',
    selfInitiated: true,
    intendedAudience: 'Editors and readers of culture and civic-technology writing',
    writingObjective: 'Turn a daily observation into an argument about trust and design',
    contextNote:
      'Essay excerpt in the voice of my independent writing. It starts with a scene, makes one argument, and ends with a consequence for people who build products.',
    excerpt: [
      'Nobody hands you the rules of a shared ride. You learn them by watching. Money moves forward, from hand to hand, until it reaches the driver, and change travels back the same way. Nobody counts it twice. A stranger holds your fare for a few seconds and you do not think about it.',
      'Then there is the language of stopping. “Next junction” means the next one. A tap on the roof means now. Someone near the door steps out so the person in the corner can leave, then gets back in without comment. The driver watches the road and the mirror at the same time, keeping a map of who is going where and who has paid.',
      'None of this is written anywhere, and all of it works. It works because everyone shares one interest: getting to work with the least friction. People negotiate space, pace and trust in seconds, in a vehicle that was never built for any of it.',
      'This is what I keep returning to when I think about ride-sharing apps. The usual pitch assumes the system is missing, that without a platform there is only chaos. A morning on any busy Abuja corridor shows the opposite. A system exists. It is informal, it has its own etiquette, and it already solves the problems apps promise to solve: who pays, who gets off, and how long anyone waits.',
      'Good civic technology starts by reading that system before replacing it. What does the passenger who passes the fare forward get from the arrangement? What does the driver lose if the fare goes through a phone? What happens to the person who has no smartphone? A product that cannot answer those questions will feel foreign even when it works.',
      'The shared ride is not an inefficiency to remove. It is a social contract that happens to include a vehicle. Design around it and people will use what you build. Ignore it and they will keep doing what they were already doing.',
    ],
    relatedCaseStudySlug: 'nervy-noise-essays',
  },
  {
    id: 'sample-ux-diagnostic',
    number: '09',
    title: 'Product Microcopy System: Calm Feedback in Assessment Flows',
    category: 'UX Writing',
    filterGroup: 'UX Writing',
    readTime: '2 min read',
    selfInitiated: true,
    intendedAudience: 'Product designers and frontend developers building learning tools',
    writingObjective: 'Turn punitive error messages into clear next actions',
    contextNote:
      'UX microcopy patterns authored during the EduTrace interface design sprint, with the rules I applied and a screen-by-screen set of before and after examples.',
    excerpt: [
      '**Principle.** Every message in a learning product has three jobs: say what happened, say why it matters, and offer one small next step. Most error text does only the first, and in a tone that sounds like a verdict.',
      '**Before:** “Incorrect! You failed 3 out of 5 questions on Linear Equations.” This framing triggers score anxiety and leaves the learner guessing where to study next.',
      '**After:** “You handled isolating x well, though fraction denominators tripped up two steps. Let’s do a quick 3-minute refresh on common denominators first.” The copy names what worked, points to the root rule, and offers one low-friction step.',
      '**Rules applied across the flow.** Describe the work, not the learner. Name the specific concept. Offer one next step, not a menu. Save exclamation marks for real achievements. Write for a learner on a small screen with a patchy connection, so the first sentence has to carry the meaning.',
    ],
    codeBlock: {
      label: 'Screen-by-screen copy',
      language: 'text',
      code: `Empty state (no quizzes yet)
  Before:  No data.
  After:   Nothing here yet. Take your first quiz and we’ll show you
           where to start.

Form error (blank answer)
  Before:  Invalid input.
  After:   Add an answer before you continue. A rough one is fine.

Weak topic result
  Before:  Weak area detected: Fractions.
  After:   Fractions are slowing you down in algebra. Start with a
           3-minute refresher.

Success (topic mastered)
  Before:  Task completed.
  After:   Equations: done. You can move on to the next topic.

Connection lost
  Before:  Error 503.
  After:   We lost your connection. Your answers are saved. Try again
           when you’re back online.`,
    },
    relatedCaseStudySlug: 'edutrace',
  },
  {
    id: 'sample-structural-edit',
    number: '10',
    title: 'Structural Edit: Putting the Decision First',
    category: 'UX Writing',
    filterGroup: 'UX Writing',
    readTime: '2 min read',
    selfInitiated: true,
    intendedAudience: 'Founders and product teams who send updates, proposals and requests',
    writingObjective: 'Move the decision to the top and cut what the reader does not need',
    contextNote:
      'Before and after of a project update, with the notes I would send back to the writer. The names and details are invented for the exercise.',
    excerpt: [
      '**Before:** “So last quarter we did a lot of work on the onboarding flow and there were some issues with signup that came up after the redesign, which we think were mostly because of the new verification step, although it could also be the email provider, and anyway the team has been looking at it and we think we might need to either roll back the verification step or maybe delay the launch of the referral feature, which depends on signups, and we would like to know what you think before the end of the month.”',
      '**After:** “Decision needed by the end of the month: roll back the new verification step, or delay the referral launch. Why: signups dropped after the onboarding redesign. The verification step is the most likely cause and the email provider is the second. Options: (1) Roll back verification and keep the referral date, at the cost of weaker account checks. (2) Keep verification and delay referrals until signups recover, because referrals depend on signups. Next step: tell us which option you prefer. Either way, we will confirm the cause with a one-week test.”',
      '**What I changed.** I moved the decision and the deadline to the first line, because that is why the reader opened the message. I separated the cause from the options and labelled the cause as a likelihood, not a fact. I spelled out the dependency between referrals and signups, which the original buried in a clause. I cut the history of what the team did last quarter. It can sit in an appendix if anyone asks.',
    ],
    relatedCaseStudySlug: 'sableboxx-creatives',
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
    externalUrl: 'https://substack.com/@abdulrahmansuleiman',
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
    externalUrl: 'https://substack.com/@abdulrahmansuleiman',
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
      'nobody hands you the rules of a shared ride. you learn them by watching. money moves forward, from hand to hand, until it reaches the driver, and change travels back the same way. nobody counts it twice. a stranger holds your fare for a few seconds and you do not think about it.',
      'then there is the language of stopping. “next junction” means the next one. a tap on the roof means now. someone near the door steps out so the person in the corner can leave, then gets back in without comment.',
      'good civic technology starts by reading that social contract before replacing it. the shared ride is not an inefficiency to remove. design around it and people will use what you build.',
    ],
    externalUrl: 'https://substack.com/@abdulrahmansuleiman',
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
    externalUrl: 'https://substack.com/@abdulrahmansuleiman',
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
    externalUrl: 'https://substack.com/@abdulrahmansuleiman',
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
    sampleId: 'sample-implementation-brief',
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
    sampleId: 'sample-essay-shared-ride',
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
    evidenceRoute: 'samples#sample-structural-edit',
    evidenceLabel: 'See structural edit sample',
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
