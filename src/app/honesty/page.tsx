import Link from 'next/link';
import { AppShell } from '../_components/app-shell';
import { BackLink } from '../_components/back-link';
import { DirectionalIcon } from '../_components/directional-icon';

export default function HonestyPage() {
  return <AppShell>
    <section className="journey-hero"><BackLink href="/" label="Back home" /><p className="eyebrow">Built honestly</p><h1>What you see, clearly explained.</h1><p>PF Saathi is an independent prototype, not an official EPFO service.</p></section>
    <section className="content flow-content">
      <div className="honesty-grid"><section><h2>Works today</h2><ul><li>Eligibility and tax rules</li><li>Claim timing estimates</li><li>Hindi, Marathi, and English design</li><li>Plain-language AI explanations</li></ul></section><section><h2>Safely simulated</h2><ul><li>EPFO records and claim events</li><li>Identity, balances, and bank credit</li><li>Claim submission and grievance filing</li><li>Demo clock and notifications</li></ul></section></div>
      <section className="raw-card"><div><span>Judge view</span><strong>How the experience is grounded</strong></div><pre>{`{\n  "dataSource": "MOCK",\n  "eligibleAmount": 232500,\n  "blocker": "NAME_MISMATCH",\n  "modelRole": "explains, never decides"\n}`}</pre></section>
      <p className="honesty-note">We never ask for an OTP, password, Aadhaar number, PAN, bank account, or live EPFO access.</p>
      <Link className="primary-action" href="/">Back to Rekha’s journey <DirectionalIcon /></Link>
    </section>
  </AppShell>;
}
