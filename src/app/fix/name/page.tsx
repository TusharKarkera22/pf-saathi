'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { AppShell } from '../../_components/app-shell';
import { BackLink } from '../../_components/back-link';
import { DirectionalIcon } from '../../_components/directional-icon';

export default function FixNamePage() {
  const [fixed, setFixed] = useState(false);
  return <AppShell>
    <section className="journey-hero"><BackLink href="/readiness" label="Back to record check" /><p className="eyebrow">One small fix</p><h1>Your name needs to match</h1><p>It’s common. It’s not your fault. We’ll make the next step clear.</p></section>
    <section className="content flow-content">
      <div className="match-card">
        <div className="match-label"><span>PF record</span><span className="match-ok">Matches Aadhaar</span></div>
        <strong>REKHA PAWAR</strong>
        <div className="match-divider" />
        <div className="match-label"><span>Bank record</span><span className="match-warn">Needs a match</span></div>
        <strong>REKHA S PAWAR</strong>
      </div>
      {fixed ? <div className="success-reveal"><span><Check aria-hidden="true" /></span><div><strong>Rejection risk: HIGH → LOW</strong><p>Your details are ready for this demo claim.</p></div></div> : <div className="soft-note"><span><Sparkles aria-hidden="true" /></span><p>In the real service, you would update the name with your bank or through the PF portal. This safe demo simulates that correction.</p></div>}
      {!fixed ? <button className="primary-action button-action" type="button" onClick={() => setFixed(true)}>Match my details <DirectionalIcon /></button> : <Link className="primary-action" href="/claim/new">Choose why you need money <DirectionalIcon /></Link>}
      <Link className="quiet-link" href="/readiness">Back to my record</Link>
    </section>
  </AppShell>;
}
