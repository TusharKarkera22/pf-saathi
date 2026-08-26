# PF Saathi Audience-First Service Hub Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an audience-first PF Saathi homepage for employees, pensioners, and employers while preserving the complete employee claim demo and adding a detailed, synthetic pensioner journey.

**Architecture:** Keep the Next.js App Router pages server-rendered by default and isolate browser state in small Client Components for audience selection, language/accessibility preferences, voice, copying drafts, and demo scenario switching. Put service discovery and pension decisions in pure typed modules with Vitest coverage; pages render those facts and never invent an official status or transaction.

**Tech Stack:** Next.js 16.3.3 App Router, React 19, TypeScript, CSS Modules plus existing global journey CSS, Vitest, Lucide React, browser Web Speech and Service Worker APIs without new runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-08-27-pf-saathi-audience-service-hub-design.md`

## Global Constraints

- `docs/superpowers/specs/2026-08-27-pf-saathi-audience-service-hub-design.md` supersedes only the older build spec sections explicitly named in its §1.1.
- Preserve all existing employee routes, rules, synthetic Rekha fixture behavior, and the 32 passing tests.
- `/` becomes the audience gateway; the current Money Map moves to `/employee` without duplicating its calculation logic.
- Keep PF Saathi visibly independent: no EPFO logo, Government of India emblem, live credentials, OTP, biometrics, or implied official submission.
- All pension records, amounts, payment dates, statuses, PPO values, and bank values are synthetic and labelled.
- The employer area is informational only; every real action is disclosed and routed to a verified official destination.
- English, Hindi, and Marathi must cover the required core service/status strings and bounded voice actions.
- First paint target: at or below 120KB gzipped. First meaningful render target: at or below 2.5 seconds on throttled 2G.
- Minimum touch target: 44px. Primary action: 56px. WCAG 2.1 AA and GIGW 3.0 principles apply.
- No autoplay, carousel, ticker, marquee, decorative media, component library, or new runtime dependency.
- CSS Modules own new component styles; `globals.css` receives only cross-route tokens or compatibility changes.
- Keep the pre-existing uncommitted `package-lock.json` change out of every task commit unless the user separately identifies it as part of this work.
- Before framework changes, follow the installed Next.js 16.3.3 guides in `node_modules/next/dist/docs/01-app/`, especially Server/Client Components, CSS, offline support, and the production checklist.

## File Structure

### Shared service hub

- `src/features/service-hub/types.ts` — audience, service, link availability, and notice contracts.
- `src/features/service-hub/catalog.ts` — canonical employee, pensioner, employer, help, and notice content.
- `src/features/service-hub/filter-services.ts` — deterministic audience/search filtering.
- `src/features/service-hub/__tests__/filter-services.test.ts` — discovery, synonym, and empty-result coverage.
- `src/features/service-hub/audience-hub.tsx` — narrow Client Component for tabs, search, local preference, and result announcements.
- `src/features/service-hub/audience-hub.module.css` — homepage interaction styling.

### Language and accessibility

- `src/i18n/messages.ts` — typed `en`, `hi`, and `mr` dictionaries for new surfaces and required core strings.
- `src/i18n/__tests__/messages.test.ts` — locale-key parity and prohibited-copy checks.
- `src/app/_components/preference-provider.tsx` — client context for language, text size, contrast, and caregiver mode.
- `src/app/_components/preference-controls.tsx` — accessible controls backed by the provider.

### Public shell

- `src/app/civic-tokens.css` — calm civic utility design tokens and global accessibility data attributes.
- `src/app/_components/public-shell.tsx` — server-rendered trust banner, header, main slot, help/footer structure.
- `src/app/_components/public-shell.module.css` — responsive public-shell layout.
- `src/app/page.tsx` — universal homepage.
- `src/app/employee/page.tsx` — current Money Map entry state.

### Pensioner feature

- `src/features/pension/types.ts` — pension scenario, payment, certificate, and owner types.
- `src/features/pension/fixtures.ts` — canonical Asha fixture and two deterministic scenarios.
- `src/features/pension/status.ts` — owner and view-model mapping.
- `src/features/pension/mock-adapter.ts` — synthetic adapter matching the approved contract.
- `src/features/pension/grievance.ts` — factual missing-payment grievance draft.
- `src/features/pension/__tests__/pension.test.ts` — fixture, owner, scenario, and grievance tests.
- `src/features/pension/pension-summary.tsx` — shared pension summary presentation.
- `src/features/pension/pension.module.css` — pension surfaces.
- `src/app/pensioner/page.tsx` — pensioner hub.
- `src/app/pensioner/life-certificate/page.tsx` — certificate status and assistance.
- `src/app/pensioner/payments/page.tsx` — normal and missing-payment timelines.
- `src/app/pensioner/help/page.tsx` — digital, doorstep, office, and grievance help.
- `src/app/pensioner/_components/pension-demo-switch.tsx` — client demo scenario control.
- `src/app/pensioner/_components/copy-grievance.tsx` — local clipboard interaction.

### Employer, voice, honesty, and resilience

- `src/app/employer/page.tsx` — static informational employer overview.
- `src/features/voice/actions.ts` — bounded multilingual questions and safe destinations.
- `src/features/voice/__tests__/actions.test.ts` — locale parity and decision-boundary tests.
- `src/app/saathi/page.tsx` — voice/help page shell.
- `src/app/saathi/voice-help.tsx` — optional browser speech with text fallback.
- `src/app/saathi/voice-help.module.css` — voice page styling.
- `src/features/honesty/payloads.ts` — redacted employee and pensioner judge fixtures.
- `src/features/honesty/__tests__/payloads.test.ts` — redaction and provenance checks.
- `src/app/honesty/judge-toggle.tsx` — raw synthetic input and interpreted-output comparison.
- `src/app/error.tsx` — accessible recoverable error UI.
- `src/app/not-found.tsx` — accessible service-oriented 404.
- `src/app/_components/offline-banner.tsx` — global cached-state message.
- `src/app/_components/service-worker-register.tsx` — service worker registration.
- `public/sw.js` — same-origin route/static-asset runtime cache.
- `scripts/measure-first-paint.mjs` — reproducible gzipped first-paint measurement.

---

### Task 1: Typed Service Catalog and Deterministic Search

**Files:**
- Create: `src/features/service-hub/types.ts`
- Create: `src/features/service-hub/catalog.ts`
- Create: `src/features/service-hub/filter-services.ts`
- Create: `src/features/service-hub/__tests__/filter-services.test.ts`

**Interfaces:**
- Produces: `Audience`, `ServiceItem`, `ServiceNotice`, `SERVICES`, `SERVICE_NOTICES`, and `filterServices(services, audience, query)`.
- Consumed by: homepage, employer page, voice actions, and safety tests.

- [ ] **Step 1: Write the failing catalog/search tests**

```ts
import { describe, expect, it } from 'vitest';
import { SERVICES } from '../catalog';
import { filterServices } from '../filter-services';

describe('service discovery', () => {
  it('returns only the selected audience when search is empty', () => {
    expect(filterServices(SERVICES, 'PENSIONER', '').every(item => item.audience === 'PENSIONER')).toBe(true);
  });

  it('finds Life Certificate using a human synonym', () => {
    expect(filterServices(SERVICES, 'PENSIONER', 'proof of life').map(item => item.id)).toContain('life-certificate');
  });

  it('finds employer payment help without mixing employee results', () => {
    const result = filterServices(SERVICES, 'EMPLOYER', 'challan payment');
    expect(result.map(item => item.id)).toEqual(['employer-payment']);
  });

  it('returns an empty list for an unknown task', () => {
    expect(filterServices(SERVICES, 'EMPLOYEE', 'spaceship')).toEqual([]);
  });

  it('marks every external action explicitly', () => {
    expect(SERVICES.filter(item => item.kind === 'OFFICIAL_EXTERNAL').every(item => item.externalDisclosure)).toBe(true);
  });
});
```

- [ ] **Step 2: Run the focused test and verify the missing modules fail**

Run: `npm test -- src/features/service-hub/__tests__/filter-services.test.ts`

Expected: FAIL because `catalog` and `filter-services` do not exist.

- [ ] **Step 3: Define the exact contracts**

```ts
export type Audience = 'EMPLOYEE' | 'PENSIONER' | 'EMPLOYER';
export type ServiceKind = 'DEMO' | 'INFORMATION' | 'OFFICIAL_EXTERNAL';

export interface ServiceItem {
  id: string;
  audience: Audience;
  title: string;
  description: string;
  synonyms: string[];
  href: string;
  kind: ServiceKind;
  externalDisclosure?: string;
  priority: number;
}

export interface ServiceNotice {
  id: string;
  date: string;
  title: string;
  audience: Audience | 'ALL';
  tone: 'INFO' | 'ATTENTION';
}
```

- [ ] **Step 4: Add the canonical catalog**

Create employee entries for Money Map, readiness, new claim, and tracking; pensioner entries for payment, Life Certificate, PPO information, missing payment, and assistance; employer entries for ECR, challan/payment, employee correction, revamped ECR guidance, and technical help. Use the exact official URLs approved in spec §5.3 and set `kind: 'OFFICIAL_EXTERNAL'` plus `externalDisclosure: 'Opens the official EPFO service. PF Saathi cannot sign in or complete this action.'` for real actions.

```ts
export const SERVICES: ServiceItem[] = [
  { id: 'employee-money-map', audience: 'EMPLOYEE', title: 'See the PF money available to you', description: 'Understand what you may use and what stays protected.', synonyms: ['balance', 'withdraw', 'money'], href: '/employee', kind: 'DEMO', priority: 1 },
  { id: 'employee-readiness', audience: 'EMPLOYEE', title: 'Check if anything may pause your claim', description: 'Find common record problems before applying.', synonyms: ['ready', 'name mismatch', 'bank'], href: '/readiness', kind: 'DEMO', priority: 2 },
  { id: 'employee-new-claim', audience: 'EMPLOYEE', title: 'Start the guided claim demo', description: 'Choose your need and amount in everyday language.', synonyms: ['apply', 'hospital', 'urgent'], href: '/claim/new', kind: 'DEMO', priority: 3 },
  { id: 'employee-track', audience: 'EMPLOYEE', title: 'Track the demo claim', description: 'Understand its status, expected window, and next step.', synonyms: ['status', 'delay', 'track'], href: '/claim/PF-48291', kind: 'DEMO', priority: 4 },
  { id: 'life-certificate', audience: 'PENSIONER', title: 'Check your Life Certificate', description: 'See its demo status and find digital, doorstep, or office help.', synonyms: ['proof of life', 'jeevan pramaan', 'certificate'], href: '/pensioner/life-certificate', kind: 'DEMO', priority: 1 },
  { id: 'pension-payments', audience: 'PENSIONER', title: 'See pension payments', description: 'Review the synthetic payment timeline and latest known event.', synonyms: ['pension', 'bank', 'payment'], href: '/pensioner/payments', kind: 'DEMO', priority: 2 },
  { id: 'pension-missing', audience: 'PENSIONER', title: 'Get help with a missing payment', description: 'See who owns the next step and prepare a factual draft.', synonyms: ['stopped', 'late', 'not received'], href: '/pensioner/payments?scenario=missing', kind: 'DEMO', priority: 3 },
  { id: 'pension-ppo', audience: 'PENSIONER', title: 'Understand your pension number', description: 'See masked demo PPO details and where official information lives.', synonyms: ['ppo', 'pension number', 'details'], href: '/pensioner/help#ppo', kind: 'INFORMATION', priority: 4 },
  { id: 'pension-assistance', audience: 'PENSIONER', title: 'Find assisted service', description: 'Compare digital, doorstep, helpline, and office support.', synonyms: ['doorstep', 'office', 'caregiver'], href: '/pensioner/help', kind: 'INFORMATION', priority: 5 },
  { id: 'employer-ecr', audience: 'EMPLOYER', title: 'File or revise the monthly return', description: 'Understand the revamped ECR workflow before opening EPFO.', synonyms: ['ecr', 'return', 'wages'], href: 'https://unifiedportal-emp.epfindia.gov.in/epfo/', kind: 'OFFICIAL_EXTERNAL', externalDisclosure: 'Opens the official EPFO service. PF Saathi cannot sign in or complete this action.', priority: 1 },
  { id: 'employer-payment', audience: 'EMPLOYER', title: 'Check challan payment', description: 'Official sign-in is required to see challan payment status.', synonyms: ['challan', 'payment', 'failed'], href: 'https://unifiedportal-emp.epfindia.gov.in/epfo/', kind: 'OFFICIAL_EXTERNAL', externalDisclosure: 'Opens the official EPFO service. PF Saathi cannot sign in or complete this action.', priority: 2 },
  { id: 'employer-corrections', audience: 'EMPLOYER', title: 'Correct an employee record', description: 'Review the information checklist before opening the employer portal.', synonyms: ['name', 'exit date', 'member'], href: 'https://unifiedportal-emp.epfindia.gov.in/epfo/', kind: 'OFFICIAL_EXTERNAL', externalDisclosure: 'Opens the official EPFO service. PF Saathi cannot sign in or complete this action.', priority: 3 },
  { id: 'employer-guidance', audience: 'EMPLOYER', title: 'Understand revamped ECR', description: 'Read verified EPFO guidance about validation, return, payment, and revision.', synonyms: ['guide', 'revision', 'validation'], href: 'https://www.epfindia.gov.in/site_en/revamped_ecr.php', kind: 'OFFICIAL_EXTERNAL', externalDisclosure: 'Opens official EPFO guidance. PF Saathi cannot complete a filing.', priority: 4 },
  { id: 'employer-technical-help', audience: 'EMPLOYER', title: 'Get technical help', description: 'See the verified help channel and what information to keep ready.', synonyms: ['error', 'login', 'support'], href: '/employer#help', kind: 'INFORMATION', priority: 5 },
];
```

- [ ] **Step 5: Implement normalized filtering**

```ts
const normalize = (value: string) => value.trim().toLocaleLowerCase('en-IN');

export function filterServices(services: ServiceItem[], audience: Audience, query: string): ServiceItem[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return services
    .filter(item => item.audience === audience)
    .filter(item => words.length === 0 || words.every(word => normalize([item.title, item.description, ...item.synonyms].join(' ')).includes(word)))
    .sort((a, b) => a.priority - b.priority);
}
```

- [ ] **Step 6: Run the focused test and the existing suite**

Run: `npm test -- src/features/service-hub/__tests__/filter-services.test.ts && npm test`

Expected: 5 focused tests pass; the existing 32 rule tests also pass.

- [ ] **Step 7: Commit only Task 1 files**

```bash
git add src/features/service-hub
git commit -m "feat: add typed PF service catalog"
```

### Task 2: Language and Accessibility Preferences

**Files:**
- Create: `src/i18n/messages.ts`
- Create: `src/i18n/__tests__/messages.test.ts`
- Create: `src/app/_components/preference-provider.tsx`
- Create: `src/app/_components/preference-controls.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/_components/app-shell.tsx`

**Interfaces:**
- Produces: `Locale`, `MESSAGES`, `usePreferences()`, `PreferenceProvider`, and `PreferenceControls`.
- Consumed by: homepage, public shell, pensioner pages, voice page, and existing journey header.

- [ ] **Step 1: Write failing locale parity and safety tests**

```ts
import { describe, expect, it } from 'vitest';
import { MESSAGES } from '../messages';

describe('messages', () => {
  it('has identical keys in English, Hindi, and Marathi', () => {
    const keys = Object.keys(MESSAGES.en).sort();
    expect(Object.keys(MESSAGES.hi).sort()).toEqual(keys);
    expect(Object.keys(MESSAGES.mr).sort()).toEqual(keys);
  });

  it.each(['en', 'hi', 'mr'] as const)('contains the free-help warning in %s', locale => {
    expect(MESSAGES[locale]['safety.free']).toBeTruthy();
  });

  it('does not describe PF Saathi as official', () => {
    expect(JSON.stringify(MESSAGES)).not.toMatch(/official PF Saathi|EPFO partner/i);
  });
});
```

- [ ] **Step 2: Run the locale test and verify it fails**

Run: `npm test -- src/i18n/__tests__/messages.test.ts`

Expected: FAIL because `messages.ts` does not exist.

- [ ] **Step 3: Add typed dictionaries**

Define `Locale = 'en' | 'hi' | 'mr'` and one `MessageKey` union inferred from the English object. Include the homepage labels, audience names, trust disclosure, no-result copy, pension statuses, owner labels, fraud warning, bounded voice questions, and the ten core strings from `docs/PF-SAATHI-BUILD-SPEC.md` §12.3.

- [ ] **Step 4: Add a deep client preference boundary**

```tsx
'use client';

type Preferences = { locale: Locale; textSize: 'DEFAULT' | 'LARGE'; contrast: 'DEFAULT' | 'HIGH'; caregiver: boolean };

export function PreferenceProvider({ children }: { children: React.ReactNode }) {
  // Initialize with en/default values, then read pf-saathi-preferences after mount.
  // Reflect textSize, contrast, and caregiver as data attributes on document.documentElement.
  // Persist only these non-sensitive preferences.
  return <PreferenceContext.Provider value={value}>{children}</PreferenceContext.Provider>;
}
```

Wrap only `{children}` inside `PreferenceProvider` in `layout.tsx`; keep `<html>` and metadata server-rendered. Replace the inert AppShell language button with `PreferenceControls compact` without moving AppShell into the client module graph.

- [ ] **Step 5: Run tests and build**

Run: `npm test -- src/i18n/__tests__/messages.test.ts && npm run build`

Expected: locale tests pass and all existing routes remain statically buildable.

- [ ] **Step 6: Commit Task 2 files**

```bash
git add src/i18n src/app/layout.tsx src/app/_components/preference-provider.tsx src/app/_components/preference-controls.tsx src/app/_components/app-shell.tsx
git commit -m "feat: add multilingual accessibility preferences"
```

### Task 3: Public Shell, Audience Homepage, and Employee Route

**Files:**
- Create: `src/app/civic-tokens.css`
- Create: `src/app/_components/public-shell.tsx`
- Create: `src/app/_components/public-shell.module.css`
- Create: `src/features/service-hub/audience-hub.tsx`
- Create: `src/features/service-hub/audience-hub.module.css`
- Create: `src/app/employee/page.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/readiness/page.tsx`

**Interfaces:**
- Consumes: `SERVICES`, `SERVICE_NOTICES`, `filterServices`, and `usePreferences()`.
- Produces: responsive public shell, service-search homepage, and `/employee` Money Map.

- [ ] **Step 1: Extend service tests with homepage routing invariants**

```ts
it('uses the new employee hub route for the Money Map', () => {
  expect(SERVICES.find(item => item.id === 'employee-money-map')?.href).toBe('/employee');
});

it.each(['EMPLOYEE', 'PENSIONER', 'EMPLOYER'] as const)('has a priority-one action for %s', audience => {
  expect(SERVICES.filter(item => item.audience === audience && item.priority === 1)).toHaveLength(1);
});
```

- [ ] **Step 2: Run the focused test and verify the route invariant fails**

Run: `npm test -- src/features/service-hub/__tests__/filter-services.test.ts`

Expected: FAIL until the Money Map points to `/employee` and each audience has one priority-one action.

- [ ] **Step 3: Move the current page implementation to `/employee`**

Copy the existing `MoneyMapPage` implementation into `src/app/employee/page.tsx`, rename it `EmployeePage`, and keep all calculations imported from `@/rules`. Replace the readiness page's back link from `/` to `/employee`. Do not copy Money Map JSX back into the new homepage.

- [ ] **Step 4: Create the public shell**

`PublicShell` renders a skip link, persistent independent-demo disclosure, PF Saathi header, `PreferenceControls`, a `<main id="main-content">` slot, shared HelpRail links, and a footer linking `/honesty`. Use PF Saathi's own mark only.

- [ ] **Step 5: Build the Client Component as a narrow island**

```tsx
'use client';

export function AudienceHub({ services, notices }: { services: ServiceItem[]; notices: ServiceNotice[] }) {
  const [audience, setAudience] = useState<Audience>('EMPLOYEE');
  const [query, setQuery] = useState('');
  const results = filterServices(services, audience, query);
  // Read/write only `pf-saathi-audience` after mount.
  // Use role="status" aria-live="polite" for the result count.
  // Render one selected audience button, one search field, result links, and the no-result help state.
}
```

- [ ] **Step 6: Implement the calm civic utility CSS**

Add the approved tokens to `civic-tokens.css`; import it after `globals.css` in `layout.tsx`. In CSS Modules use a responsive editorial service-desk layout, 44px controls, 56px primary links, strong visible focus, restrained borders, no autoplay, no decorative image, and 320px-first breakpoints.

- [ ] **Step 7: Run tests and production build**

Run: `npm test && npm run build`

Expected: all tests pass; build lists `/`, `/employee`, and every existing employee route.

- [ ] **Step 8: Commit Task 3 files**

```bash
git add src/app/page.tsx src/app/employee src/app/readiness/page.tsx src/app/layout.tsx src/app/civic-tokens.css src/app/_components/public-shell.tsx src/app/_components/public-shell.module.css src/features/service-hub
git commit -m "feat: build audience-first PF Saathi homepage"
```

### Task 4: Deterministic Pension Domain and Mock Adapter

**Files:**
- Create: `src/features/pension/types.ts`
- Create: `src/features/pension/fixtures.ts`
- Create: `src/features/pension/status.ts`
- Create: `src/features/pension/mock-adapter.ts`
- Create: `src/features/pension/grievance.ts`
- Create: `src/features/pension/__tests__/pension.test.ts`

**Interfaces:**
- Produces: `PensionScenarioId`, `LifeCertificateState`, `PensionOwner`, `PensionScenario`, `ownerForStatus`, `viewForScenario`, `mockPensionAdapter`, and `draftPensionGrievance`.
- Consumed by: all pension pages and honesty payloads.

- [ ] **Step 1: Write failing pension behavior tests**

```ts
import { describe, expect, it } from 'vitest';
import { ASHA, PENSION_SCENARIOS } from '../fixtures';
import { draftPensionGrievance } from '../grievance';
import { ownerForStatus } from '../status';

describe('pension demo facts', () => {
  it('uses only masked identifiers', () => {
    expect(ASHA.maskedPpo).toBe('NSK••••2714');
    expect(ASHA.maskedBankAccount).toBe('SBI ••8842');
  });

  it.each([
    ['CURRENT', 'NONE'],
    ['SUBMITTED_PENDING_UPDATE', 'EPFO'],
    ['ACTION_REQUIRED', 'PENSIONER'],
    ['BANK_RETURNED_PAYMENT', 'BANK'],
    ['UNAVAILABLE', 'UNKNOWN'],
  ] as const)('maps %s to %s', (status, owner) => expect(ownerForStatus(status)).toBe(owner));

  it('loads the on-track scenario by default', () => {
    expect(PENSION_SCENARIOS.PENSION_ON_TRACK.owner).toBe('NONE');
  });

  it('drafts a grievance from supplied synthetic facts only', () => {
    const draft = draftPensionGrievance(PENSION_SCENARIOS.PENSION_PAYMENT_MISSING);
    expect(draft).toContain(ASHA.maskedPpo);
    expect(draft).not.toMatch(/Aadhaar|OTP|officer named/i);
  });
});
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- src/features/pension/__tests__/pension.test.ts`

Expected: FAIL because pension modules do not exist.

- [ ] **Step 3: Define pension contracts and canonical fixture**

```ts
export type PensionScenarioId = 'PENSION_ON_TRACK' | 'PENSION_PAYMENT_MISSING';
export type LifeCertificateState = 'CURRENT' | 'SUBMITTED_PENDING_UPDATE' | 'ACTION_REQUIRED' | 'BANK_RETURNED_PAYMENT' | 'UNAVAILABLE';
export type PensionOwner = 'NONE' | 'PENSIONER' | 'BANK' | 'EPFO' | 'UNKNOWN';

export interface PensionPayment {
  id: string;
  period: string;
  amount: number;
  recordedAt: string | null;
  state: 'RECORDED' | 'EXPECTED_MISSING' | 'RETURNED';
}

export interface PensionScenario {
  id: PensionScenarioId;
  pensionerId: 'pensioner_asha';
  lifeCertificateState: LifeCertificateState;
  owner: PensionOwner;
  lastKnownUpdate: string;
  payments: PensionPayment[];
  dataSource: 'SYNTHETIC';
}

export interface PensionView {
  owner: PensionOwner;
  headline: string;
  explanation: string;
  nextPaymentCopy: string;
  actionNeeded: boolean;
  actionHref: '/pensioner/help' | '/pensioner/payments';
}

export interface PensionDemoAdapter {
  getPensionSummary(id: PensionScenarioId): Promise<PensionScenario>;
  getLifeCertificateStatus(id: PensionScenarioId): Promise<PensionScenario>;
  getPaymentTimeline(id: PensionScenarioId): Promise<PensionPayment[]>;
}
```

Use the exact Asha fixture from design spec §11.4. Pin dates in ISO format and label them fixture events, not policy deadlines.

- [ ] **Step 4: Implement deterministic mappings and adapter**

```ts
export const mockPensionAdapter: PensionDemoAdapter = {
  async getPensionSummary(id) { return structuredClone(PENSION_SCENARIOS[id]); },
  async getLifeCertificateStatus(id) { return structuredClone(PENSION_SCENARIOS[id]); },
  async getPaymentTimeline(id) { return structuredClone(PENSION_SCENARIOS[id].payments); },
};
```

Pages convert untrusted query text to a valid `PensionScenarioId` before calling the adapter. Adapter failures render the approved unavailable state and never trigger a guessed status.

- [ ] **Step 5: Run focused and complete tests**

Run: `npm test -- src/features/pension/__tests__/pension.test.ts && npm test`

Expected: pension tests and the existing 32 rules tests pass.

- [ ] **Step 6: Commit Task 4 files**

```bash
git add src/features/pension
git commit -m "feat: add deterministic pension demo domain"
```

### Task 5: Pensioner Hub and Life Certificate Assistance

**Files:**
- Create: `src/features/pension/pension-summary.tsx`
- Create: `src/features/pension/pension.module.css`
- Create: `src/app/pensioner/page.tsx`
- Create: `src/app/pensioner/life-certificate/page.tsx`
- Create: `src/app/pensioner/_components/pension-demo-switch.tsx`
- Modify: `src/features/pension/__tests__/pension.test.ts`

**Interfaces:**
- Consumes: `mockPensionAdapter`, `viewForScenario`, `PublicShell`, and localized messages.
- Produces: `/pensioner` and `/pensioner/life-certificate`.

- [ ] **Step 1: Add failing view-model tests**

```ts
it('gives pending certificate status one clear next action', () => {
  expect(viewForScenario(PENSION_SCENARIOS.PENSION_PAYMENT_MISSING)).toMatchObject({
    owner: 'EPFO',
    actionHref: '/pensioner/help',
    actionNeeded: false,
  });
});

it('never guarantees the next pension date', () => {
  expect(viewForScenario(PENSION_SCENARIOS.PENSION_ON_TRACK).nextPaymentCopy).toMatch(/expected|estimate/i);
});
```

- [ ] **Step 2: Run the focused test and verify the view model fails**

Run: `npm test -- src/features/pension/__tests__/pension.test.ts`

Expected: FAIL until `viewForScenario` exposes the exact fields above.

- [ ] **Step 3: Build the pensioner hub**

Default to `PENSION_ON_TRACK`. Render latest synthetic payment, masked bank, Life Certificate state, last update, owner, one primary action, and links to payment history, certificate help, and assisted service. Put `Synthetic pension demo` next to the first status, not only in the global banner.

- [ ] **Step 4: Build Life Certificate assistance**

Render the four supported status presentations and three official completion channels: Aadhaar face authentication, IPPB doorstep assistance, and in-person assistance. Each external action must state that PF Saathi cannot capture biometrics or complete the process.

- [ ] **Step 5: Add the judge-only scenario switch**

`PensionDemoSwitch` links the normal state to `/pensioner/payments?scenario=missing`; it is labelled `Demo: show missing payment` and is visually secondary. The default pensioner route never opens in a failure state.

- [ ] **Step 6: Run tests and build**

Run: `npm test -- src/features/pension/__tests__/pension.test.ts && npm run build`

Expected: tests pass; build lists `/pensioner` and `/pensioner/life-certificate`.

- [ ] **Step 7: Commit Task 5 files**

```bash
git add src/features/pension src/app/pensioner/page.tsx src/app/pensioner/life-certificate src/app/pensioner/_components/pension-demo-switch.tsx
git commit -m "feat: add accessible pensioner status hub"
```

### Task 6: Missing-Payment Resolution and Assisted Help

**Files:**
- Create: `src/app/pensioner/payments/page.tsx`
- Create: `src/app/pensioner/help/page.tsx`
- Create: `src/app/pensioner/_components/copy-grievance.tsx`
- Modify: `src/features/pension/grievance.ts`
- Modify: `src/features/pension/__tests__/pension.test.ts`

**Interfaces:**
- Consumes: `PensionScenarioId`, `mockPensionAdapter`, and `draftPensionGrievance`.
- Produces: payment timeline, missing-payment branch, copied draft, and official help ladder.

- [ ] **Step 1: Add failing grievance-boundary tests**

```ts
it('uses only facts present in the missing-payment scenario', () => {
  const scenario = PENSION_SCENARIOS.PENSION_PAYMENT_MISSING;
  const draft = draftPensionGrievance(scenario);
  expect(draft).toContain(scenario.lastKnownUpdate.slice(0, 10));
  expect(draft).toContain('NSK••••2714');
  expect(draft).not.toMatch(/guarantee|approved officer|penal interest/i);
});
```

- [ ] **Step 2: Run the pension test and verify it fails**

Run: `npm test -- src/features/pension/__tests__/pension.test.ts`

Expected: FAIL until the draft is limited to approved pension facts.

- [ ] **Step 3: Implement scenario parsing at the page boundary**

```ts
const scenarioId = (await searchParams).scenario === 'missing'
  ? 'PENSION_PAYMENT_MISSING'
  : 'PENSION_ON_TRACK';
```

Type the page prop as `searchParams: Promise<{ scenario?: string }>` for Next.js 16.3.3. The default remains on track; every unrecognized value resolves to on track.

- [ ] **Step 4: Render payment and missing-payment states**

The normal state shows confirmed synthetic events and an estimate label. The missing state shows latest evidence, owner `EPFO`, the explicit unknown boundary, an editable grievance draft, and links to `/pensioner/help` and official support. Do not show an invented resolution date.

- [ ] **Step 5: Add local copy interaction**

`CopyGrievance` owns only textarea state and clipboard behavior. On clipboard failure it keeps the draft visible and shows `Select and copy the text manually` with `role="status"`.

- [ ] **Step 6: Build the help page**

List face authentication, IPPB doorstep assistance, office help, 14470, and grievance guidance in a numbered ladder. Each route distinguishes information from an external official action.

- [ ] **Step 7: Run tests and build**

Run: `npm test -- src/features/pension/__tests__/pension.test.ts && npm run build`

Expected: tests pass; `/pensioner/payments` is built as a dynamic route because it reads `searchParams`; `/pensioner/help` builds successfully.

- [ ] **Step 8: Commit Task 6 files**

```bash
git add src/features/pension/grievance.ts src/features/pension/__tests__/pension.test.ts src/app/pensioner/payments src/app/pensioner/help src/app/pensioner/_components/copy-grievance.tsx
git commit -m "feat: explain missing pension payments"
```

### Task 7: Informational Employer Service Overview

**Files:**
- Create: `src/app/employer/page.tsx`
- Modify: `src/features/service-hub/catalog.ts`
- Modify: `src/features/service-hub/__tests__/filter-services.test.ts`

**Interfaces:**
- Consumes: employer entries from `SERVICES` and `PublicShell`.
- Produces: `/employer` with verified external destinations and no synthetic compliance status.

- [ ] **Step 1: Add failing employer safety tests**

```ts
it('keeps every employer action informational or official-external', () => {
  const employer = SERVICES.filter(item => item.audience === 'EMPLOYER');
  expect(employer.every(item => item.kind !== 'DEMO')).toBe(true);
});

it('uses only verified EPFO hosts for employer actions', () => {
  const hosts = SERVICES.filter(item => item.audience === 'EMPLOYER' && item.kind === 'OFFICIAL_EXTERNAL')
    .map(item => new URL(item.href).hostname);
  expect(hosts.every(host => host.endsWith('epfindia.gov.in'))).toBe(true);
});
```

- [ ] **Step 2: Run the focused test and verify unsafe catalog values fail**

Run: `npm test -- src/features/service-hub/__tests__/filter-services.test.ts`

Expected: FAIL if any employer entry is a demo or uses a non-EPFO host.

- [ ] **Step 3: Build the employer page**

Render a clear informational heading, five task cards, a verified revamped-ECR explanation, and a persistent statement: `PF Saathi does not know your filing, challan, payment, or compliance status.` Every official link includes visible `Official EPFO service` copy before navigation.

- [ ] **Step 4: Run tests and build**

Run: `npm test -- src/features/service-hub/__tests__/filter-services.test.ts && npm run build`

Expected: catalog tests pass and `/employer` is statically prerendered.

- [ ] **Step 5: Commit Task 7 files**

```bash
git add src/app/employer src/features/service-hub/catalog.ts src/features/service-hub/__tests__/filter-services.test.ts
git commit -m "feat: add safe employer service overview"
```

### Task 8: Bounded Multilingual Voice Help

**Files:**
- Create: `src/features/voice/actions.ts`
- Create: `src/features/voice/__tests__/actions.test.ts`
- Create: `src/app/saathi/page.tsx`
- Create: `src/app/saathi/voice-help.tsx`
- Create: `src/app/saathi/voice-help.module.css`

**Interfaces:**
- Produces: `VoiceAction`, `VOICE_ACTIONS`, `actionsForLocale(locale)`, and `/saathi`.
- Consumed by: public HelpRail and voice UI only.

- [ ] **Step 1: Write failing bounded-action tests**

```ts
import { describe, expect, it } from 'vitest';
import { actionsForLocale, VOICE_ACTIONS } from '../actions';

describe('voice actions', () => {
  it.each(['en', 'hi', 'mr'] as const)('has three safe actions in %s', locale => {
    expect(actionsForLocale(locale)).toHaveLength(3);
  });

  it('routes only to internal explanatory pages', () => {
    expect(VOICE_ACTIONS.every(action => action.href.startsWith('/'))).toBe(true);
  });

  it('contains no generated financial answer', () => {
    expect(JSON.stringify(VOICE_ACTIONS)).not.toMatch(/₹|guaranteed|eligible amount/i);
  });
});
```

- [ ] **Step 2: Run the voice test and verify it fails**

Run: `npm test -- src/features/voice/__tests__/actions.test.ts`

Expected: FAIL because the voice action module does not exist.

- [ ] **Step 3: Implement three bounded actions per locale**

Use the approved intents: `Is my claim delayed?`, `Do I need to do anything?`, and `When will I get my money?` Translate each in Hindi and Marathi and map to `/claim/PF-48291`, `/readiness`, or `/pensioner/payments` without embedding an answer.

```ts
export interface VoiceAction {
  id: 'CLAIM_DELAYED' | 'ACTION_NEEDED' | 'MONEY_TIMING';
  locale: Locale;
  label: string;
  matchPhrases: string[];
  href: '/claim/PF-48291' | '/readiness' | '/pensioner/payments';
}
```

- [ ] **Step 4: Implement progressive voice enhancement**

`VoiceHelp` always renders the three buttons and captions. A user-activated `Speak your question` button may instantiate `SpeechRecognition`/`webkitSpeechRecognition` when the browser provides it, with `lang` mapped to `en-IN`, `hi-IN`, or `mr-IN`. Normalize the final transcript and select a bounded action only when its configured phrases match; otherwise announce `I could not match that to a safe action. Choose one below.` Do not transmit or persist audio or transcripts. If recognition is unavailable or denied, keep the same three text actions. If `window.speechSynthesis` exists, a separate `Read this aloud` button speaks the selected localized label.

```ts
const speechLocale = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN' } as const;
const matched = actionsForLocale(locale).find(action =>
  action.matchPhrases.some(phrase => normalize(transcript).includes(normalize(phrase)))
);
```

- [ ] **Step 5: Run tests and build**

Run: `npm test -- src/features/voice/__tests__/actions.test.ts && npm run build`

Expected: tests pass and `/saathi` builds without accessing `window` during server rendering.

- [ ] **Step 6: Commit Task 8 files**

```bash
git add src/features/voice src/app/saathi
git commit -m "feat: add bounded multilingual voice help"
```

### Task 9: Honesty Judge Toggle and Redaction

**Files:**
- Create: `src/features/honesty/payloads.ts`
- Create: `src/features/honesty/__tests__/payloads.test.ts`
- Create: `src/app/honesty/judge-toggle.tsx`
- Modify: `src/app/honesty/page.tsx`

**Interfaces:**
- Consumes: employee and pension fixture facts.
- Produces: `JUDGE_PAYLOADS`, `JudgeToggle`, and provenance-visible `/honesty` states.

- [ ] **Step 1: Write failing redaction tests**

```ts
import { describe, expect, it } from 'vitest';
import { JUDGE_PAYLOADS } from '../payloads';

describe('judge payloads', () => {
  it('labels every payload synthetic or mock', () => {
    expect(JUDGE_PAYLOADS.every(item => ['MOCK', 'SYNTHETIC'].includes(item.input.dataSource))).toBe(true);
  });

  it('contains no unmasked long identifier', () => {
    expect(JSON.stringify(JUDGE_PAYLOADS)).not.toMatch(/\b\d{10,}\b/);
  });

  it('shows provenance for every interpreted output', () => {
    expect(JUDGE_PAYLOADS.every(item => item.factsUsed.length > 0)).toBe(true);
  });
});
```

- [ ] **Step 2: Run the honesty test and verify it fails**

Run: `npm test -- src/features/honesty/__tests__/payloads.test.ts`

Expected: FAIL because the payload module does not exist.

- [ ] **Step 3: Create redacted employee and pension payloads**

Define one employee payload for Rekha's `NAME_MISMATCH` and one pension payload for Asha's `SUBMITTED_PENDING_UPDATE`. Each item contains `input`, `interpretedOutput`, and `factsUsed`; no prompts, full identifiers, secrets, or live model claims.

- [ ] **Step 4: Add the judge toggle**

Render Employee/Pensioner toggle buttons. The selected view shows raw JSON, the bounded human explanation, and `How we know this` facts side by side at desktop and sequentially on mobile. Preserve the existing real-versus-simulated lists and update the back action to the audience homepage.

- [ ] **Step 5: Run tests and build**

Run: `npm test -- src/features/honesty/__tests__/payloads.test.ts && npm run build`

Expected: redaction tests pass and `/honesty` builds.

- [ ] **Step 6: Commit Task 9 files**

```bash
git add src/features/honesty src/app/honesty
git commit -m "feat: expose grounded judge view"
```

### Task 10: Offline Shell, Error States, and Recovery

**Files:**
- Create: `src/app/_components/offline-banner.tsx`
- Create: `src/app/_components/service-worker-register.tsx`
- Create: `src/app/error.tsx`
- Create: `src/app/not-found.tsx`
- Create: `public/sw.js`
- Modify: `src/app/layout.tsx`
- Modify: `src/i18n/messages.ts`
- Modify: `src/i18n/__tests__/messages.test.ts`

**Interfaces:**
- Produces: global offline status, same-origin runtime cache, recoverable error UI, and service-oriented 404.
- Consumed by: root layout and production offline verification.

- [ ] **Step 1: Add failing resilience-copy tests**

```ts
it.each(['en', 'hi', 'mr'] as const)('has offline and unknown-state copy in %s', locale => {
  expect(MESSAGES[locale]['offline.cached']).toBeTruthy();
  expect(MESSAGES[locale]['status.unknown']).toBeTruthy();
  expect(MESSAGES[locale]['action.retry']).toBeTruthy();
});
```

- [ ] **Step 2: Run the message test and verify missing keys fail**

Run: `npm test -- src/i18n/__tests__/messages.test.ts`

Expected: FAIL until all three dictionaries contain the resilience keys.

- [ ] **Step 3: Add global offline and recovery components**

`OfflineBanner` listens to `online` and `offline`, begins with `navigator.onLine` after mount, and renders `role="status"`. `error.tsx` is a Client Component with `reset()` and a Home link. `not-found.tsx` offers Employee, Pensioner, Employer, and Help destinations.

- [ ] **Step 4: Add and register the service worker**

`public/sw.js` uses cache name `pf-saathi-v1`, precaches `/`, `/employee`, `/pensioner`, `/employer`, `/honesty`, and `/saathi`, runtime-caches successful same-origin GET responses, and falls back to cached `/` for failed document requests. It ignores non-GET requests and all cross-origin requests. `ServiceWorkerRegister` registers `/sw.js` only in production and only when supported.

- [ ] **Step 5: Run tests and production build**

Run: `npm test && npm run build`

Expected: all tests pass; error and not-found routes compile; the service worker remains a static public asset.

- [ ] **Step 6: Verify offline behavior in a production server**

Run: `npm start`

Open `/`, `/employee`, and `/pensioner` once, switch DevTools Network to Offline, reload each page, and verify the cached shell plus visible offline message. Restore connectivity and verify the banner clears without a reload.

- [ ] **Step 7: Commit Task 10 files**

```bash
git add src/app/layout.tsx src/app/error.tsx src/app/not-found.tsx src/app/_components/offline-banner.tsx src/app/_components/service-worker-register.tsx src/i18n public/sw.js
git commit -m "feat: add resilient offline service shell"
```

### Task 11: Performance Gate, Accessibility Pass, and Documentation

**Files:**
- Create: `scripts/measure-first-paint.mjs`
- Modify: `package.json`
- Modify: `README.md`
- Modify: `src/app/civic-tokens.css`
- Modify: focused CSS Modules discovered during verification

**Interfaces:**
- Produces: reproducible first-paint report and final evidence for the spec outcomes.
- Consumes: all previous routes and tests.

- [ ] **Step 1: Add the build-artifact measurement script**

```js
import { readFileSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const htmlPath = '.next/server/app/index.html';
if (!existsSync(htmlPath)) throw new Error('Run npm run build before measuring first paint.');
const html = readFileSync(htmlPath, 'utf8');
const refs = [...new Set(html.match(/\/_next\/static\/[^"'\\ ]+/g) ?? [])];
const files = refs.map(ref => `.next${ref.replace('/_next', '')}`).filter(existsSync);
const bytes = gzipSync(html).length + files.reduce((sum, file) => sum + gzipSync(readFileSync(file)).length, 0);
console.log(JSON.stringify({ route: '/', gzipBytes: bytes, targetBytes: 120 * 1024 }, null, 2));
process.exitCode = bytes <= 120 * 1024 ? 0 : 1;
```

Add `"measure:first-paint": "node scripts/measure-first-paint.mjs"` to `package.json`. Do not run `npm install`; this task needs no package-lock change.

- [ ] **Step 2: Run the absolute first-paint gate**

Run: `npm run build && npm run measure:first-paint`

Expected: PASS at or below 122,880 gzip bytes. If Next.js shared runtime alone keeps the absolute total above the target, record both absolute and route-owned totals in README and do not claim the target passed; remove avoidable client boundaries and Lucide imports from the homepage before requesting a spec-budget decision.

- [ ] **Step 3: Run the complete automated suite**

Run: `npm test && npm run build`

Expected: every unit test passes and every planned route appears in the build output.

- [ ] **Step 4: Run accessibility checks at required states**

At 320px, 360px, 390px, tablet, and desktop verify keyboard order, skip link, focus visibility, 44px targets, 200% text zoom, English/Hindi/Marathi overflow, reduced motion, high contrast, caregiver mode, empty search, unknown status, offline, missing payment, and employer external disclosure. Fix only the CSS Module or component that owns each defect.

- [ ] **Step 5: Run the two-interaction usability check**

From `/`, verify each target requires at most two activations:

- Employee → Money Map
- Pensioner → Life Certificate
- Employer → File or revise ECR information

The audience selector counts as the first activation; the selected service counts as the second.

- [ ] **Step 6: Measure the production experience**

Run `npm start`, test the homepage under throttled 2G and 4× CPU slowdown, and record first meaningful render. Verify offline reload after first visit and the complete two-minute employee demo path.

- [ ] **Step 7: Update README with delivered routes and verification commands**

Document `/`, `/employee`, `/pensioner`, `/employer`, `/saathi`, `/honesty`, `npm test`, `npm run build`, and `npm run measure:first-paint`. Keep the independent-prototype safety statement prominent.

- [ ] **Step 8: Review the final diff and commit**

Run: `git diff --check && git status --short`

Expected: no whitespace errors; `package-lock.json` remains unstaged unless separately authorized.

```bash
git add scripts/measure-first-paint.mjs package.json README.md src/app/civic-tokens.css src/app src/features src/i18n public/sw.js
git commit -m "feat: complete PF Saathi service hub"
```

## Final Verification Checklist

- [ ] `npm test` passes all existing and new tests.
- [ ] `npm run build` succeeds with the planned route set.
- [ ] `npm run measure:first-paint` reports the absolute homepage payload honestly.
- [ ] `/` reaches each audience's primary service within two interactions.
- [ ] `/employee` preserves Rekha's Money Map and complete claim demo.
- [ ] `/pensioner` defaults to the on-track Asha fixture.
- [ ] `/pensioner/payments?scenario=missing` shows the deterministic missing-payment branch and factual grievance draft.
- [ ] `/employer` contains no synthetic compliance status and discloses every official destination.
- [ ] `/saathi` provides bounded English, Hindi, and Marathi actions with text fallback.
- [ ] `/honesty` exposes redacted mock input, interpreted output, and provenance.
- [ ] Production offline reload works after first visit.
- [ ] Keyboard, screen reader, 200% zoom, reduced motion, high contrast, and caregiver checks pass.
- [ ] No official EPFO mark, credential request, OTP request, biometric capture, or implied live submission appears.
- [ ] `package-lock.json` is not included in any commit from this plan unless separately authorized.
