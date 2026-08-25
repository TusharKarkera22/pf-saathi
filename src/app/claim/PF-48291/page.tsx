'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AlertCircle, Check, RefreshCw } from 'lucide-react';
import { AppShell } from '../../_components/app-shell';
import { BackLink } from '../../_components/back-link';
import { DirectionalIcon } from '../../_components/directional-icon';

const stages = [
  ['Received', '21 Aug, 11:42 AM', 'Your application reached EPFO.'],
  ['Checked', '21 Aug, 11:43 AM', 'Your bank and eligibility checks passed.'],
  ['Approved', 'In progress', 'A final review is happening. Nothing needed from you.'],
  ['Money sent by EPFO', '', ''],
  ['In your bank', '', ''],
];

export default function TrackerPage() {
  const [breach, setBreach] = useState(false);
  return <AppShell>
    <section className="tracker-hero"><BackLink href="/claim/new" label="Back to claim details" /><p className="eyebrow">Your PF claim</p><h1>₹90,000</h1><div className={`status-chip ${breach ? 'watching' : ''}`}><span>{breach ? <AlertCircle aria-hidden="true" /> : <Check aria-hidden="true" />}</span>{breach ? 'Past the expected window' : 'On track · Day 2'}</div><p className="tracker-date">{breach ? 'Day 21 of your claim' : 'Money expected: Tue 25 Aug'}</p></section>
    <section className="content flow-content tracker-content">
      <ol className="timeline">{stages.map(([title, time, note], index) => <li key={title} className={index < 2 ? 'complete' : index === 2 ? 'active' : ''}><span className="timeline-dot">{index < 2 ? <Check aria-hidden="true" /> : index === 2 ? <RefreshCw aria-hidden="true" /> : null}</span><div><strong>{title}</strong>{time && <small>{time}</small>}{note && <p>{note}</p>}</div></li>)}</ol>
      {breach ? <section className="breach-card"><span><AlertCircle aria-hidden="true" /></span><div><strong>Day 21. Past the legal 20-day deadline.</strong><p>Your grievance is ready. You should never have to pay anyone for help with this.</p><Link href="/claim/PF-48291/explain">See what to do now <DirectionalIcon /></Link></div></section> : <><div className="tracker-actions"><button type="button">What does this mean?</button><button type="button" onClick={() => setBreach(true)}>Something seems wrong</button></div><button className="demo-clock" type="button" onClick={() => setBreach(true)}>Demo: jump to day 21 <DirectionalIcon /></button></>}
      <p className="updated">Last updated 2 min ago <span>·</span> cached</p>
    </section>
  </AppShell>;
}
