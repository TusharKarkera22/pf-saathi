import Link from 'next/link';
import { BadgeCheck, CircleAlert, LockKeyhole, RefreshCw, ShieldCheck } from 'lucide-react';
import { AppShell } from './_components/app-shell';
import { DirectionalIcon } from './_components/directional-icon';
import { rekha } from './_data/rekha';
import { detectBlockers } from '@/rules/blockers';
import { eligibleMemberBalance, ringFencedAmount } from '@/rules/money';

const rupees = (value: number) => `₹${new Intl.NumberFormat('en-IN').format(value)}`;

export default function MoneyMapPage() {
  const available = eligibleMemberBalance(rekha.balance);
  const locked = ringFencedAmount(rekha.balance, false);
  const blockers = detectBlockers(rekha, new Date('2026-08-21'));
  return <AppShell>
    <section className="money-hero">
      <div className="money-hero-top"><p className="greeting">नमस्कार, Rekha</p><span className="ready-pill"><BadgeCheck aria-hidden="true" />Ready today</span></div>
      <p className="money-label">Available for your next step</p>
      <h1>{rupees(available)}</h1>
      <p className="money-lede">This is the PF money you can use today.</p>
      <div className="money-protection"><span className="protection-icon"><LockKeyhole aria-hidden="true" /></span><div><strong>{rupees(locked)} stays protected</strong><p>It remains in your PF account and keeps earning 8.25%.</p></div></div>
    </section>
    <section className="content home-content">
      <Link href="/readiness" className="blocker-card home-blocker"><span className="alert-icon"><CircleAlert aria-hidden="true" /></span><span className="blocker-copy"><small>One quick check before you start</small><strong>Your bank name needs a match</strong><p>We’ll show you exactly what to do.</p></span><DirectionalIcon /></Link>
      <Link className="primary-action home-primary-action" href="/readiness">See my claim path <DirectionalIcon /></Link>
      <p className="home-status"><RefreshCw aria-hidden="true" />Updated just now</p>
      <section className="trust-card home-trust"><span className="shield"><ShieldCheck aria-hidden="true" /></span><div><strong>Your information stays private</strong><p>PF Saathi never asks for your password or OTP.</p></div></section>
    </section>
  </AppShell>;
}
