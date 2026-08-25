import Link from 'next/link';
import { AlertCircle, Check } from 'lucide-react';
import { AppShell } from '../_components/app-shell';
import { BackLink } from '../_components/back-link';
import { DirectionalIcon } from '../_components/directional-icon';
import { rekha } from '../_data/rekha';
import { detectBlockers } from '@/rules/blockers';

const displayFor = (code: string) => ({
  NAME_MISMATCH: { title: "Bank name doesn't match", detail: 'EPFO says REKHA PAWAR · Bank says REKHA S PAWAR', action: 'Fix in 2 taps' },
  AADHAAR_NOT_LINKED: { title: 'Aadhaar needs to be linked', detail: 'A quick update is needed.', action: 'Fix now' },
  BANK_UNVERIFIED: { title: 'Bank account needs verification', detail: 'Your bank needs to confirm this.', action: 'Check bank' },
  EXIT_DATE_MISSING: { title: 'Exit date is missing', detail: 'Your employer needs to update it.', action: 'Message employer' },
}[code]);

export default function ReadinessPage() {
  const blockers = detectBlockers(rekha, new Date('2026-08-21'));
  const goodRows = ['Aadhaar linked and verified', 'PAN linked', 'One PF number, no duplicates', '9 years of service'];
  return <AppShell>
    <section className="journey-hero readiness-hero"><BackLink href="/" /><p className="eyebrow">Before you apply</p><h1>Your record check</h1><p>We check the common things that can pause your money.</p></section>
    <section className="content readiness-content">
      <div className="risk-pill"><span><AlertCircle aria-hidden="true" /></span> Rejection risk: <strong>HIGH</strong></div>
      <div className="check-list">
        {goodRows.slice(0, 2).map(row => <div className="check-row good" key={row}><span><Check aria-hidden="true" /></span><p>{row}</p></div>)}
        {blockers.map(item => { const display = displayFor(item.code); return display && <article className="check-row issue" key={item.code}><span><AlertCircle aria-hidden="true" /></span><div><p>{display.title}</p><small className="owner">BLOCKING · {item.owner === 'MEMBER' ? 'Your fix' : `${item.owner}'s job`}</small><em>{display.detail}</em><Link className="text-action" href="/fix/name">{display.action} <DirectionalIcon /></Link></div></article>; })}
        {goodRows.slice(2).map(row => <div className="check-row good" key={row}><span><Check aria-hidden="true" /></span><p>{row}</p></div>)}
      </div>
      <Link className="primary-action" href="/fix/name">Fix this now <DirectionalIcon /></Link>
    </section>
  </AppShell>;
}
