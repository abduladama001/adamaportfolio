import edutraceShot from '../assets/screenshots/edutrace.png';
import edutraceDiagnoseShot from '../assets/screenshots/edutrace-diagnose.png';
import edutraceLearnShot from '../assets/screenshots/edutrace-learn.png';
import edutraceProgressShot from '../assets/screenshots/edutrace-progress.png';

export interface DevProject {
  slug: string;
  number: string;
  title: string;
  group: 'Backend & API' | 'Full-Stack' | 'Product & UI';
  role: string;
  status: 'Built' | 'Working Prototype' | 'Planned';
  stack: string[];
  metricBadge: string;
  oneLiner: string;
  repoUrl?: string;
  repoPrivate?: boolean;
  liveUrl?: string;
  problem: string;
  decisions: {
    title: string;
    detail: string;
  }[];
  results: string;
  architectureDetails?: {
    heading: string;
    summary: string;
  }[];
  retrospective: string;
  codeSnippet?: {
    label: string;
    language: string;
    code: string;
  };
  storySections?: {
    whyTitle: string;
    whyParagraphs: string[];
    feedbackTitle: string;
    feedbackBody: string;
    invariantsTitle: string;
    invariants: {title: string; detail: string}[];
    workingItems: string[];
    notYetItems: string[];
    firstTest: string;
  };
  screenshots?: {
    src: string;
    title: string;
    caption: string;
  }[];
}

export interface ClientSite {
  id: string;
  name: string;
  sector: string;
  status: 'Deployed';
  url: string;
  hostLabel: string;
  role: string;
  stack: string[];
  summary: string;
  highlights: string[];
}

export const DEV_KPI_STATS = [
  {value: 97, label: 'API endpoints built in CoTally'},
  {value: 86, label: 'Passing backend tests in CoTally'},
  {value: 30, label: 'Role-scoped routes in Vibely Tickets'},
  {value: 42, label: 'Interactive screens in MYWAY prototype'},
];

export const DEV_MARQUEE_ITEMS = [
  'Python',
  'FastAPI',
  'React',
  'TypeScript',
  'PostgreSQL',
  'SQLite',
  'SQLAlchemy',
  'Jinja2',
  'Node.js',
  'Express',
  'Docker',
  'Figma',
];

export const DEV_PROJECTS: DevProject[] = [
  {
    slug: 'cotally',
    number: '01',
    title: 'CoTally',
    group: 'Full-Stack',
    role: 'Backend & Full-Stack Builder',
    status: 'Built',
    stack: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    metricBadge: '97 API endpoints · 86 backend tests',
    oneLiner:
      'Ajo/Esusu group savings management platform built with an append-only auditable ledger so groups verify payments without the app holding funds.',
    repoPrivate: true,
    liveUrl: 'https://cotallyapp.vercel.app/#/landing',
    problem:
      'Rotating-savings groups are often run from notebooks and chat threads. That makes it hard to verify who has paid, whose payout round is next, and who has defaulted, leaving disputes difficult to settle fairly.',
    decisions: [
      {
        title: 'Money rules live in code and the database',
        detail:
          'Contribution status is derived rather than edited in place. The ledger is append-only so corrections create linked entries, a unique index allows only one active payout per round, and amounts are stored as integer kobo rather than floats.',
      },
      {
        title: 'Safe under concurrency and retries',
        detail:
          'Payout approvals lock the target row so concurrent admin clicks resolve cleanly to one winner. Every write submission carries an idempotency key so retried requests never create duplicate entries.',
      },
      {
        title: 'Notifications isolated from ledger writes',
        detail:
          'Reminders and alerts are queued as outbox events and dispatched asynchronously by a background worker with retries, ensuring failed message delivery never blocks or corrupts a payment record.',
      },
      {
        title: 'Scoped platform administration',
        detail:
          'The platform console surfaces accounts, groups, and message delivery telemetry while keeping private group ledgers, receipts, and payouts inaccessible. Admin accounts enforce authenticator-app MFA and rotated HttpOnly refresh cookies.',
      },
    ],
    results:
      '86 backend tests pass (plus 1 PostgreSQL-specific test, 11 frontend tests), covering 97 API endpoints, 23 data models, and 6 database migrations. CI runs on SQLite and PostgreSQL 16 and verifies forward and rollback migrations; Docker Compose boots the database, API, worker, and React frontend together.',
    architectureDetails: [
      {
        heading: '97 FastAPI Endpoints & Domain Isolation',
        summary:
          'Routes span group creation, contribution verification receipts, payout schedules, member invitations, and scoped platform administration that monitors queue health without accessing private group ledgers.',
      },
      {
        heading: 'Concurrency, Locks & Integer Money Rules',
        summary:
          'Payout approval uses SELECT ... FOR UPDATE row locking, amounts store as integer kobo across 23 SQLAlchemy models, unique constraints guarantee one active payout per round, and write routes enforce idempotency keys.',
      },
      {
        heading: 'Transactional Outbox & Worker Topology',
        summary:
          'Contribution events and payment alerts write into an outbox table inside the ledger transaction and dispatch asynchronously via a dedicated worker container so external provider timeouts never roll back financial records.',
      },
      {
        heading: '86 Backend + 11 Frontend Verification Suite',
        summary:
          'CI runs against both SQLite and PostgreSQL 16 across 6 Alembic forward/rollback migrations, verifying MFA enforcement, rotated HttpOnly refresh tokens, idempotent retries, and race-condition payout locking.',
      },
    ],
    retrospective:
      'I would add recovery backup codes for authenticator-app MFA on admin accounts, and move the short-lived access token out of localStorage into memory with silent cookie refresh.',
    codeSnippet: {
      label: 'CoTally · Idempotent contribution & row-locked payout pattern',
      language: 'python',
      code: `# Integer kobo amounts + database-enforced single payout per round
class PayoutApprovalService:
    async def approve(self, db: AsyncSession, cycle_id: UUID, admin_id: UUID):
        stmt = (
            select(PayoutCycle)
            .where(PayoutCycle.id == cycle_id)
            .with_for_update()
        )
        cycle = (await db.execute(stmt)).scalar_one()
        if cycle.status != CycleStatus.PENDING:
            raise ConflictError("Round already settled.")
        cycle.status = CycleStatus.APPROVED
        cycle.approved_by = admin_id`,
    },
  },
  {
    slug: 'event-ticketing',
    number: '02',
    title: 'Vibely Tickets',
    group: 'Backend & API',
    role: 'Backend & Full-Stack Developer',
    status: 'Built',
    stack: ['FastAPI', 'SQLAlchemy', 'Jinja2', 'PostgreSQL'],
    metricBadge: '16 tests · 30 routes · 4 roles',
    oneLiner:
      'Two-step event reservation and ticketing platform with QR validation, PDF passes, and atomic audit trails that block duplicate door check-ins.',
    repoUrl: 'https://github.com/abduladama001/vibely_tickets',
    liveUrl: 'https://vibelytickets.vercel.app/',
    problem:
      'Informal event ticket sales make payment reconciliation slow and gate verification unreliable, creating queues and leaving organisers vulnerable to reused screenshots.',
    decisions: [
      {
        title: 'Reserve first, activate on payment',
        detail:
          'Checkout runs in two steps: reservation holds seats under a pending order, and only confirmed payment activates issued tickets. Failed or expired checkouts release inventory automatically.',
      },
      {
        title: 'Viewing a ticket never admits anyone',
        detail:
          'Scanning a QR code opens a read-only pass page for attendees, whereas admission uses a separate inspector-only check-in route that rejects used, refunded, unpaid, or cancelled tickets and marks entry once.',
      },
      {
        title: 'Transactional audit logging',
        detail:
          'Purchases, refunds, event changes, and door scans write audit records inside the same database transaction as the mutation, so rolled-back requests leave zero phantom audit rows.',
      },
      {
        title: 'Unified payment adapter layer',
        detail:
          'Mock gateway, Paystack, Stripe, and Flutterwave adapters share a single interface for clean provider switching before live deployment.',
      },
    ],
    results:
      '16 automated tests pass covering the transactional reservation and admission core across 30 routes and 4 roles (customer, organiser, inspector, administrator), complete with PDF tickets, seat maps, email receipts, and revenue analytics.',
    retrospective:
      'Before processing live funds, I would replace return-URL payment confirmation callbacks with each provider’s signed webhook so orders settle reliably even if a buyer closes their browser early.',
    codeSnippet: {
      label: 'Vibely Tickets · Single-use inspector check-in guard',
      language: 'python',
      code: `@router.post("/inspector/check-in/{ticket_code}")
def admit_attendee(ticket_code: str, inspector: StaffUser, db: Session):
    ticket = db.query(Ticket).filter_by(code=ticket_code).with_for_update().first()
    if not ticket or ticket.status != TicketStatus.ACTIVE:
        raise HTTPException(status_code=409, detail="Ticket invalid or already used.")
    ticket.status = TicketStatus.CHECKED_IN
    ticket.checked_in_at = datetime.now(timezone.utc)
    write_audit_row(db, actor=inspector.id, action="CHECK_IN", target=ticket.id)
    db.commit()`,
    },
  },
  {
    slug: 'hospital-management',
    number: '03',
    title: 'Amaliya Hospital HMS',
    group: 'Full-Stack',
    role: 'Full-Stack Developer',
    status: 'Built',
    stack: ['FastAPI', 'Jinja2', 'SQLAlchemy', 'PostgreSQL'],
    metricBadge: '7 staff modules · Isolated auth',
    oneLiner:
      'Clinical hospital operations suite separating patient self-service from staff consoles with isolated sessions, pharmacy inventory, and linked billing.',
    repoUrl: 'https://github.com/abduladama001/Amaliya_Hospital',
    liveUrl: 'https://amaliyahospital.vercel.app/',
    problem:
      'Medical software holds sensitive clinical and billing records, requiring strict role isolation so patients never reach administrative workflows even within the same browser session.',
    decisions: [
      {
        title: 'Separate portals and separate session keys',
        detail:
          'Patients and clinical staff authenticate on distinct login routes using isolated session keys, preventing cross-portal privilege confusion.',
      },
      {
        title: 'Zero hardcoded default admin passwords',
        detail:
          'On initial startup the application generates a random bootstrap admin password, logs it once, and enforces an immediate password change before dashboard access is unlocked.',
      },
      {
        title: 'Role-matched clinical modules',
        detail:
          'Admins configure doctors, wards, and medication catalogues; clinical staff manage patients, appointments, admissions, dispensing, and invoices; patients view their own appointments and bills read-only.',
      },
      {
        title: 'Pharmacy dispensing linked to invoicing',
        detail:
          'Dispensing medication atomically decrements shelf stock, flags reorder thresholds, and appends line items directly to the patient’s active invoice.',
      },
    ],
    results:
      'Covers 7 operational staff modules (patients, doctors, appointments, records, wards/beds, pharmacy, billing) and runs on SQLite locally or PostgreSQL in deployment, tested locally against PostgreSQL.',
    retrospective:
      'Next steps would add automated regression tests focused on cross-portal authorisation boundaries alongside online invoice card settlement.',
  },
  {
    slug: 'smart-gate',
    number: '04',
    title: 'Smart Gate',
    group: 'Product & UI',
    role: 'Researcher & Full-Stack Contributor',
    status: 'Built',
    stack: ['Web App', 'Product Design', 'Requirements Analysis', 'QR Access'],
    metricBadge: 'NITDA Gate Portal · Live Demo',
    oneLiner:
      'Zero-hardware QR vehicle access and audit-logging web portal built for institutional NITDA parking gates using only staff smartphones.',
    repoPrivate: true,
    liveUrl: 'https://nitda.smartgate.peermate.site/',
    problem:
      'Government and institutional parking facilities need auditable vehicle verification (covering regular staff, visitors, and borrowed vehicles) without procuring costly barrier or RFID hardware.',
    decisions: [
      {
        title: 'Smartphone camera as the verification scanner',
        detail:
          'Aligned with hardware constraints by designing gate check-ins around encrypted QR credentials scanned directly from staff smartphones.',
      },
      {
        title: 'Dedicated visitor & borrowed-vehicle path',
        detail:
          'Separated recurring approved vehicles from temporary visitor and borrowed-car overrides so security guards handle exceptions cleanly without skipping audit logs.',
      },
      {
        title: 'Offline fallback and gate audit visibility',
        detail:
          'Mapped live gate telemetry alongside structured exception logs and manual fallback verification rules when local mobile connectivity drops.',
      },
    ],
    results:
      'Shipped the NITDA Smart Gate verification web portal alongside the end-to-end research plan, baseline gate workflow analysis, functional requirements specification, and security audit framework.',
    retrospective:
      'First field validation should stress-test smartphone QR scanning under harsh midday glare and poor evening lighting at an actual campus gate.',
  },
  {
    slug: 'stockwell',
    number: '05',
    title: 'Stockwell IMS',
    group: 'Full-Stack',
    role: 'Full-Stack Developer',
    status: 'Built',
    stack: ['FastAPI', 'Jinja2', 'SQLite', 'PostgreSQL'],
    metricBadge: '5 roles · Batch & multi-warehouse stock',
    oneLiner:
      'Inventory management combining a public customer storefront and a role-based back office, with every stock change logged to a user and reason.',
    repoUrl: 'https://github.com/abduladama001/stockwell-IMS',
    problem:
      'Small businesses frequently track stock across paper notebooks or disconnected spreadsheets, meaning shortages, discrepancies, and expired goods are noticed only after revenue is lost.',
    decisions: [
      {
        title: 'Single service for every quantity change',
        detail:
          'Manual adjustments, received purchase orders, and fulfilled sales all route through one stock service that records who acted and why, preventing movement logs from drifting away from inventory counts.',
      },
      {
        title: 'One backend, two front doors',
        detail:
          'The customer storefront and internal back office share the same domain services and database, turning storefront checkouts directly into trackable sales orders for staff invoicing and fulfilment.',
      },
      {
        title: 'Route-level RBAC and salted hashing',
        detail:
          'Five roles (administrator, warehouse, sales, purchasing, auditor) map explicitly to allowed actions on routes, paired with salted PBKDF2 password hashing.',
      },
      {
        title: 'Batch recall and expiry visibility',
        detail:
          'Batch lookups trace every warehouse still holding units from a specific batch, while operational dashboards highlight expired and soon-to-expire stock.',
      },
    ],
    results:
      'Supports full purchase order and sales order lifecycles, barcode lookup, QR product labels, CSV import/export, supplier performance metrics, and depletion projections across SQLite locally and PostgreSQL in deployment.',
    retrospective:
      'I would write an automated integration test suite around the central stock movement service first, since every inventory mutation flows through that boundary.',
    codeSnippet: {
      label: 'Stockwell IMS · Unified stock movement ledger flow',
      language: 'python',
      code: `def record_stock_movement(
    db: Session,
    *,
    item_id: int,
    warehouse_id: int,
    delta: int,
    reason: MovementReason,
    actor_id: int,
) -> StockMovement:
    # Single transactional entry point keeps balances & audit trail identical
    balance = get_or_create_balance(db, item_id, warehouse_id)
    if balance.quantity + delta < 0:
        raise InsufficientStockError("Adjustment would leave negative stock.")
    balance.quantity += delta
    return create_movement_row(db, item_id, warehouse_id, delta, reason, actor_id)`,
    },
  },
  {
    slug: 'myway',
    number: '06',
    title: 'MYWAY',
    group: 'Product & UI',
    role: 'Product Designer & Full-Stack Builder',
    status: 'Working Prototype',
    stack: ['Next.js', 'FastAPI', 'SQLAlchemy', 'Product Design'],
    metricBadge: '42 screens · 38 API paths · 28 tests',
    oneLiner:
      'Seat-booked shared commute platform designed for Abuja’s Gwarinpa-to-Wuse corridor, engineered from product brief to working rider prototype.',
    repoUrl: 'https://github.com/wailee2/myway',
    problem:
      'Dedicated ride-hailing trips are expensive for daily commuters, while informal roadside sharing compromises predictability and safety. Commuters travelling identical corridors pay separately for empty seats.',
    decisions: [
      {
        title: 'Focused single-corridor launch scope',
        detail:
          'Scoped initial supply and pickup landmarks around the Gwarinpa-to-Wuse corridor so seat matching density could be validated before geographic expansion.',
      },
      {
        title: 'Supervisor-feedback UX redesign',
        detail:
          'Revised post-booking screens to surface clear pickup landmarks, distinct area drop-off points, route search, and direct driver-passenger messaging.',
      },
      {
        title: 'Database-locked seat allocation',
        detail:
          'A unique database index guarantees two passengers cannot hold the same seat under concurrent checkout bursts, verified by testing six simultaneous booking requests.',
      },
      {
        title: 'Append-only wallet ledger',
        detail:
          'Rider balances derive strictly from immutable ledger rows rather than mutable balance columns, crediting top-ups only upon verified payment webhooks.',
      },
    ],
    results:
      'Delivered 42 UI screens across rider, driver, and operator journeys alongside a FastAPI backend featuring 38 API paths and 28 passing automated tests.',
    retrospective:
      'Before wiring live driver and operator data feeds, I would validate demand directly with daily Gwarinpa-to-Wuse commuters around fixed shared-seat pricing.',
    storySections: {
      whyTitle: 'Why not just take a Bolt?',
      whyParagraphs: [
        'Point-to-point ride-hailing trips are expensive for daily commuting, while informal roadside "along" rides compromise comfort and safety. Commuters along busy Abuja corridors end up paying separately for nearly identical journeys.',
        'MYWAY lets you book a seat rather than a whole car. Starting specifically with the Gwarinpa-to-Wuse corridor lets the booking mechanics and rider trust be tested before scaling across routes.',
      ],
      feedbackTitle: 'Supervisor feedback reshaped the flow',
      feedbackBody:
        'Following design reviews, I overhauled the post-booking screens to highlight exact pickup details, added direct passenger-driver messaging and route search, and made drop-off points inside an area visually distinct so pickups feel concrete rather than generic.',
      invariantsTitle: 'Two server invariants that cannot drift',
      invariants: [
        {
          title: 'Nobody can double-book a seat',
          detail:
            'A unique database constraint rejects duplicate seat locks even under race conditions, verified against six concurrent booking requests where losers are never charged.',
        },
        {
          title: 'Wallet balances cannot be silently edited',
          detail:
            'Every wallet total is computed from an append-only transaction ledger, and top-ups settle only when a signed payment webhook confirms funds.',
        },
      ],
      workingItems: [
        '42 designed screens covering rider, driver, and operator flows',
        'FastAPI backend with 38 endpoints and 28 passing automated tests',
        'Rider flow connected end-to-end: signup, route search, seat selection, checkout, cancellation refund rules, ratings, and messaging',
      ],
      notYetItems: [
        'Driver and operator portals currently run on demo datasets',
        'Live SMS notifications',
        'Production card gateway settlement & government ID verification',
      ],
      firstTest:
        'Before connecting the driver and operator apps, test with regular Gwarinpa-to-Wuse commuters whether fixed-price shared seat booking fits their daily morning routine.',
    },
  },
  {
    slug: 'edutrace',
    number: '07',
    title: 'EduTrace',
    group: 'Product & UI',
    role: 'Product, UI/UX & Frontend Builder',
    status: 'Working Prototype',
    stack: ['React', 'TypeScript', 'Figma', 'Information Architecture'],
    metricBadge: 'Live web app · 27 Figma screens',
    oneLiner:
      'Learning diagnostic platform for Nigerian students that traces wrong quiz answers back to the prerequisite concept causing the gap.',
    repoPrivate: true,
    liveUrl: 'https://edutraceapp.vercel.app/',
    problem:
      'Students struggling in STEM subjects usually get told which question they missed, not which foundational rule two topics earlier caused the error.',
    decisions: [
      {
        title: 'Root-cause prerequisite tracing',
        detail:
          'Structured diagnostic assessments so missed items map backward through a concept dependency tree to pinpoint the real prerequisite gap.',
      },
      {
        title: 'Closed-loop recovery workflow',
        detail:
          'Designed the experience as a five-stage cycle (assess, trace, review, practise, and reassess) rather than one-off quiz scores.',
      },
      {
        title: 'Calm diagnostic status clarity',
        detail:
          'Organised dashboard hierarchy and recovery prompts in plain language so students see exact next exercises instead of discouraging red error counts.',
      },
    ],
    results:
      'Translated the 27-screen Figma system into a live interactive web app at edutraceapp.vercel.app spanning Student Dashboard, Structured Recovery Paths (with simulated offline lessons), Confidence-Paired Diagnostics, and Subject Mastery Analytics.',
    retrospective:
      'Next step is running moderated usability sessions with secondary and undergraduate WAEC/JAMB candidates to verify how students respond to root-cause diagnostic prompts and confidence meters.',
    screenshots: [
      {
        src: edutraceShot,
        title: 'Student Dashboard',
        caption: 'Active root-cause recovery banner, WAEC countdown pace, subject readiness rings, and daily checklist.',
      },
      {
        src: edutraceLearnShot,
        title: 'Structured Recovery Path',
        caption: 'Four-step prerequisite sequence linking basic multiples and common factors to factorisation, paired with offline lesson toggles.',
      },
      {
        src: edutraceDiagnoseShot,
        title: 'Confidence-Paired Diagnostic',
        caption: 'Low-anxiety diagnostic launch pairing algebra baseline items with a confidence slider to separate guesses from root gaps.',
      },
      {
        src: edutraceProgressShot,
        title: 'Progress & Mastery View',
        caption: 'Weekly concept mastery bar chart, gap-closure count, student report, class heatmap, and guardian digest views.',
      },
    ],
  },
];

export const CLIENT_SITES: ClientSite[] = [
  {
    id: 'waste360',
    name: 'Waste360 Nigeria',
    sector: 'Environmental Services',
    status: 'Deployed',
    url: 'https://waste360.ng',
    hostLabel: 'waste360.ng',
    role: 'Design · Build · Content',
    stack: ['Responsive Web', 'UI Design', 'Copy & Structure'],
    summary:
      'End-to-end corporate web presence for an environmental and waste-management provider in Nigeria, structuring service lines and commercial enquiry paths clearly.',
    highlights: [
      'Designed responsive page architecture and clear service hierarchy for municipal and commercial clients',
      'Built production pages focused on fast load performance and mobile accessibility',
      'Structured direct enquiry flows and clear service descriptions across divisions',
    ],
  },
  {
    id: 'masatreat',
    name: 'Masa Treat',
    sector: 'Food Ordering & Commerce',
    status: 'Deployed',
    url: 'https://masatreat.ng',
    hostLabel: 'masatreat.ng',
    role: 'Full-Stack Build · Security Review · WhatsApp Ordering',
    stack: ['Node.js', 'Express', 'React', 'WhatsApp Business'],
    summary:
      'Full-stack food ordering web application built on Node.js, Express, and React, hardened against common checkout exploits and integrated with WhatsApp Business ordering.',
    highlights: [
      'Conducted security audit identifying and closing authorisation gaps, checkout race conditions, and stock manipulation risks',
      'Integrated direct WhatsApp Business ordering alongside web cart flows for fast local fulfilment',
      'Implemented clean customer menu browsing and order handoff workflows across desktop and mobile',
    ],
  },
];

export const DEV_FAQS = [
  {
    id: 'dev-faq-stack',
    topic: 'Core Stack & Architecture',
    question: 'What is your day-to-day backend and frontend stack?',
    answer:
      'My primary backend stack is Python with FastAPI, SQLAlchemy, Alembic, PostgreSQL (or SQLite for lightweight local runs), and Redis. On the frontend I work comfortably with React, TypeScript, Next.js, Tailwind CSS, and server-rendered Jinja2 templates, plus Node.js and Express where client projects require them.',
  },
  {
    id: 'dev-faq-reliability',
    topic: 'Testing & Security Habits',
    question: 'How do you handle concurrency, data integrity, and security in web apps?',
    answer:
      'I enforce business invariants at the database and service layer rather than trusting frontend checks: row-level locks and unique constraints to prevent double-bookings or duplicate payouts, idempotency keys on retries, append-only ledgers for balances, PBKDF2 password hashing, and route-level role verification.',
  },
  {
    id: 'dev-faq-clients',
    topic: 'Client Sites & Freelance Builds',
    question: 'Do you build full websites and web apps for businesses as well as joining engineering teams?',
    answer:
      'Yes. Alongside seeking junior full-stack / Python backend roles, I take on select business web builds, security audits, and API integrations (such as Waste360 Nigeria and Masa Treat) covering design, development, and clear copy.',
  },
];
