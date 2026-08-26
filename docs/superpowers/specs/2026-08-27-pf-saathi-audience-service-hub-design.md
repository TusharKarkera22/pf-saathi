# PF Saathi Audience-First Service Hub Design

**Date:** 27 August 2026  
**Status:** Approved design, pending written-spec review  
**Product:** PF Saathi — independent Build What Moves India hackathon prototype

## 1. Summary

PF Saathi will evolve from a single employee Money Map into an audience-first public service hub for employees, pensioners, and employers. The product remains an independent prototype, not an EPFO replacement or official government service.

The homepage will help a visitor identify their audience and reach a primary task within two interactions. The employee claim journey remains the fully functional hackathon story. A second detailed pensioner experience will address pension payments, Digital Life Certificate status, and assisted-service discovery. Employer services will be presented as a clear, polished overview without pretending that real ECR, payment, or compliance actions are available.

The design principle is simple: do not recreate a crowded government portal. Organize services around people, intentions, status clarity, and the next useful action.

### 1.1 Document precedence

This document is a dated, user-approved addendum to `docs/PF-SAATHI-BUILD-SPEC.md`. For this repository it supersedes only the following parts of that older specification:

- **§3.2 Scope:** pensioner pages and an informational employer area are now in scope as defined here. Final settlement, pension calculation, real pension administration, real employer compliance, and live EPFO actions remain out of scope.
- **§4.1 and §4.2 Stack and layout:** the repository has already migrated to Next.js App Router, React, and TypeScript. The existing implementation is authoritative; this work does not migrate back to Vite or Express.
- **§10.1 Home route:** `/` becomes the audience-first gateway and the existing Money Map moves to `/employee`.
- **§17 Build order:** the delivery sequence in §17 of this addendum governs this redesign increment.

All other non-negotiables, verified employee facts, safety rules, deterministic decision boundaries, honesty requirements, language requirements, performance budgets, and demo constraints in `PF-SAATHI-BUILD-SPEC.md` remain binding. If an apparent conflict is not explicitly listed above, the older build specification wins.

## 2. Context and evidence

The current EPFO public homepage has improved visually, but it still distributes citizen journeys across separate member, passbook, pension, grievance, employer, UMANG, and informational surfaces. Common user reports describe login uncertainty, portal outages, unclear rejection reasons, inconsistent status updates, and difficulty knowing which portal owns the next step.

The opportunity is broader than visual polish:

- GIGW 3.0 calls for government services to be usable, user-centric, and universally accessible.
- EPFO's own 3.0 procurement material calls for multilingual, accessible, low-bandwidth user-facing services.
- Employers experienced enough difficulty adapting to the revamped ECR workflow that EPFO extended a filing deadline in October 2025.
- Pensioners face a more human and accessibility-heavy problem: biometric failure, inability to visit an office, unclear Digital Life Certificate status, and the risk of interrupted pension payments. EPFO introduced face authentication and doorstep Digital Life Certificate support to address these barriers.

This makes the pensioner experience the strongest secondary hackathon journey. It demonstrates accessibility and assisted service design while remaining adjacent to PF Saathi's core promise: explain financial status, ownership, and next steps in plain language.

### Additional verified fact base for this addendum

The following official-source facts are safe to use in the new pensioner and employer content. They extend the older specification's §2.1 only for this redesign:

| Fact | Safe product use | Source |
| --- | --- | --- |
| EPS pensioners who cannot use a smartphone or visit an office may use IPPB doorstep Digital Life Certificate assistance | Offer doorstep assistance as an official option; do not imply PF Saathi books it | EPFO doorstep DLC circular |
| Digital Life Certificates may require manual EPFO approval after PPO and pensioner-detail verification | Explain a submitted/pending state without guaranteeing acceptance time | EPFO doorstep DLC circular |
| Aadhaar face authentication is an official Digital Life Certificate channel | Present it as an external official option; PF Saathi never captures biometrics | EPFO/Labour Ministry material |
| The revamped ECR separates return and payment, adds system validation, and permits revision under conditions | Use only in the employer information preview | EPFO revamped ECR page |
| EPFO extended the September 2025 ECR filing date because establishments reported adaptation difficulty | Use as research rationale, not as a current deadline | PIB, 13 October 2025 |

No pension amount, payment date, certificate date, owner, or status in the prototype is a factual claim about a real person. Those values come only from the canonical synthetic fixture in §11.4.

### Research references

- [EPFO public website](https://www.epfo.gov.in/)
- [Guidelines for Indian Government Websites and Apps 3.0](https://guidelines.india.gov.in/)
- [UX4G Design System](https://www.ux4g.gov.in/)
- [EPFO doorstep Digital Life Certificate circular](https://www.epfindia.nic.in/site_docs/PDFs/Circulars/Y2025-2026/Circular_RolloutOfDoorstepDLCServices_IPPB.pdf)
- [PIB: extension for revamped ECR filing](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2178587&lang=2&reg=48)
- [PIB: key EPFO services through a single login](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2168059&lang=1&reg=3)

## 3. Goals

1. Give employees, pensioners, and employers an obvious entry point from one homepage.
2. Let each audience discover a primary service within two interactions.
3. Preserve and strengthen the complete employee claim journey already in the project.
4. Add a meaningful pensioner journey focused on payment clarity, Life Certificate status, and assistance.
5. Present employer tasks coherently without implementing fake compliance transactions.
6. Meet the existing hackathon requirements for low bandwidth, multilingual use, accessibility, offline resilience, deterministic decisions, and synthetic data.
7. Preserve a clear safety boundary between PF Saathi and official EPFO systems.
8. Preserve the scored honesty experience, including the judge toggle that exposes mock data beside its interpreted output.
9. Preserve an English, Hindi, and Marathi voice path for bounded suggested questions; voice must never become a free-form decision engine.

## 4. Non-goals

- Rebuilding the entire EPFO website or its information archive.
- Using the official EPFO logo, Government of India emblem, or language that implies endorsement.
- Real EPFO authentication, account access, OTP handling, claim filing, ECR upload, payment, or grievance submission.
- Complete employer or pension administration workflows.
- Adding ornamental sections, decorative imagery, social feeds, leadership profiles, or promotional carousels.
- Replacing the existing deterministic employee rules engine with generated decisions.

## 5. Audiences and depth

### 5.1 Employee — primary functional journey

The employee experience remains the hackathon's end-to-end demonstration:

`Employee hub → Money Map → readiness check → blocker fix → need and amount → claim tracking → delay explanation → grievance draft`

The existing Rekha Pawar persona, rules, fixtures, and claim routes remain canonical.

### 5.2 Pensioner — secondary detailed journey

The pensioner experience answers four urgent questions:

1. Did my latest pension arrive?
2. Is my Digital Life Certificate accepted?
3. Do I need to do anything now?
4. Where can I get help if I cannot complete the process digitally?

The detailed journey is:

`Pensioner hub → payment summary → Life Certificate status → choose digital, doorstep, or office assistance → confirm next step`

A missing-payment branch adds:

`Missing payment → identify current owner → explain evidence → prepare grievance draft → show official assistance channels`

### 5.3 Employer — structured service overview

The employer area organizes high-value tasks without simulating completion:

- File or revise ECR
- Check challan and payment status
- Correct employee records
- Review upcoming compliance work
- Find technical help

Actions that require official systems are clearly labelled and point to an explanatory preview or official destination. No synthetic success message may imply that a real statutory action was performed.

The employer hub is entirely informational. It never displays a synthetic filing status, compliance score, deadline, challan result, or payment confirmation.

| Employer task | PF Saathi behavior | Official destination |
| --- | --- | --- |
| File or revise ECR | Explain the revamped workflow and show a leave-PF-Saathi notice | [EPFO Employer Portal](https://unifiedportal-emp.epfindia.gov.in/epfo/) |
| Check challan or payment | Explain that status is available only after official sign-in | [EPFO Employer Portal](https://unifiedportal-emp.epfindia.gov.in/epfo/) |
| Correct employee records | Show an informational checklist and route to the official interface | [EPFO Employer Portal](https://unifiedportal-emp.epfindia.gov.in/epfo/) |
| Understand revamped ECR | Summarize verified features and link to official guidance | [EPFO revamped ECR](https://www.epfindia.gov.in/site_en/revamped_ecr.php) |
| Get technical help | Show the verified EPFO help channel and official portal | [EPFO Employer Portal](https://unifiedportal-emp.epfindia.gov.in/epfo/) |

## 6. Information architecture

### 6.1 Routes

| Route | Purpose |
| --- | --- |
| `/` | Universal audience gateway and service discovery |
| `/employee` | Employee hub containing the current Money Map entry state |
| `/readiness` | Existing readiness check |
| `/fix/:code` | Existing guided blocker correction |
| `/claim/new` | Existing purpose and amount flow |
| `/claim/:id` | Existing claim tracker |
| `/claim/:id/explain` | Existing status and delay explanation |
| `/pensioner` | Pension payment and Life Certificate hub |
| `/pensioner/life-certificate` | Status, explanation, and assistance choices |
| `/pensioner/payments` | Pension payment timeline and missing-payment branch |
| `/pensioner/help` | Assisted, doorstep, office, and grievance options |
| `/employer` | Employer task overview |
| `/saathi` | Bounded English, Hindi, and Marathi voice/help path required by the original spec |
| `/honesty` | Existing real-versus-simulated disclosure |

The current `/` Money Map moves to `/employee`. Existing claim URLs remain unchanged. The new homepage must make the employee journey as easy to enter as it is today.

### 6.2 Homepage hierarchy

1. **Persistent trust strip** — "Independent hackathon prototype · Demo data · Not connected to EPFO."
2. **Compact header** — PF Saathi identity, language, accessibility, and Help.
3. **Orientation block** — "How can we help today?" with service search.
4. **Audience selector** — Employee, Pensioner, Employer.
5. **Selected-audience panel** — one status summary, primary tasks, and a dominant next action.
6. **Shared help layer** — grievance help, helplines, office/doorstep assistance, and fraud guidance.
7. **Service notices** — dated, static, readable items; never an autoplay carousel.
8. **Trust footer** — honesty page, privacy boundary, accessibility statement, and official-link distinction.

The homepage should feel like a well-organized public service desk, not a campaign landing page, an authenticated dashboard, or a directory of every EPFO document.

## 7. Shared component model

### `TrustBanner`

Persistent, compact, and impossible to dismiss completely. It distinguishes demo data from official systems on every route.

### `PublicHeader`

Contains PF Saathi identity, language selection, accessibility controls, and Help. It must not reproduce EPFO's navigation hierarchy or official marks.

### `AudienceSelector`

Three large, accessible choices. It uses buttons or links with visible selected state, URL-compatible navigation, keyboard support, and text labels in addition to icons.

### `ServiceSearch`

Filters a static service catalog using human terms and known synonyms. Examples include "money," "withdraw," "pension stopped," "life certificate," "employee correction," and "challan." Search does not require a network request.

### `RoleSummary`

Displays one high-value status for the selected audience and one primary action. It must not show more than one dominant call to action.

### `ServiceGrid`

Displays role-specific tasks in priority order. Cards contain an action label and short outcome, not department names or form codes.

### `StatusSummary`

Uses text, icon, and colour together. Every status explains what it means, who owns the next step, and what the user can do.

### `HelpRail`

Collects official helplines, grievance guidance, office or doorstep support, and fraud warnings. On mobile it is a normal section, not a floating panel that obscures content.

### `NoticeList`

Shows dated notices in a stable list. No ticker, marquee, autoplay, or duplicated carousel content.

### `JudgeToggle`

Implements the original scored honesty interaction: raw synthetic input is shown beside the bounded interpreted output and the facts used. It is available from `/honesty` and does not expose secrets or unmasked identifiers.

### `VoiceHelp`

Supports the original bounded suggested questions in English, Hindi, and Marathi. It uses generated action buttons and predefined safe fallbacks. Voice never calculates money, chooses eligibility, invents a pension state, or submits an action.

## 8. Pensioner experience

### 8.1 Pensioner hub

The first screen shows:

- Latest synthetic pension payment and date
- Next expected payment state, without inventing a guaranteed date
- Digital Life Certificate status
- One clear action if attention is required
- Links to PPO details, payment history, assisted service, and missing-payment help
- A fraud warning stating that PF Saathi never asks for OTP, Aadhaar, bank credentials, or payment

### 8.2 Life Certificate status

The status screen must distinguish:

- Verified and current
- Submitted and awaiting update
- Attention required
- Status unavailable

Each state provides:

- Plain-language meaning
- Last known update
- Current owner: pensioner, bank, EPFO, or unknown
- Safe next action
- Three completion channels where applicable: digital face authentication, doorstep assistance, or in-person assistance

PF Saathi explains and routes; it does not capture biometrics or claim that a certificate was submitted.

### 8.3 Missing-payment branch

The page shows a simple payment timeline, the latest confirmed event, current owner, and evidence available. If the exact cause is unknown, the interface must say so.

The next-action ladder is:

1. Verify the displayed synthetic payment and certificate state.
2. Show the relevant official helpline or assisted channel.
3. Generate an editable grievance draft from known facts only.
4. Explain that PF Saathi does not submit the grievance.

### 8.4 Caregiver-assisted mode

Caregiver mode is a presentation preference, not account delegation. It may:

- Increase type size and spacing
- Replace compact layouts with sequential steps
- Explain how a family member can assist at the device
- Keep identifiers masked

It may not create a share link, reveal full identifiers, store caregiver identity, or imply legal authorization.

## 9. Visual system

### 9.1 Direction

The visual direction is **calm civic utility**: institutional enough to inspire confidence, warm enough to reduce anxiety, and restrained enough to remain usable under stress.

### 9.2 Colour roles

| Role | Proposed token | Use |
| --- | --- | --- |
| Civic blue | `#0B5CAD` | Navigation, primary actions, selected audience |
| Deep navy | `#17324D` | Headings, amounts, high-contrast text |
| Calm green | `#1D7A55` | Verified, completed, safe |
| Warm amber | `#B76000` | Deadlines and fixable attention states |
| Canvas | `#F4F7F5` | Page background |
| Surface | `#FFFFFF` | Primary reading surfaces |
| Ink | `#152033` | Body text |
| Muted | `#566274` | Supporting copy |
| Line | `#D8E1EC` | Dividers and boundaries |

Exact combinations must be contrast-tested before implementation. Red is reserved for fraud or genuinely destructive outcomes, never routine clerical blockers. The current neon green becomes a restrained success accent rather than a dominant brand colour.

### 9.3 Typography

- Prefer locally available or self-hosted multilingual fonts that render English, Hindi, and Marathi clearly.
- Avoid external runtime font dependencies so the offline demo remains stable.
- Body copy begins at 16px; pensioner and caregiver modes use larger defaults.
- Amounts and statuses receive strong hierarchy without oversized marketing typography.
- Western Arabic numerals remain consistent across supported languages.

### 9.4 Shape and depth

- Moderate 12–16px radii for major surfaces
- Rectangular controls with clear boundaries
- Pills only for compact statuses, never for every label
- Borders and spacing provide most hierarchy; shadows are shallow and rare
- No decorative gradients, floating orbs, glass panels, stock imagery, or oversized hero illustration

### 9.5 Motion

- No motion is required to understand content.
- Useful transitions may show state change, such as pending to verified.
- Autoplay, parallax, continuous animation, and moving notices are prohibited.
- `prefers-reduced-motion` removes all non-essential transitions.

## 10. Interaction principles

- Minimum 44px interactive targets and 56px primary actions.
- One dominant action per section.
- Visible focus states on all controls.
- Audience selection is remembered locally, but the homepage remains reversible and shareable.
- Service search works with keyboard and screen readers and announces result changes.
- Colour never carries meaning alone.
- The back path and current audience remain visible.
- Important services do not hide inside hover states, accordions, or carousels.
- The interface uses plain-language intentions rather than internal terms such as ECR or PPO where a simpler label is possible; unavoidable statutory terms receive an explanation.

## 11. Data and state architecture

### 11.1 Server-rendered content

The homepage shell, audience descriptions, service catalog, notices, help information, and trust content render on the server. This protects first paint and keeps basic navigation useful without JavaScript.

### 11.2 Client state

Client-side state is limited to:

- Current audience selection
- Search query and filtered results
- Language selection
- Accessibility and caregiver preferences
- Existing interactive demo journeys

Only non-sensitive preferences may persist locally.

### 11.3 Synthetic adapters

The existing employee rules and mock records remain unchanged in authority. A separate pension adapter supplies synthetic payment, Life Certificate, and help states. It should expose a small interface such as:

```ts
interface PensionDemoAdapter {
  getPensionSummary(pensionerId: string): Promise<PensionSummary>;
  getLifeCertificateStatus(pensionerId: string): Promise<LifeCertificateStatus>;
  getPaymentTimeline(pensionerId: string): Promise<PensionPayment[]>;
}
```

The adapter returns facts. UI copy translates those facts but cannot invent payment dates, acceptance, or submission results.

### 11.4 Canonical synthetic pensioner fixture

All pensioner pages and tests use one canonical person so copy, status ownership, and timelines cannot diverge:

```ts
const ashaKulkarni = {
  id: 'pensioner_asha',
  name: 'Asha Kulkarni',
  age: 68,
  city: 'Nashik',
  preferredLanguage: 'mr',
  maskedPpo: 'NSK••••2714',
  maskedBankAccount: 'SBI ••8842',
  monthlyPension: 3250,
  dataSource: 'SYNTHETIC',
};
```

Two deterministic scenarios derive from this fixture:

| Scenario | Payment state | Life Certificate state | Owner | Required UI response |
| --- | --- | --- | --- | --- |
| `PENSION_ON_TRACK` | Latest synthetic payment recorded; next payment not guaranteed | `CURRENT` | `NONE` | Confirm the last known event and say no action is currently needed |
| `PENSION_PAYMENT_MISSING` | Expected synthetic payment absent from the timeline | `SUBMITTED_PENDING_UPDATE` | `EPFO` | Explain that certificate receipt is known but record update is pending; offer official assistance and an editable grievance draft |

Status-to-owner mapping is deterministic:

| Status | Owner |
| --- | --- |
| `CURRENT` | `NONE` |
| `SUBMITTED_PENDING_UPDATE` | `EPFO` |
| `ACTION_REQUIRED` | `PENSIONER` |
| `BANK_RETURNED_PAYMENT` | `BANK` |
| `UNAVAILABLE` | `UNKNOWN` |

Dates and values used in the demo are fixture data, visibly labelled synthetic, and never presented as policy deadlines or live EPFO facts.

### 11.5 Service catalog

The service catalog is static, typed data with:

- Audience
- Plain-language title
- Description
- Search synonyms
- Destination
- Availability: demo, information, or official external service
- Safety note when relevant

External destinations must be visually distinguishable and must not imply that PF Saathi owns them.

## 12. Error and degraded states

### Service unavailable

Show the last known update, preserve local state, explain that the user's money is not changed by display availability, and provide an official alternative channel.

### Offline

Keep the service catalog, employee demo, pensioner demo, and trust content available after first load. Mark cached status clearly.

### Unknown status

Say what is known, what cannot be verified, who may own the next action, and the safest escalation. Never fill a gap with a generated explanation.

### No search result

Offer related services, audience switching, and human help. Never leave an empty result panel.

### Retryable failure

Preserve entered or selected demo state and provide a clear retry action.

### Fraud risk

Use a high-salience warning for OTP, credential, payment, or impersonation risks. This is one of the few places red may be appropriate.

## 13. Accessibility and inclusion

- Target WCAG 2.1 AA and GIGW 3.0 principles.
- Semantic landmarks, headings, lists, and form labels.
- Skip link and predictable focus order.
- Touch targets at least 44px.
- Text resize to 200% without content loss.
- Contrast verified for normal, hover, focus, selected, disabled, success, and attention states.
- English, Hindi, and Marathi content receives equal layout testing.
- Pensioner screens use larger defaults, short steps, and visible assistance options.
- Screen-reader announcements for search results and status changes.
- Reduced-motion and reduced-transparency fallbacks.
- No dependence on drag, hover, colour, or timed interaction.

## 14. Privacy, trust, and safety

- All people, identifiers, balances, payments, and certificates are synthetic.
- Persistent "not connected to EPFO" labelling remains visible.
- Full UAN, PPO, Aadhaar, PAN, bank account, phone number, credentials, biometrics, and OTPs are never requested or logged.
- Official destinations are labelled before navigation.
- Grievances and employer actions are drafted or explained, never submitted.
- PF Saathi keeps its own identity and does not use official EPFO or Government of India marks.
- The `/honesty` page explains every simulated and real capability.

## 15. Implementation boundaries

- Preserve existing employee behavior, routes, rules, and tests.
- Move the current Money Map entry to `/employee` without duplicating its logic.
- Prefer focused new components and CSS modules over adding another large layer to `globals.css`.
- Do not refactor unrelated rules or flows.
- Do not add a component library or decorative media.
- Before code changes, read the installed Next.js version's relevant guides in `node_modules/next/dist/docs/` as required by `AGENTS.md`.

## 16. Testing and success criteria

### Automated

- Existing 32 rules tests remain green.
- Audience-to-service filtering tests.
- Service-search synonym and no-result tests.
- Pension status mapping and owner tests.
- Unknown-status and unavailable-state tests.
- Safety-copy tests for credentials, OTP, payment, and official-service boundaries.
- Route and production-build validation.
- Judge-toggle fixture and disclosure tests.
- Bounded voice-action and fallback tests for English, Hindi, and Marathi.

### Manual

- 320px, 360px, 390px, tablet, and desktop layouts.
- Keyboard-only navigation and visible focus.
- Screen-reader landmark and status flow.
- 200% text zoom.
- English, Hindi, and Marathi overflow checks.
- Reduced motion and high contrast.
- Slow 3G and 4× CPU throttle during routine development.
- Final throttled 2G test proving first meaningful render in 2.5 seconds or less.
- Offline reload after first visit.
- All empty, unknown, unavailable, and retry states.

### Product outcomes

- A visitor identifies their audience immediately.
- A primary service is reachable within two interactions.
- Employee and pensioner journeys work at 320px.
- The homepage has one obvious primary action per selected audience.
- No autoplay, ticker, or carousel is present.
- No screen can reasonably be mistaken for a live official EPFO transaction.
- The two-minute employee demo remains intact.
- First paint remains at or below 120KB gzipped.
- First meaningful render remains at or below 2.5 seconds on throttled 2G.
- English, Hindi, and Marathi voice/help paths work with bounded suggested actions.
- The judge toggle shows raw synthetic input beside interpreted output and its provenance.

## 17. Delivery sequence

1. Introduce typed audience and service-catalog data.
2. Build the shared public shell, trust banner, and audience selector.
3. Replace `/` with the audience-first homepage and move the Money Map entry to `/employee`.
4. Add service search and shared help/notice sections.
5. Add pension fixtures, adapter, hub, Life Certificate, payment, and help routes.
6. Add the employer overview.
7. Implement and connect the bounded three-language voice/help path.
8. Complete the `/honesty` judge toggle for the new audience and pension fixtures.
9. Add accessibility and caregiver preferences.
10. Add tests, offline handling, the ≤120KB first-paint check, the ≤2.5s throttled-2G check, and final copy review.

## 18. Approval record

The user approved:

- An independent, hackathon-safe PF Saathi identity
- A homepage serving employees, pensioners, and employers
- An audience-first service hub
- A complete employee journey
- A detailed pensioner journey
- An employer service overview
- The calm civic utility visual direction
- The route, component, resilience, accessibility, and testing architecture in this document
