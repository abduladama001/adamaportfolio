import {FormEvent, useEffect, useState} from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Globe,
  Loader2,
  Mail,
} from 'lucide-react';
import {CONTACT_ENQUIRY_TYPES, PortfolioMode, SITE_INFO} from '../data/portfolioData';
import {Reveal} from './Reveal';

interface ContactViewProps {
  preselectedEnquiry?: string | null;
  mode?: PortfolioMode;
}

interface FormErrors {
  name?: string;
  email?: string;
  description?: string;
  submit?: string;
}

interface SubmissionReceipt {
  referenceId: string;
  deliveryMode: 'email' | 'saved';
}

const ALL_ENQUIRY_OPTIONS = [
  ...CONTACT_ENQUIRY_TYPES.slice(0, 1),
  'Full-stack or backend build',
  ...CONTACT_ENQUIRY_TYPES.slice(1),
];

export default function ContactView({
  preselectedEnquiry,
  mode = 'writing',
}: ContactViewProps) {
  const isDeveloper = mode === 'developer';
  const primaryEmail = isDeveloper ? SITE_INFO.devEmail : SITE_INFO.email;
  const secondaryEmail = isDeveloper ? SITE_INFO.email : SITE_INFO.devEmail;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [enquiryType, setEnquiryType] = useState(
    preselectedEnquiry ||
      (isDeveloper ? 'Full-stack or backend build' : ALL_ENQUIRY_OPTIONS[0])
  );
  const [deadline, setDeadline] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (preselectedEnquiry && ALL_ENQUIRY_OPTIONS.includes(preselectedEnquiry)) {
      setEnquiryType(preselectedEnquiry);
    } else if (!preselectedEnquiry) {
      setEnquiryType(isDeveloper ? 'Full-stack or backend build' : ALL_ENQUIRY_OPTIONS[0]);
    }
  }, [preselectedEnquiry, isDeveloper]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(primaryEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard restricted
    }
  };

  const buildSummaryText = () =>
    [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      organisation.trim() ? `Organisation: ${organisation.trim()}` : '',
      `Type of enquiry: ${enquiryType}`,
      deadline.trim() ? `Expected deadline: ${deadline.trim()}` : '',
      '',
      'Project description:',
      description.trim(),
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!description.trim() || description.trim().length < 15) {
      nextErrors.description = 'Please include a short description of at least 15 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organisation: organisation.trim(),
          enquiryType,
          portfolioMode: isDeveloper ? 'developer' : 'writing',
          deadline: deadline.trim(),
          description: description.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setErrors({
            ...data.fieldErrors,
            submit: data.error || 'Please check the highlighted fields.',
          });
        } else {
          setErrors({
            submit:
              data?.error ||
              `Unable to submit right now. You can still email ${primaryEmail} directly.`,
          });
        }
        return;
      }

      setReceipt({
        referenceId: typeof data.referenceId === 'string' ? data.referenceId : 'RECEIVED',
        deliveryMode: data.deliveryMode === 'email' ? 'email' : 'saved',
      });
    } catch {
      setErrors({
        submit:
          'Network error reaching the server. Please copy the summary or send directly via email.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySubmission = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${primaryEmail}\n${buildSummaryText()}`);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      // Clipboard restricted
    }
  };

  const mailtoUrl = `mailto:${primaryEmail}?subject=${encodeURIComponent(
    `Portfolio enquiry: ${enquiryType} (${name.trim() || 'New message'})`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const socialLinks = [
    {label: 'GitHub (abduladama001)', url: SITE_INFO.githubUrl},
    {label: 'Substack (@abdulrahmansuleiman)', url: SITE_INFO.substackUrl},
    ...(SITE_INFO.linkedinUrl ? [{label: 'LinkedIn', url: SITE_INFO.linkedinUrl}] : []),
  ];

  return (
    <div className="bg-paper dark:bg-dark-bg text-ink dark:text-dark-text">
      <section className="mx-auto w-full max-w-[1240px] px-5 pt-14 pb-12 sm:px-8 sm:pt-20 border-b border-rule dark:border-dark-border">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-teal dark:text-teal-dark">
            01 / Contact
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl sm:text-6xl font-bold leading-[0.98] tracking-[-0.045em]">
            {isDeveloper ? 'Let’s build something reliable.' : 'Let’s build something clear.'}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-copy dark:text-dark-text/80">
            {isDeveloper
              ? 'Hiring for a junior full-stack or Python backend role, planning a client web build, or requesting repo walkthroughs? Send a note below.'
              : 'Have a writing opportunity, technical project, research assignment or publication in mind? Send your brief directly below.'}
          </p>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4 space-y-6">
            <Reveal>
              <div className="border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-6 space-y-6">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Direct email</span>
                  </div>
                  <a
                    href={`mailto:${primaryEmail}`}
                    className="mt-2.5 block font-mono text-sm sm:text-base font-semibold hover:text-teal dark:hover:text-teal-dark transition-colors break-all"
                  >
                    {primaryEmail}
                  </a>
                  {secondaryEmail && secondaryEmail !== primaryEmail && (
                    <p className="mt-1 font-mono text-xs text-slate-copy dark:text-dark-text/65 break-all">
                      Alternate: {secondaryEmail}
                    </p>
                  )}
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[38px] items-center gap-1.5 border border-rule dark:border-dark-border bg-paper-deep/60 dark:bg-dark-bg px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider hover:border-teal dark:hover:border-teal-dark transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-teal dark:text-teal-dark" aria-hidden="true" />
                          <span>Email copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-t border-rule dark:border-dark-border pt-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    <span>Code & Publications</span>
                  </div>
                  <ul className="mt-3 space-y-2.5 font-mono text-xs font-medium">
                    {socialLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-teal dark:hover:text-teal-dark transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs leading-relaxed text-slate-copy/80 dark:text-dark-text/65">
                    Private repository walkthroughs and bespoke academic sample packs are shared on
                    request.
                  </p>
                </div>

                <div className="border-t border-rule dark:border-dark-border pt-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Availability</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-copy dark:text-dark-text/75">
                    {SITE_INFO.availability}. Typically replies within 24 hours.
                  </p>
                </div>
              </div>
            </Reveal>
          </aside>

          <div className="lg:col-span-8">
            <Reveal delay={0.06}>
              {receipt ? (
                <div className="border border-[#7a5810]/50 dark:border-[#d6a840]/60 border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-8 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal dark:text-teal-dark">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {receipt.deliveryMode === 'email'
                          ? 'Enquiry sent directly'
                          : 'Enquiry logged cleanly'}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-copy dark:text-dark-text/70">
                      Ref: {receipt.referenceId}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                    Thank you, {name}. Your brief has been received.
                  </h2>

                  <p className="text-base leading-relaxed text-slate-copy dark:text-dark-text/80">
                    {receipt.deliveryMode === 'email'
                      ? `Your note was dispatched directly. You can also save a copy or open your mail app below.`
                      : `Your brief has been securely recorded under reference ${receipt.referenceId}. For immediate inbox notification, you can also send a direct email below.`}
                  </p>

                  <pre className="overflow-x-auto border border-rule dark:border-dark-border bg-paper-deep/50 dark:bg-dark-bg p-4 font-mono text-xs leading-relaxed">
                    {buildSummaryText()}
                  </pre>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={mailtoUrl}
                      className="inline-flex min-h-[46px] items-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] transition-colors"
                    >
                      <span>Open in email app</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySubmission}
                      className="inline-flex min-h-[46px] items-center gap-2 border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider hover:border-teal dark:hover:border-teal-dark transition-colors"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-4 w-4 text-teal dark:text-teal-dark" aria-hidden="true" />
                          <span>Brief copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy summary</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-copy dark:text-dark-text/75 hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-rule dark:border-dark-border border-t-2 border-t-[#7a5810] dark:border-t-[#d6a840] bg-white dark:bg-dark-surface p-6 sm:p-9 space-y-6"
                >
                  {errors.submit && (
                    <div
                      role="alert"
                      className="border border-[#e8705f]/50 bg-[#e8705f]/10 px-4 py-3 text-sm font-medium text-[#b93826] dark:text-[#e8705f]"
                    >
                      {errors.submit}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs font-semibold uppercase tracking-wider"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className="mt-2 h-11 w-full border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-3.5 text-sm"
                      />
                      {errors.name && (
                        <p className="mt-1.5 font-mono text-xs font-medium text-[#b93826] dark:text-[#e8705f]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs font-semibold uppercase tracking-wider"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 h-11 w-full border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-3.5 text-sm"
                      />
                      {errors.email && (
                        <p className="mt-1.5 font-mono text-xs font-medium text-[#b93826] dark:text-[#e8705f]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block font-mono text-xs font-semibold uppercase tracking-wider"
                      >
                        Organisation (optional)
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        className="mt-2 h-11 w-full border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-3.5 text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block font-mono text-xs font-semibold uppercase tracking-wider"
                      >
                        Type of enquiry
                      </label>
                      <select
                        id="contact-type"
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value)}
                        className="mt-2 h-11 w-full border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-3.5 text-sm"
                      >
                        {ALL_ENQUIRY_OPTIONS.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-deadline"
                      className="block font-mono text-xs font-semibold uppercase tracking-wider"
                    >
                      Expected deadline (optional)
                    </label>
                    <input
                      id="contact-deadline"
                      type="text"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      placeholder="e.g. 3 weeks, end of month, or ongoing role"
                      className="mt-2 h-11 w-full border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg px-3.5 text-sm placeholder:text-slate-copy/60 dark:placeholder:text-dark-text/45"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block font-mono text-xs font-semibold uppercase tracking-wider"
                    >
                      Project description *
                    </label>
                    <textarea
                      id="contact-description"
                      rows={5}
                      required
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        if (errors.description) {
                          setErrors((prev) => ({...prev, description: undefined}));
                        }
                      }}
                      aria-invalid={Boolean(errors.description)}
                      placeholder="Tell me about the role, codebase or web build, documentation scope, or proposal..."
                      className="mt-2 w-full border border-rule dark:border-dark-border bg-paper dark:bg-dark-bg p-3.5 text-sm placeholder:text-slate-copy/60 dark:placeholder:text-dark-text/45"
                    />
                    {errors.description && (
                      <p className="mt-1.5 font-mono text-xs font-medium text-[#b93826] dark:text-[#e8705f]">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#7a5810] hover:bg-[#5e430b] dark:bg-[#d6a840] dark:hover:bg-[#e2ba5c] px-8 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#f6f5f1] dark:text-[#111315] disabled:opacity-65 disabled:pointer-events-none transition-colors"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send enquiry</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>

                    <span className="font-mono text-xs text-slate-copy/75 dark:text-dark-text/55">
                      Briefs saved directly · Replies within 24 hours
                    </span>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
