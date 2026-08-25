'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { AppShell } from '../../../_components/app-shell';
import { BackLink } from '../../../_components/back-link';

const draft = 'My PF advance claim PF-48291 was submitted on 21 August 2026 and is still unresolved after 20 days. Please review the claim, share any pending requirement, and arrange settlement. Under the EPF Scheme 2026, complete claims should be settled within 20 days. Please also review the applicable 12% penal-interest provision.';

export default function ExplainPage() {
  const [copied, setCopied] = useState(false);
  const copyDraft = async () => {
    await navigator.clipboard?.writeText(draft).catch(() => undefined);
    setCopied(true);
  };
  return <AppShell>
    <section className="journey-hero alert-hero"><BackLink href="/claim/PF-48291" label="Back to tracker" /><p className="eyebrow">You deserve a clear answer</p><h1>Day 21. You can follow up now.</h1><p>A complete claim has a 20-day legal deadline. This is not your fault.</p></section>
    <section className="content flow-content">
      <section className="legal-card"><span>12%</span><div><strong>Penal interest may apply.</strong><p>If the delay is unjustified, it is recoverable from the responsible officer, not from you.</p></div></section>
      <div className="draft-head"><div><p className="eyebrow">Your grievance is ready</p><strong>Clear, factual, editable</strong></div><span className="ai-chip">AI explained</span></div>
      <textarea aria-label="Editable grievance draft" defaultValue={draft} rows={7} />
      <button className="primary-action button-action" type="button" onClick={copyDraft}>{copied ? 'Copied to clipboard' : 'Copy grievance text'} {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}</button>
      <div className="free-warning"><span><Check aria-hidden="true" /></span><p><strong>This is free.</strong> Never pay anyone to do this for you.</p></div>
      <Link className="quiet-link" href="/honesty">See what is real and mocked</Link>
    </section>
  </AppShell>;
}
