import { describe, expect, it } from 'vitest';
import { REJECTION_CODES, decodeRemark, detectRegression, rankOf } from '../reasons';

describe('decoding rejection remarks', () => {
  it('decodes the verbatim strings members actually report', () => {
    expect(decodeRemark('Fathers name differs')?.code).toBe('FATHER_NAME_DIFFERS');
    expect(decodeRemark('PREVIOUS SERVICE JOINING AND LEVING NOT UPDATED')?.code).toBe('EXIT_DATE_MISSING');
    expect(decodeRemark('CLAIM ALREADY SETTLED')?.code).toBe('ALREADY_SETTLED');
    expect(decodeRemark('Insufficient Service – Not Eligible')?.code).toBe('INSUFFICIENT_SERVICE');
    expect(decodeRemark('EPS contribution not available')?.code).toBe('EPS_NOT_AVAILABLE');
  });

  it('is case and padding insensitive, because the portal is inconsistent', () => {
    expect(decodeRemark('  fathers name differs  ')?.code).toBe('FATHER_NAME_DIFFERS');
    expect(decodeRemark('MEMBER HAVING MULTIPLE PF A/C AND SERVICE IS OVERLAPPING')?.code).toBe(
      'SERVICE_OVERLAP'
    );
  });

  it('returns null for a blank remark — the no-reason case needs its own path', () => {
    expect(decodeRemark('')).toBeNull();
    expect(decodeRemark('   ')).toBeNull();
    expect(decodeRemark(null)).toBeNull();
    expect(decodeRemark(undefined)).toBeNull();
    expect(decodeRemark('some remark we have never seen')).toBeNull();
  });

  it('names an owner and a fix for every code', () => {
    for (const code of REJECTION_CODES) {
      expect(['YOU', 'EMPLOYER', 'EPFO']).toContain(code.owner);
      expect(code.plain.en.length).toBeGreaterThan(0);
      expect(code.plain.hi.length).toBeGreaterThan(0);
      expect(code.plain.mr.length).toBeGreaterThan(0);
      expect(code.fix.en.length).toBeGreaterThan(0);
    }
  });

  it('carries EPFO’s own circular where it has ruled the rejection invalid', () => {
    const overlap = decodeRemark('service is overlapping');
    expect(overlap?.owner).toBe('EPFO');
    expect(overlap?.counter?.date).toBe('20 May 2025');
    expect(overlap?.counter?.quote).toContain('should not be considered to be a disqualification');
  });
});

describe('status regression', () => {
  it('ranks the pipeline stages', () => {
    expect(rankOf('Claim Submitted at Portal')).toBe(1);
    expect(rankOf('Under Process')).toBe(2);
    expect(rankOf('Claim Settled')).toBe(6);
    expect(rankOf('Something Else')).toBeNull();
  });

  it('detects a claim moving backwards, as widely reported after the migration', () => {
    const result = detectRegression([
      { status: 'Claim Submitted at Portal', at: '2026-07-06' },
      { status: 'Under Processing', at: '2026-07-12' },
      { status: 'Claim Submitted at Portal', at: '2026-08-24' },
    ]);
    expect(result.regressed).toBe(true);
    expect(result.from?.status).toBe('Under Processing');
    expect(result.to?.status).toBe('Claim Submitted at Portal');
  });

  it('does not treat ordinary forward progress as a regression', () => {
    expect(
      detectRegression([
        { status: 'Claim Submitted at Portal', at: '2026-07-06' },
        { status: 'Under Process', at: '2026-07-12' },
        { status: 'Claim Settled', at: '2026-07-21' },
      ]).regressed
    ).toBe(false);
  });

  it('treats rejection as terminal rather than a backwards move', () => {
    expect(
      detectRegression([
        { status: 'Under Processing', at: '2026-07-12' },
        { status: 'Claim Rejected', at: '2026-08-20' },
      ]).regressed
    ).toBe(false);
  });
});
