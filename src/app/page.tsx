import Link from 'next/link';
import { AppShell } from './_components/app-shell';
import { rekha } from './_data/rekha';
import { detectBlockers } from '@/rules/blockers';
import { eligibleMemberBalance, pfCorpus, ringFencedAmount } from '@/rules/money';

const rupees = (value: number) => `₹${new Intl.NumberFormat('en-IN').format(value)}`;

export default function MoneyMapPage() {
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
      <Link href="/readiness" className="blocker-card"><span className="alert-icon">!</span><span><strong>{blockers.length} thing will block your claim</strong><small>Your bank name doesn&apos;t match</small></span><span className="arrow">↗</span></Link>
      <Link className="primary-action" href="/readiness">I need money from my PF <span>↗</span></Link>
      <p className="updated">Updated 2 min ago <span>·</span> <button type="button" aria-label="Ask by voice">◉</button></p>
      <section className="trust-card"><span className="shield">✓</span><div><strong>Your information stays private</strong><p>This prototype never asks for your password or OTP.</p></div></section>
    </section>
  </AppShell>;
}
