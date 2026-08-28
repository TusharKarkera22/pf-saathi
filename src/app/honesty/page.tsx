'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Code, CheckCircle2, Lock } from 'lucide-react';
import { AppShell } from '../_components/app-shell';
import { BackLink } from '../_components/back-link';
import { DirectionalIcon } from '../_components/directional-icon';
import { useLanguage } from '../_components/language-context';

export default function HonestyPage() {
  const { t, language } = useLanguage();

  const inspectionJson = {
    system: 'PF Saathi 2.0',
    statutoryScheme: 'EPF Scheme 2026 / Code on Social Security 2020',
    deterministicRules: {
      engine: 'src/rules/ (Unit Tested with Vitest)',
      totalBalance: 310000,
      eligibleAdvance: 232500,
      ringFencedProtected: 77500,
      annualInterestRate: '8.25%',
      statutoryDeadlineDays: 20,
      penalInterestRate: '12.0% p.a.',
      autoSettlementCeiling: '₹5,00,000 (PIB 2025 Revised)',
    },
    privacyGuarantee: {
      credentialsRequested: 'NONE',
      authMethod: 'Synthetic Demonstration',
      thirdPartyTracking: 'NONE',
    },
    aiRole: 'Translates deterministic outcomes into plain multilingual language; never calculates money or rules.',
  };

  return (
    <AppShell>
      <section className="journey-hero">
        <BackLink href="/" label="Back home" />
        <p className="eyebrow">{language === 'hi' ? 'पूर्ण पारदर्शिता' : language === 'mr' ? 'पूर्ण पारदर्शकता' : 'Built Honestly'}</p>
        <h1>{t.honestyTitle}</h1>
        <p>{t.honestySubtitle}</p>
      </section>

      <section className="content">
        {/* Real vs Simulated Grid */}
        <div className="honesty-grid">
          <div className="honesty-card real">
            <div className="honesty-card-header">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <h2>{t.worksToday}</h2>
            </div>
            <ul className="honesty-bullet-list">
              <li>Deterministic PF balance calculation (100% test coverage)</li>
              <li>Auto-Settlement eligibility &amp; fast-lane timelines (&lt; ₹5L)</li>
              <li>Pre-submission blocker detection (Name &amp; KYC check)</li>
              <li>Statutory 20-day timeline &amp; 12% penal interest rules</li>
              <li>Multilingual Hindi, Marathi &amp; English dictionary</li>
            </ul>
          </div>

          <div className="honesty-card simulated">
            <div className="honesty-card-header">
              <Code className="w-4 h-4 text-blue-600" />
              <h2>{t.safelySimulated}</h2>
            </div>
            <ul className="honesty-bullet-list">
              <li>Synthetic member record (Rekha Pawar, Nashik)</li>
              <li>Simulated 1-tap Joint Declaration name match</li>
              <li>Simulated claim submission &amp; Day 21 delay fast-forward</li>
              <li>No live credentials, OTP, or passwords requested</li>
            </ul>
          </div>
        </div>

        {/* JSON Inspector */}
        <div className="json-inspector-box">
          <div className="json-header">
            <span className="json-badge">
              {t.judgeView}
            </span>
            <span className="json-file-tag">system-audit.json</span>
          </div>
          <pre className="json-pre">
            {JSON.stringify(inspectionJson, null, 2)}
          </pre>
        </div>

        {/* Privacy Card */}
        <div className="privacy-banner">
          <Lock className="w-5 h-5 text-blue-600 shrink-0" />
          <span>
            PF Saathi is an independent public demonstrator. Any live production deployment would connect via consent-based DigiLocker / AA APIs.
          </span>
        </div>

        <Link className="primary-action" href="/">
          <span>{language === 'hi' ? 'मुख्य पृष्ठ पर वापस जाएं' : language === 'mr' ? 'मुख्य पानावर परत जा' : 'Back to Home'}</span>
          <DirectionalIcon />
        </Link>
      </section>
    </AppShell>
  );
}
