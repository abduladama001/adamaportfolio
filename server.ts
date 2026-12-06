import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

interface ContactPayload {
  name: string;
  email: string;
  organisation: string;
  enquiryType: string;
  portfolioMode: 'writing' | 'developer';
  deadline: string;
  description: string;
}

interface StoredInquiry extends ContactPayload {
  id: string;
  receivedAt: string;
  deliveryMode: 'email' | 'saved';
}

const ALLOWED_ENQUIRY_TYPES = new Set([
  'Hiring for a role',
  'Full-stack or backend build',
  'Technical documentation',
  'Technology content',
  'Academic research support',
  'Proposal or business writing',
  'Editorial contribution',
  'Editing and proofreading',
  'Other',
]);

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 10;
const rateBuckets = new Map<string, {count: number; resetAt: number}>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 2000) {
    for (const [key, bucket] of rateBuckets) {
      if (now > bucket.resetAt) rateBuckets.delete(key);
    }
  }
  const existing = rateBuckets.get(clientKey);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(clientKey, {count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS});
    return false;
  }
  if (existing.count >= RATE_LIMIT_MAX) {
    return true;
  }
  existing.count += 1;
  return false;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function persistInquiry(entry: StoredInquiry): Promise<void> {
  if (path.dirname(INQUIRIES_FILE) !== DATA_DIR || !INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  await fs.mkdir(DATA_DIR, {recursive: true});
  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.push(entry);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing.slice(-200), null, 2), 'utf-8');
}

async function dispatchEmailIfConfigured(entry: StoredInquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = (process.env.CONTACT_RECIPIENT_EMAIL || 'nervynoise2026@gmail.com').trim();
  const sender = (process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>').trim();
  if (!apiKey || !isValidEmail(recipient)) {
    return false;
  }

  const modeLabel = entry.portfolioMode === 'developer' ? 'Developer' : 'Writing';
  const plainBody = [
    `Reference: ${entry.id}`,
    `Portfolio Track: ${modeLabel}`,
    `Received: ${entry.receivedAt}`,
    `Name: ${entry.name}`,
    `Reply-To Email: ${entry.email}`,
    entry.organisation ? `Organisation: ${entry.organisation}` : '',
    `Type of enquiry: ${entry.enquiryType}`,
    entry.deadline ? `Expected deadline: ${entry.deadline}` : '',
    '',
    'Project description:',
    entry.description,
  ]
    .filter(Boolean)
    .join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: sender,
      to: [recipient],
      reply_to: entry.email,
      subject: `[${modeLabel}] Portfolio enquiry: ${entry.enquiryType} (${entry.name})`,
      text: plainBody,
    }),
  });

  if (!response.ok) {
    console.error(`Resend email delivery failed with status ${response.status}`);
  }
  return response.ok;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));
  app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err && typeof err === 'object' && 'type' in err && (err as {type?: string}).type === 'entity.parse.failed') {
      res.status(400).json({error: 'Invalid request payload.'});
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req, res) => {
    res.json({ok: true});
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many enquiries sent from this browser. Please wait a few minutes or email directly.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 254);
    const organisation = sanitizeText(body.organisation, 140);
    const rawType = sanitizeText(body.enquiryType, 80);
    const enquiryType = ALLOWED_ENQUIRY_TYPES.has(rawType) ? rawType : 'Other';
    const portfolioMode = body.portfolioMode === 'developer' ? 'developer' : 'writing';
    const deadline = sanitizeText(body.deadline, 120);
    const description = sanitizeText(body.description, 4000);

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) {
      fieldErrors.name = 'Please enter your name.';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (description.length < 15) {
      fieldErrors.description = 'Please include a short description of at least 15 characters.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({error: 'Please check the highlighted fields.', fieldErrors});
      return;
    }

    const entry: StoredInquiry = {
      id: `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      receivedAt: new Date().toISOString(),
      name,
      email,
      organisation,
      enquiryType,
      portfolioMode,
      deadline,
      description,
      deliveryMode: 'saved',
    };

    try {
      const emailed = await dispatchEmailIfConfigured(entry);
      if (emailed) {
        entry.deliveryMode = 'email';
      }
      await persistInquiry(entry);

      res.status(201).json({
        ok: true,
        referenceId: entry.id,
        deliveryMode: entry.deliveryMode,
      });
    } catch {
      res.status(500).json({
        error: 'Unable to record your enquiry right now. Please use the direct email option below.',
      });
    }
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
