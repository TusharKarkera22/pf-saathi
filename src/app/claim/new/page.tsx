'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CircleAlert, House, Sparkles, Stethoscope } from 'lucide-react';
import { AppShell } from '../../_components/app-shell';
import { BackLink } from '../../_components/back-link';
import { DirectionalIcon } from '../../_components/directional-icon';

const purposes = [
  { id: 'hospital', icon: Stethoscope, title: 'Hospital or medical', detail: 'For treatment for you or your family' },
  { id: 'house', icon: House, title: 'House', detail: 'Buying, building, repairing, or a home loan' },
  { id: 'urgent', icon: CircleAlert, title: 'Something urgent came up', detail: 'No reason needed. No documents needed.' },
];

const formatMoney = (amount: number) => `₹${new Intl.NumberFormat('en-IN').format(amount)}`;

export default function NewClaimPage() {
  const [purpose, setPurpose] = useState('hospital');
  const [amount, setAmount] = useState(90_000);
  const selected = useMemo(() => purposes.find(item => item.id === purpose)!, [purpose]);
  return <AppShell>
    <section className="journey-hero"><BackLink href="/fix/name" label="Back to correction" /><p className="eyebrow">Your money, your reason</p><h1>What do you need it for?</h1><p>Choose the everyday words that make sense to you.</p></section>
    <section className="content flow-content">
      <div className="purpose-grid">{purposes.map(item => { const Icon = item.icon; return <button type="button" key={item.id} className={`purpose-card ${purpose === item.id ? 'selected' : ''}`} onClick={() => setPurpose(item.id)}><span className="purpose-icon"><Icon aria-hidden="true" /></span><strong>{item.title}</strong><small>{item.detail}</small></button>; })}</div>
      <section className="amount-panel"><div className="amount-panel-top"><span>How much do you need?</span><strong>{formatMoney(amount)}</strong></div><input aria-label="Claim amount" type="range" min="10000" max="232500" step="500" value={amount} onChange={event => setAmount(Number(event.target.value))} /><div className="range-scale"><span>₹10,000</span><span>Up to ₹2,32,500</span></div></section>
      <section className="eta-card"><span className="eta-spark"><Sparkles aria-hidden="true" /></span><div><p><strong>{formatMoney(amount)} → fast lane</strong></p><span>Expect your money by Tue 25 Aug.</span></div><DirectionalIcon /></section>
      <p className="selection-line">You chose <strong>{selected.title.toLowerCase()}</strong>. We’ll show the amount and expected timing before anything is sent.</p>
      <Link className="primary-action" href="/claim/PF-48291">Continue with {formatMoney(amount)} <DirectionalIcon /></Link>
    </section>
  </AppShell>;
}
