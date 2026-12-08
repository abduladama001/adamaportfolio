# Writing Samples

Abdulrahman Suleiman Adama · Writing, research and documentation

## Contents

01. [Diagnostic Prerequisite Tracing in Secondary STEM E-Learning](#sample-cs-research-proposal)
02. [Thematic Literature Synthesis: Lightweight Access Control at Institutional Gates](#sample-literature-review)
03. [Smart Gate: A Phased Implementation Brief for a Government Vehicle Gate](#sample-implementation-brief)
04. [FastAPI Idempotency & Payout Guard Guide](#sample-api-quickstart)
05. [Error Reference: What the Client Should Do After Every Failure](#sample-api-error-reference)
06. [Cross-Platform Environment Setup & Troubleshooting Matrix](#sample-windows-readme)
07. [Why Informal Savings Groups Need Auditable Ledgers, Not Mobile Wallets](#sample-business-tech)
08. [The Unwritten Social Contract of a Shared Ride](#sample-essay-shared-ride)
09. [Product Microcopy System: Calm Feedback in Assessment Flows](#sample-ux-diagnostic)
10. [Structural Edit: Putting the Decision First](#sample-structural-edit)

---

<a id="sample-cs-research-proposal"></a>

## 01. Diagnostic Prerequisite Tracing in Secondary STEM E-Learning

- **Type:** Academic Research
- **Reading time:** 3 min read
- **Audience:** Postgraduate admissions panels and academic supervisors
- **Goal:** Move from a background gap to a tight problem statement, testable questions and a measurable method

*Structured MSc proposal excerpt. Each section hands the reader to the next, so the methodology answers the questions and the questions answer the problem.*

**Background.** Digital assessment platforms used in many West African secondary schools work mainly as scoreboards. They tell a learner that an answer is wrong. They rarely say which earlier idea caused the mistake. In subjects that build on themselves, such as algebraic substitution or chemical stoichiometry, a misunderstanding left unresolved in one topic carries into every topic that depends on it.

**Problem statement.** A learner who misses a question on solving linear equations may have a gap in equations, or in fraction arithmetic two levels below. Current platforms treat both cases the same way and send the learner back to the same lesson. Teachers can find the real cause, but with large classes they cannot do it for every learner on every quiz. The open question is whether a lightweight automated tracer can approximate that teacher judgement closely enough to be useful in a Nigerian classroom.

**Research questions.** RQ1: How closely do the root causes identified by a prerequisite tracer match those identified by teachers coding the same errors? RQ2: Do learners who receive targeted micro-remediation based on the tracer improve more on a follow-up test than learners who repeat the original lesson?

**Proposed method.** Subject teachers and I will map the prerequisite concepts for one topic area into a directed acyclic graph (DAG), so that each concept points to the ideas it depends on. Missed quiz items are tagged to concepts, and the tracer walks backward through the graph to the deepest concept the learner also missed. Two teachers will independently code a sample of the same errors, and I will measure agreement between the tracer and the teachers, and between the teachers themselves. For RQ2, two intact classes will sit a pre-test, receive either tracer-based remediation or the standard review, and sit a post-test.

**Limitations.** Two intact classes cannot support broad claims. I treat this as a feasibility study and will report effect sizes with their uncertainty, not a single class gain as proof.

**Expected contribution.** A reusable method, not just a product: a documented prerequisite graph, an error-coding guide that teachers can apply, and evidence on whether automated tracing is accurate enough to justify use in low-bandwidth schools.

**Question · Method · Measure alignment**

```text
RQ1  Tracer diagnosis versus teacher diagnosis
     Method:   Independent error coding by two teachers
     Measure:  Agreement with the tracer, and agreement between teachers

RQ2  Effect of targeted micro-remediation
     Method:   Pre-test, intervention, post-test in two intact classes
     Measure:  Score change by group, reported with effect size
```

**References**

- Corbett, A. T., & Anderson, J. R. (1994). Knowledge tracing: Modeling the acquisition of procedural knowledge.
- UNESCO (2023). Technology in education: Sub-Saharan Africa diagnostic assessment insights.

---

<a id="sample-literature-review"></a>

## 02. Thematic Literature Synthesis: Lightweight Access Control at Institutional Gates

- **Type:** Academic
- **Reading time:** 2 min read
- **Audience:** IT infrastructure committees and research evaluators
- **Goal:** Compare paper logbooks, RFID barriers and smartphone-verified QR passes on one set of criteria

*Structural synthesis excerpt. Sources are grouped by theme instead of listed one by one, and the review ends by naming the gap the project addresses. Citations are omitted here for length.*

**Capital and upkeep.** Studies of campus and estate vehicle security divide into two camps. One favours automated barriers with RFID readers. The other relies on guards and paper logbooks. Where they work well, automated barriers are generally reported to shorten queues, but the same studies describe heavy up-front costs, civil works for sensors and barriers, and a continuing need to issue and replace tags. For institutions with changing tenants or limited maintenance budgets, these costs come back every year in a way that a logbook never does.

**Audit completeness.** Logbooks are cheap but weak as evidence. Entries are handwritten, rarely cross-checked and hard to search after an incident. RFID systems produce clean records, but only for vehicles that carry a tag. Unregistered and visiting vehicles fall back to manual handling, so the digital record has gaps in exactly the place where risk is highest.

**A middle path.** A smaller set of studies and pilots looks at signed QR passes verified on devices the institution already owns. The argument is that this keeps most of the record-keeping benefit of automated systems at a fraction of the hardware cost, with a manual override for exceptions. The evidence here is thinner, mostly pilots and case reports, so I treat it as promising and not settled.

**Gap.** The literature I reviewed says little about what happens when the people operating the gate do not use smartphones in their daily work, or when staff resist being tracked. Both came up in field feedback for the Smart Gate project and shape the research questions that follow.

**Synthesis matrix**

```text
Paper logbook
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
  Weak point:    Needs a reliable scanner and a manual fallback
```

---

<a id="sample-implementation-brief"></a>

## 03. Smart Gate: A Phased Implementation Brief for a Government Vehicle Gate

- **Type:** Business
- **Reading time:** 3 min read
- **Audience:** Government ICT leadership, security heads and procurement reviewers
- **Goal:** Turn stakeholder feedback into a phased plan an institution can approve

*Excerpt adapted from the Smart Gate proposal for NITDA. Stakeholder feedback is paraphrased and unattributed. The brief leads with the decision, then the evidence, then the plan.*

**Executive summary.** NITDA controls who enters its premises, but it has no reliable way to connect a vehicle that came in with a vehicle that left. Smart Gate closes that gap with registered QR passes, a scan at entry and exit, and an audit record that security and administrators can both trust. This brief sets out how to introduce it in three phases without disrupting the people who use the gate every day.

**What the field work changed.** The first design assumed guards would scan passes on their own phones. Conversations with security leadership and staff showed that this does not match how the gate works. Guards do not use phones on duty, and leadership asked for a dedicated scanner that staff can simply present a pass to. The plan below is built on that correction. Security activity now sits on a single station screen, and each officer clocks in at the start of a shift so that every scan is tied to a named person.

**Requirements that came from staff.** Staff asked for some assurance about the condition of their vehicle while parked, because damage disputes currently end in blame on security. Visitor passes were taken out of scope, since visiting vehicles are not recorded today. Some staff do not want their movements tracked, so the system limits who can see logs and states plainly what is recorded. Staff who cannot present a pass, for example someone on a call, can be admitted through manual entry, which is logged in the same way as a scan.

**Roadmap.** Phase 1, baseline and design: confirm the survey findings, walk each gate with the security team, and agree the scanner specification and the rules for who can read logs. Phase 2, controlled pilot: run Smart Gate at one entry point with a dedicated scanner and a manual fallback, and review the results with security and a staff group. Phase 3, rollout and review: extend to all gates, add the vehicle condition snapshot if the pilot shows it is needed, and compare the audit data against the baseline.

**How success is judged.** The pilot answers three questions. Does every vehicle that enters have a recorded exit? Does the gate move at least as fast as it does today? How often is the manual fallback used, and why? If the answers are not good enough, the pilot changes the plan before the rollout does.

**Risk register (excerpt)**

```text
Risk: Guards do not adopt the system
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
              connection returns
```

---

<a id="sample-api-quickstart"></a>

## 04. FastAPI Idempotency & Payout Guard Guide

- **Type:** Technical Documentation
- **Reading time:** 2 min read
- **Audience:** Backend contributors integrating payment-verification endpoints
- **Goal:** Prevent duplicate financial ledger writes during network retries

*Excerpt adapted from developer documentation for submitting contribution confirmations safely. It states the rule, shows the request, then covers the failure cases a developer will actually hit.*

**Overview.** Every state-changing endpoint under /api/v1/contributions requires an Idempotency-Key header. The key lets a client retry a request after a timeout or a dropped connection without creating a second ledger entry.

**Key format.** Generate the key on the client and make it deterministic for the action you are performing, for example cycle3-member14-attempt1. Use at most 64 characters. Reuse the same key when you retry the same request. Use a new key only when you intend a new contribution.

**What the server does.** When a request arrives with a key the server has already seen for the same authenticated user and group, it returns the original HTTP status and response body and writes nothing new. If the same key arrives with a different request body, the server rejects it with 422 and the code idempotency_key_reuse, because that almost always means a client bug.

**If a request is still processing.** A retry that arrives while the first request is in flight returns 409 with the code request_in_progress. Wait briefly and retry with the same key.

**Reversals.** Balances are never changed with SQL UPDATE arithmetic on a user column. A reversal adds a new counter-entry linked to the original transaction UUID, so an auditor can rebuild any balance by reading the entries in order.

**Common mistake.** Generating a new random key on every retry defeats the guard. If your client builds keys from a random UUID, store it with the pending action and send the stored value on every retry.

**POST /api/v1/contributions · Request and expected behaviour**

```bash
curl -X POST https://api.example.org/v1/contributions \
  -H "Authorization: Bearer <token>" \
  -H "Idempotency-Key: cycle3-member14-attempt1" \
  -H "Content-Type: application/json" \
  -d '{"group_id": "grp_891a", "amount_kobo": 2500000}'

# First call:                    201 Created, one ledger entry written
# Retry with the same key:       201 Created, same body, nothing new written
# Same key, different amount:    422 idempotency_key_reuse
```

---

<a id="sample-api-error-reference"></a>

## 05. Error Reference: What the Client Should Do After Every Failure

- **Type:** Technical Documentation
- **Reading time:** 2 min read
- **Audience:** Developers building a client against the contributions API
- **Goal:** Tell the developer exactly what to do next after each error

*Error reference adapted from the same documentation set. Every row says what happened and what the client should do about it, not only what the status code means.*

All errors share one shape: an HTTP status, a stable code, a message for developers, and a request_id to quote when you contact support. Match on the code, never on the message text. Messages can be reworded. Codes will not be.

Retry only when the table says to. Errors in the 4xx range mean the request itself has to change, except 409 and 429, which are about timing. Retrying a 4xx unchanged will fail again.

Do not show the raw message to a member. Messages are written for developers. Map each code to your own wording in the interface.

**Error payload and codes**

```text
{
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
                               support with the request_id.
```

---

<a id="sample-windows-readme"></a>

## 06. Cross-Platform Environment Setup & Troubleshooting Matrix

- **Type:** Technical Documentation
- **Reading time:** 2 min read
- **Audience:** Junior developers onboarding on Windows PowerShell and macOS
- **Goal:** Eliminate silent virtual-environment activation and port failures

*Excerpt written for ScriptSense contributors running mixed Windows and Unix machines. Every command was run on both platforms before it went into the guide.*

**Before you start.** You need Python 3, Git and a terminal: PowerShell on Windows, Terminal on macOS. PostgreSQL is optional. If it is not running, the app falls back to SQLite so you can keep working.

**Create and activate the environment.** On macOS, run source .venv/bin/activate. On Windows PowerShell, run .venv\Scripts\Activate.ps1. If PowerShell refuses with an ExecutionPolicy error, do not loosen the policy for the whole machine. Allow scripts for the current terminal session only, or skip activation and call .venv\Scripts\python.exe directly.

**Set up your environment file first.** Copy .env.example to .env before you run any migration. With the file in place, the app falls back to SQLite cleanly when PostgreSQL is offline.

Start the server with python -m uvicorn app.main:app --reload. Using python -m runs the server from the environment you just activated, which avoids the common case where an older global install answers instead.

**When something fails.** The matrix below lists the failures new contributors hit most often, in the order they usually appear.

**Troubleshooting matrix**

```text
Symptom:  "running scripts is disabled on this system"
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
Fix:      Activate the environment, then run pip install -r requirements.txt
```

---

<a id="sample-business-tech"></a>

## 07. Why Informal Savings Groups Need Auditable Ledgers, Not Mobile Wallets

- **Type:** Business
- **Reading time:** 2 min read
- **Audience:** Fintech product managers and informal-economy founders
- **Goal:** Explain the regulatory and trust advantages of non-custodial recordkeeping

*Product strategy explainer drawn from building CoTally. It opens with the common assumption, tests it against how Ajo groups actually work, and ends with the trade-off.*

Ask a fintech founder how to digitise an Ajo group and the first answer is usually a wallet: collect everyone’s contribution into one account, then pay out each cycle. It sounds clean. It also changes what the product is.

The moment an app holds the pool, it is holding other people’s money. In Nigeria that typically brings licensing and compliance obligations that a small team cannot carry, and it makes the app the thing members must trust with their savings. Members also have to move their money off the transfer channels they already use. Many will not.

Look at what an Ajo group actually needs. Contributions already move by bank transfer between people who know each other. What breaks is the record. Who paid this cycle? Who is next? Was the payout sent? When the answers live in a notebook or a WhatsApp thread, disputes start from memory, not from malice, and the coordinator carries all of the blame.

An append-only ledger answers those questions without touching the money. Each contribution is a timestamped entry linked to its evidence. Corrections are new entries, never edits, so the history stays intact. Coordinators get receipts, members get a view of the whole cycle, and nobody has to trust a number that could be quietly changed.

The trade-off is being honest about what the product does not do. A ledger does not move money and cannot stop a member from defaulting. It makes defaults visible early and makes payouts provable. For groups that run on reputation, that is often the missing piece. The lesson from building CoTally was to ask what actually fails before deciding what to build.

---

<a id="sample-essay-shared-ride"></a>

## 08. The Unwritten Social Contract of a Shared Ride

- **Type:** Editorial
- **Reading time:** 2 min read
- **Audience:** Editors and readers of culture and civic-technology writing
- **Goal:** Turn a daily observation into an argument about trust and design

*Essay excerpt in the voice of my independent writing. It starts with a scene, makes one argument, and ends with a consequence for people who build products.*

Nobody hands you the rules of a shared ride. You learn them by watching. Money moves forward, from hand to hand, until it reaches the driver, and change travels back the same way. Nobody counts it twice. A stranger holds your fare for a few seconds and you do not think about it.

Then there is the language of stopping. “Next junction” means the next one. A tap on the roof means now. Someone near the door steps out so the person in the corner can leave, then gets back in without comment. The driver watches the road and the mirror at the same time, keeping a map of who is going where and who has paid.

None of this is written anywhere, and all of it works. It works because everyone shares one interest: getting to work with the least friction. People negotiate space, pace and trust in seconds, in a vehicle that was never built for any of it.

This is what I keep returning to when I think about ride-sharing apps. The usual pitch assumes the system is missing, that without a platform there is only chaos. A morning on any busy Abuja corridor shows the opposite. A system exists. It is informal, it has its own etiquette, and it already solves the problems apps promise to solve: who pays, who gets off, and how long anyone waits.

Good civic technology starts by reading that system before replacing it. What does the passenger who passes the fare forward get from the arrangement? What does the driver lose if the fare goes through a phone? What happens to the person who has no smartphone? A product that cannot answer those questions will feel foreign even when it works.

The shared ride is not an inefficiency to remove. It is a social contract that happens to include a vehicle. Design around it and people will use what you build. Ignore it and they will keep doing what they were already doing.

---

<a id="sample-ux-diagnostic"></a>

## 09. Product Microcopy System: Calm Feedback in Assessment Flows

- **Type:** UX Writing
- **Reading time:** 2 min read
- **Audience:** Product designers and frontend developers building learning tools
- **Goal:** Turn punitive error messages into clear next actions

*UX microcopy patterns authored during the EduTrace interface design sprint, with the rules I applied and a screen-by-screen set of before and after examples.*

**Principle.** Every message in a learning product has three jobs: say what happened, say why it matters, and offer one small next step. Most error text does only the first, and in a tone that sounds like a verdict.

**Before:** “Incorrect! You failed 3 out of 5 questions on Linear Equations.” This framing triggers score anxiety and leaves the learner guessing where to study next.

**After:** “You handled isolating x well, though fraction denominators tripped up two steps. Let’s do a quick 3-minute refresh on common denominators first.” The copy names what worked, points to the root rule, and offers one low-friction step.

**Rules applied across the flow.** Describe the work, not the learner. Name the specific concept. Offer one next step, not a menu. Save exclamation marks for real achievements. Write for a learner on a small screen with a patchy connection, so the first sentence has to carry the meaning.

**Screen-by-screen copy**

```text
Empty state (no quizzes yet)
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
           when you’re back online.
```

---

<a id="sample-structural-edit"></a>

## 10. Structural Edit: Putting the Decision First

- **Type:** UX Writing
- **Reading time:** 2 min read
- **Audience:** Founders and product teams who send updates, proposals and requests
- **Goal:** Move the decision to the top and cut what the reader does not need

*Before and after of a project update, with the notes I would send back to the writer. The names and details are invented for the exercise.*

**Before:** “So last quarter we did a lot of work on the onboarding flow and there were some issues with signup that came up after the redesign, which we think were mostly because of the new verification step, although it could also be the email provider, and anyway the team has been looking at it and we think we might need to either roll back the verification step or maybe delay the launch of the referral feature, which depends on signups, and we would like to know what you think before the end of the month.”

**After:** “Decision needed by the end of the month: roll back the new verification step, or delay the referral launch. Why: signups dropped after the onboarding redesign. The verification step is the most likely cause and the email provider is the second. Options: (1) Roll back verification and keep the referral date, at the cost of weaker account checks. (2) Keep verification and delay referrals until signups recover, because referrals depend on signups. Next step: tell us which option you prefer. Either way, we will confirm the cause with a one-week test.”

**What I changed.** I moved the decision and the deadline to the first line, because that is why the reader opened the message. I separated the cause from the options and labelled the cause as a likelihood, not a fact. I spelled out the dependency between referrals and signups, which the original buried in a clause. I cut the history of what the team did last quarter. It can sit in an appendix if anyone asks.

---
