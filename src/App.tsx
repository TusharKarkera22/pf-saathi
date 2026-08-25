import { Link, Route, Routes } from 'react-router-dom';
import type { Member } from './types';
import { detectBlockers } from './rules/blockers';
import { eligibleMemberBalance, pfCorpus, ringFencedAmount } from './rules/money';

const rekha: Member = {
  maskedUan: '1002 •••• 4821', displayName: 'Rekha Pawar', preferredLanguage: 'mr', mobileVerified: true,
  dateOfBirth: '1992-04-12', balance: { employeeShare: 150000, employerShare: 140000, interestAccrued: 20000, epsBalance: 38000, lastUpdated: '2026-08-21T10:00:00.000Z' },
  kyc: [
    { type: 'AADHAAR', status: 'VERIFIED', maskedValue: '••••1001', employerApproved: true, lastUpdated: '2026-08-20' },
    { type: 'PAN', status: 'VERIFIED', maskedValue: '••••P123K', employerApproved: true, lastUpdated: '2026-08-20' },
    { type: 'BANK', status: 'VERIFIED', maskedValue: '••••4321', employerApproved: true, lastUpdated: '2026-08-20' },
  ],
  employments: [{ employerName: 'Sundar Auto Ltd', memberId: 'M-110', dateOfJoining: '2017-08-01', dateOfExit: null, isCurrent: true, transferStatus: 'COMPLETE' }],
  identityStrings: { nameOnEpfo: 'REKHA PAWAR', nameOnAadhaar: 'REKHA PAWAR', nameOnBank: 'REKHA S PAWAR', nameOnPan: 'REKHA PAWAR', dobOnEpfo: '1992-04-12', dobOnAadhaar: '1992-04-12' },
  panSeeded: true, uanCount: 1, totalServiceMonths: 108, monthsUnemployed: 0,
};

const rupees = (value: number) => `₹${new Intl.NumberFormat('en-IN').format(value)}`;

function AppShell({ children }: { children: React.ReactNode }) {
  return <main className="app-shell">
    <div className="demo-banner"><span className="demo-dot" />Demo data — not connected to EPFO <span aria-hidden>⌄</span></div>
    <header className="topbar"><Link className="brand" to="/"><span>PF</span> Saathi</Link><button className="language" type="button">मराठी <span>⌄</span></button></header>
    {children}
  </main>;
}

function Home() {
  const available = eligibleMemberBalance(rekha.balance);
  const locked = ringFencedAmount(rekha.balance, false);
  const blockers = detectBlockers(rekha, new Date('2026-08-21'));
  return <AppShell>
    <section className="hero">
      <p className="eyebrow">नमस्कार, Rekha</p>
      <h1>You can withdraw today</h1>
      <p className="amount">{rupees(available)}</p>
      <div className="money-bar" aria-label={`${rupees(available)} available and ${rupees(locked)} locked`}><span style={{ width: `${(available / pfCorpus(rekha.balance)) * 100}%` }} /></div>
      <div className="money-key"><span>Available <strong>{rupees(available)}</strong></span><span className="locked">⌁ Locked {rupees(locked)}</span></div>
      <p className="lock-note"><span>⌁</span> This 25% stays in your account and keeps earning 8.25%.</p>
    </section>
    <section className="content">
      <Link to="/readiness" className="blocker-card">
        <span className="alert-icon">!</span>
        <span><strong>{blockers.length} thing will block your claim</strong><small>Your bank name doesn't match</small></span>
        <span className="arrow">↗</span>
      </Link>
      <Link className="primary-action" to="/readiness">I need money from my PF <span>↗</span></Link>
      <p className="updated">Updated 2 min ago <span>·</span> <button type="button" aria-label="Ask by voice">◉</button></p>
      <section className="trust-card"><span className="shield">✓</span><div><strong>Your information stays private</strong><p>This prototype never asks for your password or OTP.</p></div></section>
    </section>
  </AppShell>;
}

const displayFor = (code: string) => ({
  NAME_MISMATCH: { title: "Bank name doesn't match", detail: 'EPFO says REKHA PAWAR · Bank says REKHA S PAWAR', action: 'Fix in 2 taps', kind: 'bad' },
  AADHAAR_NOT_LINKED: { title: 'Aadhaar needs to be linked', detail: 'A quick update is needed.', action: 'Fix now', kind: 'bad' },
  BANK_UNVERIFIED: { title: 'Bank account needs verification', detail: 'Your bank needs to confirm this.', action: 'Check bank', kind: 'bad' },
  EXIT_DATE_MISSING: { title: 'Exit date is missing', detail: 'Your employer needs to update it.', action: 'Message employer', kind: 'bad' },
}[code]);

function Readiness() {
  const blockers = detectBlockers(rekha, new Date('2026-08-21'));
  const goodRows = ['Aadhaar linked and verified', 'PAN linked', 'One PF number, no duplicates', '9 years of service'];
  return <AppShell>
    <section className="readiness-head"><Link to="/" aria-label="Go back">←</Link><div><p className="eyebrow">Before you apply</p><h1>Your record check</h1></div></section>
    <section className="content readiness-content">
      <p className="helper">We check the common things that can pause your money.</p>
      <div className="risk-pill"><span>!</span> Rejection risk: <strong>HIGH</strong></div>
      <div className="check-list">
        {goodRows.slice(0, 2).map(row => <div className="check-row good" key={row}><span>✓</span><p>{row}</p></div>)}
        {blockers.map(item => { const display = displayFor(item.code); return display && <article className="check-row issue" key={item.code}><span>!</span><div><p>{display.title}</p><small className="owner">BLOCKING · {item.owner === 'MEMBER' ? 'Your fix' : `${item.owner}'s job`}</small><em>{display.detail}</em><button type="button">{display.action} <b>↗</b></button></div></article>; })}
        {goodRows.slice(2).map(row => <div className="check-row good" key={row}><span>✓</span><p>{row}</p></div>)}
      </div>
      <Link className="primary-action" to="/">Fix now <span>↗</span></Link>
    </section>
  </AppShell>;
}

export default function App() {
  return <Routes><Route path="/" element={<Home />} /><Route path="/readiness" element={<Readiness />} /></Routes>;
}
