# PF Saathi

**The claim didn't fail. The explanation did.**

A citizen-side rebuild of the EPFO claim journey, built around the three failures that
broke after the **CITES 2.01 platform migration of 26 June 2026**.

> Built for the **Build What Moves India** hackathon. This is an independent prototype.
> It is not an official EPFO service, it never connects to EPFO systems, and every member
> record in it is synthetic.

---

## The problem

In FY2022-23 EPFO rejected **24.93 lakh of 73.87 lakh** final-settlement claims — a 33.8%
rejection rate — frequently over a single character in a name. The portal shows members a
status string and nothing else: not what it means, not whose problem it is, not what to do next.

Two things then happened in the same week of June 2026, pointing in opposite directions:

| 26 June — the platform regressed | 29 June — the law gained teeth |
| --- | --- |
| CITES 2.01 rolled out. Claims froze in `Under Process` for 20–60 days, statuses moved backwards, old accounts vanished. | EPF, EPS and EDLI Schemes 2026 came into force: **3 days** to settle a compliant claim, a **20-day** outer limit, and **12% p.a. penal interest** payable to the member. |

EPFO's own officers wrote to the Labour Minister on 5 August 2026 that lakhs of auto claims
were pending beyond 20 days *"with no explanation to either the subscribers or field offices."*
Members acquired rights on 29 June that the system became less able to honour on 26 June.
That gap is what this project addresses.

---

## Three cases, three journeys

Each failure has its own signed-in persona, so the product can be walked end to end.

### A — Money Trail · `/claim/PF-77104`
**The only failure where the member believes they succeeded.** The portal says `Claim Settled`,
the passbook agrees, and nothing reaches the bank. EPFO does not retry a failed credit — a
bounced NEFT returns to its pool and stays there until the member chases it.

The screen splits the single word "Settled" into the three events that must actually happen
(approved → dispatched → credited), surfaces the **UTR** a bank branch needs to trace the payment,
ranks the four documented bounce causes with the matching one lit, and — because the portal
often refuses a grievance on a closed claim — generates the Regional Office email and RTI instead.

### B — Statutory Clock · `/claim/PF-48291/escalate`
**Past the legal deadline, with nobody obliged to explain.** Members escalate in the wrong order
and fire every channel at once, which gets tickets merged and closed as duplicates.

The screen counts against the real deadline from the 2026 Schemes, computes the **penal interest
owed**, and unlocks one escalation rung at a time — RO email (day 7), EPFiGMS (day 20), CPGRAMS
(day 30), DPG (day 45) — with an RTI running in parallel. Later rungs stay locked, with the reason
shown. Every rung produces a finished, pre-filled letter citing the correct authority — addressed
to a real office, via the finder below.

### C — Reason Decoder · `/claim/PF-52310/why`
**Rejected in a shorthand nobody translates.** The portal prints its internal remark verbatim and stops.

The screen decodes eight real remark strings into plain language across three languages, names
**who can actually clear it** (you, your employer, or EPFO), detects status running *backwards* and
names it as known post-migration behaviour, and — where EPFO has already ruled a rejection invalid —
quotes its own circular back. The demo case is a transfer refused for one day of service overlap,
which EPFO's head office instructed all Regional Offices to stop rejecting on **20 May 2025**.

---

### Where to send it · `/offices`
Every escalation letter has to reach a named office, and the letter used to end by telling the
member to go look the address up on epfo.gov.in. All **265 offices EPFO publishes** are now in the
app, searchable by city, state or office name, and the RO letter prints the postal address itself.
Where a city runs more than one Regional Office — Pune runs three — the letter says so rather than
quietly picking one.

EPFO publishes a postal address for every office and an email for none, so this carries none.
An address guessed from a naming pattern would be worse than no address at all.

---

## Demonstrator logins

All synthetic. Listed on the sign-in page and pre-fillable with one click.

| Email | Case | What you see |
| --- | --- | --- |
| `ramesh@demo.pfsaathi.in` | A | Portal says Settled, bank got nothing |
| `rekha@demo.pfsaathi.in` | B | 28 days in Under Process, past the 20-day limit |
| `imran@demo.pfsaathi.in` | C | Transfer rejected on a withdrawn rule |

Password for all three: `SaathiDemo2026`

Sign-up also works; a self-registered account gets an honest empty state rather than
another member's balance.

---

## Design principles

Six rules held to on every screen, each a response to something a real member reported:

1. **Lead with the contradiction** — show what the portal claims beside what actually happened.
2. **Never end on a diagnosis** — every problem screen ends in a finished letter, pre-filled.
3. **Name the owner** — you, your employer, or EPFO. Members stall because nobody says.
4. **Quote the system verbatim** — show the real status string, then translate. Never paraphrase evidence.
5. **One next step, not five** — sequence beats completeness; locked rungs stop self-harm.
6. **Say what is real** — synthetic data is labelled, documented facts are cited.

Accessibility is treated as product, not polish: skip-to-content, read-aloud for low-literacy
members, 44px touch targets, reduced-motion support, and English / हिन्दी / मराठी throughout.
Reading adjustments — text size, a higher-legibility typeface, visible link boundaries, looser
line spacing, inverted contrast — sit behind one header control and **survive the next page
load**, which is the part the official widget gets wrong.

---

## Running it

```bash
npm install
cp .env.example .env.local     # add your Supabase URL and publishable key
npm run dev
```

`.env.local` needs:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Supabase provides email/password auth and a `profiles` table (RLS on, one policy set per
member) whose `persona` column selects which demonstrator dataset a member sees. Route
gating lives in `src/proxy.ts` — Next.js 16 renamed the `middleware` convention to `proxy`.

```bash
npm test          # 147 tests
npm run build
```

---

## How it is built

Decisions that affect money, deadlines or eligibility live in deterministic, tested code —
never in a component.

| Module | Responsibility |
| --- | --- |
| `src/rules/payment.ts` | Payment legs, bounce causes, transit-vs-bounce verdict |
| `src/rules/sla.ts` | Statutory clock, escalation ladder, penal interest |
| `src/rules/reasons.ts` | Eight rejection codes, owner mapping, status-regression detection |
| `src/rules/blockers.ts` | Ten pre-submission blockers |
| `src/lib/letters.ts` | Six statutory letters, pre-filled from the live claim record |
| `src/app/_data/offices.ts` | All 265 EPFO offices, verbatim from epfo.gov.in |

Next.js 16 App Router · Supabase auth · Vitest.

---

## Weight

Government portals fail hardest exactly when most people need them. The homepage is
statically prerendered — 14 of 15 routes are — so under load it is a file read, not a render.

| Lighthouse, mobile, 29 Aug 2026 | PF Saathi | epfo.gov.in |
| --- | --- | --- |
| Page weight | **409 KB** | 17,361 KB |
| Requests | **30** | 415 |
| First Contentful Paint | **2.8 s** | 17.1 s |
| Largest Contentful Paint | **3.8 s** | 38.6 s |
| Time to Interactive | **3.8 s** | 51.3 s |
| Performance score | **81** | 44 |
| Accessibility score | **92** | 79 |

Read the paint times with the caveat that ours were measured against a local production
build and epfo.gov.in over the public internet. **Page weight and request count are the
figures that do not depend on where either site is hosted** — those are the ones to quote.

`ab -n 2000 -c 100` against the production build returns ~900 req/s with zero failures from
one Node process on a laptop; in production these routes are static files a CDN serves without
touching the origin at all.

---

## What is real, and what is simulated

The app carries this same disclosure at **`/honesty`**, so it can be checked mid-demo.

**Documented and cited** — the 20-day limit and 12% penal interest (Schemes 2026, in force
29 June 2026); the EPF Officers' Association letter of 5 August 2026; the service-overlap
circular of 20 May 2025; the 33.8% rejection rate; every portal status and rejection string
shown; that EPFO does not retry a failed credit; the name, postal address and location of all
265 EPFO offices, reproduced from epfo.gov.in's own office locator.

**Synthetic** — all three members and their UANs, every claim ID, amount, date, bank account
and UTR. There is no live EPFO connection and no real member data is held anywhere.

The member reports shown on the case pages are real, public r/EPFO posts, reproduced unedited
with their authors credited.

---

## Not built, deliberately

**EPS-95 higher pension.** Two independent evidence harvests returned zero first-person cases
of higher-pension processing delay. We do not build on evidence we do not have.

## Next

Death and nominee claims (the most acute failure in the corpus, and the least served) ·
Joint Declaration tracking · a warning for the agent-call data leak · a penal-interest ledger.

---

## Contributing

`AGENTS.md` carries the project-level development instructions. `.codex/` documents how to
continue this work with Codex under the same guardrails. `docs/PF-SAATHI-BUILD-SPEC.md` holds
the original product brief and evidence base.
