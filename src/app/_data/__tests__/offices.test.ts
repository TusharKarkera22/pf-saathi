import { describe, expect, it } from 'vitest';
import { EPFO_OFFICES, EPFO_STATES, mapsUrl, searchOffices } from '../offices';
import { letterFor } from '@/lib/letters';

/**
 * The office data is EPFO's own, so there is nothing to test about its content.
 * What is worth guarding is that a member's office name still resolves to a
 * postable address — because that is what Case B's escalation letters print,
 * and a letter addressed to nowhere fails silently.
 */

const ctx = {
  memberName: 'Rekha Pawar',
  maskedUan: 'XXXXXXXX4821',
  claimId: 'PF-48291',
  form: 'Form 19',
  purpose: 'Final settlement',
  amount: 232500,
  submittedAt: '31 Jul 2026',
  portalStatus: 'Under Process',
  office: 'Pune',
  elapsedDays: 28,
  overdueDays: 8,
  penalAmount: 611,
  today: '28 Aug 2026',
};

describe('EPFO office data', () => {
  it('carries every office EPFO publishes', () => {
    expect(EPFO_OFFICES).toHaveLength(265);
    expect(EPFO_STATES.length).toBe(33);
  });

  it('gives every office something a letter can actually be sent to', () => {
    for (const o of EPFO_OFFICES) {
      expect(o.address.length).toBeGreaterThan(10);
      expect(o.name).not.toBe('');
      const [lat, lng] = o.coords;
      // India's land extent, generously bounded — catches a swapped lat/lng pair.
      expect(lat).toBeGreaterThan(6);
      expect(lat).toBeLessThan(38);
      expect(lng).toBeGreaterThan(68);
      expect(lng).toBeLessThan(98);
    }
  });

  it('ranks an exact city match above a substring match elsewhere', () => {
    const hits = searchOffices('Pune');
    expect(hits[0].city).toBe('Pune');
    expect(hits[0].state).toBe('Maharashtra');
  });

  it('narrows by state', () => {
    const all = searchOffices('');
    const mh = searchOffices('', 'Maharashtra');
    expect(mh.length).toBeGreaterThan(0);
    expect(mh.length).toBeLessThan(all.length);
    expect(mh.every((o) => o.state === 'Maharashtra')).toBe(true);
  });

  it('returns nothing rather than guessing for a town with no office', () => {
    expect(searchOffices('Zzzzville')).toEqual([]);
  });

  it('builds the same Maps link epfo.gov.in uses', () => {
    const o = searchOffices('Pune')[0];
    expect(mapsUrl(o)).toBe(
      `https://www.google.com/maps/search/?api=1&query=${o.coords[0]},${o.coords[1]}`,
    );
  });
});

describe('the RO letter has somewhere to go', () => {
  it('prints a real postal address instead of sending the member back to epfo.gov.in', () => {
    const letter = letterFor('ro_email', ctx);
    expect(letter).not.toBeNull();
    expect(letter!.where).toContain('By post');
    expect(letter!.where).toContain('Pune');
    // The regression this replaced.
    expect(letter!.where).not.toContain('epfo.gov.in');
  });

  it('falls back to the finder rather than inventing an address', () => {
    const letter = letterFor('ro_email', { ...ctx, office: 'Atlantis' });
    expect(letter!.where).toContain('/offices');
  });

  it('warns when the city runs more than one office, instead of quietly picking one', () => {
    // EPFO runs three Regional Offices in Pune. Posting to the wrong one costs weeks.
    expect(searchOffices('Pune').length).toBeGreaterThan(1);
    const letter = letterFor('ro_email', ctx);
    expect(letter!.where).toContain('confirm yours');
  });

  it('states the address flatly when the city has exactly one office', () => {
    const only = EPFO_OFFICES.find((o) => searchOffices(o.city).length === 1)!;
    const letter = letterFor('ro_email', { ...ctx, office: only.city });
    expect(letter!.where).toContain(only.address);
    expect(letter!.where).not.toContain('confirm yours');
  });
});
