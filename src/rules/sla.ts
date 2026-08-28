/**
 * Case B — the statutory clock and the escalation ladder.
 *
 * Members escalate in the wrong order and fire every channel at once, which
 * gets their tickets merged ("You have already lodged a grievance on the
 * similar subject") and, in one documented case, earned a verbal reprimand for
 * raising too many. Sequence and timing are the whole skill and are published
 * nowhere. This module encodes them.
 *
 * Deadlines come from the EPF/EPS/EDLI Schemes 2026, in force 29 June 2026.
 */

/** Auto-settlement target for a fully compliant claim. */
export const AUTO_SETTLE_DAYS = 3;
/** Outer limit, past which penal interest is owed to the member. */
export const STATUTORY_LIMIT_DAYS = 20;
/** Payable to the member, recoverable from the responsible Commissioner's salary. */
export const PENAL_RATE = 0.12;

export function daysSince(from: string, now: Date): number {
  return Math.max(0, Math.floor((now.getTime() - new Date(from).getTime()) / 86_400_000));
}

export type ClockState = 'AUTO_WINDOW' | 'WITHIN_LIMIT' | 'BREACHED';

export function clockState(elapsedDays: number): ClockState {
  if (elapsedDays <= AUTO_SETTLE_DAYS) return 'AUTO_WINDOW';
  if (elapsedDays <= STATUTORY_LIMIT_DAYS) return 'WITHIN_LIMIT';
  return 'BREACHED';
}

/** What the member is owed for delay beyond the outer limit. */
export function penalInterest(amount: number, elapsedDays: number) {
  const overdueDays = Math.max(0, elapsedDays - STATUTORY_LIMIT_DAYS);
  return {
    overdueDays,
    amount: Math.round((amount * PENAL_RATE * overdueDays) / 365),
  };
}

export type RungId = 'wait' | 'ro_email' | 'epfigms' | 'cpgrams' | 'dpg' | 'rti';
export type RungState = 'PASSED' | 'NOW' | 'LOCKED';

export interface Rung {
  id: RungId;
  /** Day this becomes the right move. */
  day: number;
  title: string;
  /** What the member actually does. */
  what: string;
  /** Why this rung and not the next one. */
  why: string;
  state: RungState;
  /** Rungs that produce a copy-paste artefact. */
  hasLetter: boolean;
}

const LADDER: Omit<Rung, 'state'>[] = [
  {
    id: 'wait',
    day: 0,
    title: 'Wait — this is still the normal window',
    what: 'Do nothing yet.',
    why: 'A compliant claim is meant to auto-settle in 3 days. Filing a grievance now only creates a ticket that will be closed as premature.',
    hasLetter: false,
  },
  {
    id: 'ro_email',
    day: 7,
    title: 'Email your Regional Office directly',
    what: 'A plain email to the Regional PF Commissioner naming your claim ID and asking for a status.',
    why: 'This is the step almost nobody takes and it is the one with a documented result — a member emailed their RO, was acknowledged within four hours, and had ₹2.6 lakh credited within a week.',
    hasLetter: true,
  },
  {
    id: 'epfigms',
    day: STATUTORY_LIMIT_DAYS,
    title: 'File on EPFiGMS, citing the breach',
    what: "EPFO's own grievance portal — now with the statutory deadline and the penal interest you are owed stated explicitly.",
    why: 'Before day 20 you are asking for a favour. After day 20 you are citing a breach of the EPF Scheme 2026, and the wording changes accordingly.',
    hasLetter: true,
  },
  {
    id: 'cpgrams',
    day: 30,
    title: 'Escalate to CPGRAMS',
    what: "The central government's grievance portal, which sits above EPFiGMS.",
    why: 'Only once EPFiGMS has had a fair run. Filing both at once gets them merged and closed as duplicates.',
    hasLetter: true,
  },
  {
    id: 'dpg',
    day: 45,
    title: 'Directorate of Public Grievances',
    what: 'The Cabinet Secretariat body that takes cases the ministry has failed to resolve.',
    why: 'The last administrative rung. Reaching it without the earlier ones on record makes your case look thin.',
    hasLetter: true,
  },
  {
    id: 'rti',
    day: 20,
    title: 'File an RTI — runs alongside, not instead',
    what: 'Ten rupees, asking which officer holds your file, what internal notes exist, and why no reason was communicated.',
    why: 'The only lever that reliably produces the actual reason. Grievances get generic closures; an RTI has to be answered specifically.',
    hasLetter: true,
  },
];

/**
 * Marks each rung against the elapsed clock. `NOW` is the highest rung the
 * member has genuinely earned — everything above it stays locked so they do
 * not fire every channel at once.
 */
export function escalationLadder(elapsedDays: number): Rung[] {
  // The RTI is deliberately parallel: it unlocks with the breach and stays
  // available regardless of how far the administrative rungs have gone.
  const sequential = LADDER.filter(r => r.id !== 'rti');
  const highestEarned = sequential.reduce(
    (acc, r) => (elapsedDays >= r.day ? r.id : acc),
    'wait' as RungId
  );

  return LADDER.map(rung => {
    if (rung.id === 'rti') {
      return { ...rung, state: (elapsedDays >= rung.day ? 'NOW' : 'LOCKED') as RungState };
    }
    if (rung.id === highestEarned) return { ...rung, state: 'NOW' as RungState };
    return {
      ...rung,
      state: (elapsedDays >= rung.day ? 'PASSED' : 'LOCKED') as RungState,
    };
  });
}

/** The single next thing to do, for the summary rail. */
export function currentRung(elapsedDays: number): Rung {
  const ladder = escalationLadder(elapsedDays);
  return ladder.find(r => r.state === 'NOW' && r.id !== 'rti') ?? ladder[0];
}
