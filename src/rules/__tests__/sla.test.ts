import { describe, expect, it } from 'vitest';
import {
  clockState,
  currentRung,
  daysSince,
  escalationLadder,
  penalInterest,
  STATUTORY_LIMIT_DAYS,
} from '../sla';

const now = new Date('2026-08-28T09:00:00.000Z');

describe('statutory clock', () => {
  it('separates the auto-settlement window from the limit and the breach', () => {
    expect(clockState(0)).toBe('AUTO_WINDOW');
    expect(clockState(3)).toBe('AUTO_WINDOW');
    expect(clockState(4)).toBe('WITHIN_LIMIT');
    expect(clockState(20)).toBe('WITHIN_LIMIT');
    expect(clockState(21)).toBe('BREACHED');
  });

  it('counts elapsed days from submission', () => {
    expect(daysSince('2026-07-03', now)).toBe(56);
    expect(daysSince('2026-08-28', now)).toBe(0);
  });
});

describe('penal interest', () => {
  it('pays nothing inside the limit and accrues only on the overrun', () => {
    expect(penalInterest(85_000, 20)).toEqual({ overdueDays: 0, amount: 0 });
    // 85000 * 12% * 36/365
    expect(penalInterest(85_000, 56)).toEqual({ overdueDays: 36, amount: 1006 });
  });
});

describe('escalation ladder', () => {
  it('keeps everything locked on day one except the instruction to wait', () => {
    const ladder = escalationLadder(1);
    expect(ladder.find(r => r.id === 'wait')?.state).toBe('NOW');
    expect(ladder.find(r => r.id === 'ro_email')?.state).toBe('LOCKED');
    expect(ladder.find(r => r.id === 'epfigms')?.state).toBe('LOCKED');
    expect(ladder.find(r => r.id === 'rti')?.state).toBe('LOCKED');
  });

  it('unlocks exactly one administrative rung at a time', () => {
    const nowRungs = (d: number) =>
      escalationLadder(d).filter(r => r.state === 'NOW' && r.id !== 'rti');
    for (const d of [0, 7, 20, 30, 45, 90]) {
      expect(nowRungs(d)).toHaveLength(1);
    }
    expect(currentRung(7).id).toBe('ro_email');
    expect(currentRung(20).id).toBe('epfigms');
    expect(currentRung(30).id).toBe('cpgrams');
    expect(currentRung(45).id).toBe('dpg');
  });

  it('marks earlier rungs passed rather than hiding them', () => {
    const ladder = escalationLadder(30);
    expect(ladder.find(r => r.id === 'wait')?.state).toBe('PASSED');
    expect(ladder.find(r => r.id === 'ro_email')?.state).toBe('PASSED');
    expect(ladder.find(r => r.id === 'cpgrams')?.state).toBe('NOW');
    expect(ladder.find(r => r.id === 'dpg')?.state).toBe('LOCKED');
  });

  it('runs the RTI in parallel, unlocked by the breach and never superseded', () => {
    expect(escalationLadder(19).find(r => r.id === 'rti')?.state).toBe('LOCKED');
    // Still NOW at day 90, long after the administrative rungs have moved on.
    expect(escalationLadder(STATUTORY_LIMIT_DAYS).find(r => r.id === 'rti')?.state).toBe('NOW');
    expect(escalationLadder(90).find(r => r.id === 'rti')?.state).toBe('NOW');
  });
});
