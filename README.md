# Abdul Adama — Dual Writing & Engineering Portfolio

Unified dual-track portfolio for **Abdulrahman Suleiman Adama** showcasing:

1. **Writing, Research & Documentation (`#/writer`)**: API & developer documentation, Master's research proposals, UX microcopy, technical content, and **Nervy Noise** essays.
2. **Backend & Full-Stack Engineering (`#/dev`)**: Python, FastAPI, PostgreSQL, React, TypeScript, and Node.js systems, architecture case studies (`CoTally`, `Stockwell IMS`, `Vibely Tickets`, `Amaliya Hospital HMS`, `MYWAY`), and live production client builds (`waste360.ng`, `masatreat.ng`).

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide React
- **Backend / API:** Node.js, Express (`server.ts`) with validated `POST /api/contact`, rate limiting, and optional Resend email delivery
- **Document Exports:** Client-side printable Resume/CV (Writing & Developer versions), `.md` export, and `.pdf` generation via `jsPDF`

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment template and configure optional keys:
   ```bash
   cp .env.example .env
   ```
3. Run the development server (Express + Vite middleware on port 3000):
   ```bash
   npm run dev
   ```
4. Type-check and build for production:
   ```bash
   npm run lint
   npm run build
   npm start
   ```

## Environment Variables

See `.env.example`:
- `PORT` — Optional server port override (defaults to `3000`)
- `RESEND_API_KEY` — Optional Resend key for live email forwarding on `/api/contact`
- `CONTACT_RECIPIENT_EMAIL` — Destination email override
- `RESEND_FROM_EMAIL` — Verified Resend sender identity for production delivery
