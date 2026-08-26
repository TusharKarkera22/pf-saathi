# PF Saathi

**PF Saathi makes PF money understandable before a worker gets stuck.**

An independent, mobile-first hackathon prototype that helps an Indian worker understand how much PF money may be available, find a claim blocker before submitting, and know what to do if a claim is delayed.

> Built for the **Build What Moves India** hackathon. This is not an official EPFO service and never connects to EPFO systems.

## The demo in one minute

Meet Rekha Pawar, a machine operator from Nashik. She needs money for her husband’s hospital procedure.

1. PF Saathi shows that **₹2,32,500** is available in this synthetic scenario, while **₹77,500** remains protected and keeps earning.
2. It finds the bank-name mismatch that could pause her claim before she submits it.
3. It guides her through a plain-language claim choice and amount.
4. It tracks the demo claim and exposes an escalation path after the 20-day window.
5. It creates an editable grievance draft and makes the safety boundary explicit: help is free and no credentials are requested.

## Why it matters

PF status pages often tell workers that a claim is in progress without explaining the amount, the blocker, the likely next step, or what to do when time matters. PF Saathi is designed around five moments of clarity:

- **Know the amount** before starting.
- **Fix the preventable issue** before submitting.
- **See an expected date** before committing.
- **Understand the tracking state** without jargon.
- **Escalate with confidence** when a delay is no longer normal.

## What works in this prototype

- Deterministic PF balance, ring-fence, blocker, lane, and TDS rules.
- A complete mobile claim journey from readiness check through an escalation draft.
- A consistent responsive interface with clear touch targets and reduced-motion support.
- A dedicated honesty page that separates real rules from simulated EPFO records and claim events.
- Synthetic data only. No OTP, password, Aadhaar, PAN, bank account, or live EPFO access is requested.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Next.js.

### Verify

```bash
npm test
npm run build
```

The rules suite currently contains 32 tests.

## Tech

- Next.js App Router, React, and TypeScript
- Pure TypeScript rules engine in `src/rules/`
- Vitest for deterministic money and eligibility tests
- Lucide icons and native CSS for a small mobile-first interface

## Project map

```text
src/app/                 App routes and shared interface components
src/rules/               Deterministic claim, blocker, money, lane, and TDS rules
src/rules/__tests__/     Rules-engine tests
docs/                    Product and build documentation
.codex/                  Portable Codex collaboration notes
AGENTS.md                Repository instructions for coding agents
```

## Documentation

- [Complete build specification](docs/PF-SAATHI-BUILD-SPEC.md)
- [Codex collaboration guide](.codex/README.md)
- [Agent instructions](AGENTS.md)

## Built with Codex

PF Saathi was developed collaboratively with OpenAI Codex. The checked-in `.codex/README.md` and `AGENTS.md` give another contributor the project context, commands, product guardrails, and a safe starting point for continuing the work.

Using an AI coding assistant does not change the product’s safety boundary: rule calculations remain deterministic and tested, and all visible member and claim data is synthetic.

## Important safety boundary

PF Saathi is an independent demonstrator. It does **not** file claims, access EPFO accounts, or represent any government authority. Any real deployment would need consent-led integrations, privacy review, accessibility testing, and official data contracts.
