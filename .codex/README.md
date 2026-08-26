# Working on PF Saathi with Codex

This directory is deliberately checked in so a collaborator can continue the project with Codex using the same product context and guardrails.

## Start here

```bash
npm install
npm test
npm run dev
```

Read these files before changing product behavior:

1. `README.md` for the demo story and current project shape.
2. `docs/PF-SAATHI-BUILD-SPEC.md` for the original product brief and evidence base.
3. `AGENTS.md` for project-level development instructions.

## Non-negotiable guardrails

- Keep money, eligibility, dates, and claim-state decisions in deterministic, tested code under `src/rules/`.
- Treat all member, balance, bank, and claim data as synthetic demo data.
- Do not add real EPFO login, scraping, private APIs, OTP capture, Aadhaar, PAN, or bank-account collection.
- Keep the persistent demo disclosure and the `/honesty` route accurate.
- Use plain language. Never make a worker feel that a clerical mismatch is their fault.
- Preserve the mobile-first 44px touch-target baseline and reduced-motion support.

## Useful requests for Codex

- “Run the rules tests and explain any failing case.”
- “Improve this screen without changing the synthetic-data or EPFO safety boundary.”
- “Add a feature test-first, then build and verify it.”
- “Review this screen for Marathi-first, low-bandwidth mobile use.”

## Collaboration note

OpenAI Codex was used as a pair-programming assistant in this repository. Keep meaningful changes small, verify them with `npm test` and `npm run build`, and commit logical checkpoints so another contributor can understand the history.
