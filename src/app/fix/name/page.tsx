'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Sparkles, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { AppShell } from '../../_components/app-shell';
import { BackLink } from '../../_components/back-link';
import { DirectionalIcon } from '../../_components/directional-icon';
import { useLanguage } from '../../_components/language-context';

export default function FixNamePage() {
  const { t, language } = useLanguage();
  const [fixed, setFixed] = useState(false);

  return (
    <AppShell>
      <section className="journey-hero">
        <BackLink href="/readiness" label="Back to record check" />
        <p className="eyebrow">{language === 'hi' ? '1 छोटा सुधार' : language === 'mr' ? '१ छोटी दुरुस्ती' : 'One Simple Fix'}</p>
        <h1>{t.fixTitle}</h1>
        <p>{t.fixSubtitle}</p>
      </section>

      <section className="content">
        {/* Visual Record Matcher Card */}
        <div className="match-card">
          <div className="match-label">
            <span>{t.pfRecord}</span>
            <span className="match-ok flex items-center gap-1">
              <Check className="w-3 h-3" /> {t.matchesAadhaar}
            </span>
          </div>
          <strong>REKHA PAWAR</strong>

          <div className="match-divider" />

          <div className="match-label">
            <span>{t.bankRecord}</span>
            <span className={fixed ? 'match-ok flex items-center gap-1' : 'match-warn'}>
              {fixed ? <><Check className="w-3 h-3" /> {language === 'hi' ? 'मिलान सत्यापित' : language === 'mr' ? 'सत्यापित' : 'Matched'}</> : t.needsMatch}
            </span>
          </div>
          <strong>{fixed ? 'REKHA PAWAR (Self-Declared)' : 'REKHA S PAWAR'}</strong>
        </div>

        {/* Success / Info Reveal */}
        {fixed ? (
          <div className="success-reveal">
            <span><CheckCircle2 className="w-4 h-4" /></span>
            <div>
              <strong>{t.riskReduced}</strong>
              <p>{t.riskReducedDetail}</p>
            </div>
          </div>
        ) : (
          <div className="soft-note">
            <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <p>
              {language === 'hi'
                ? 'वास्तविक सेवा में, ईपीएफओ के 96% नाम सुधार अब ऑनलाइन जॉइंट डिक्लेरेशन से तुरंत हो जाते हैं। यह सुरक्षित डेमो उसी प्रक्रिया को दर्शाता है।'
                : language === 'mr'
                ? 'प्रत्यक्षात, ईपीएफओच्या ९६% दुरुस्त्या आता ऑनलाइन होतात. हे प्रात्यक्षिक तीच प्रक्रिया दाखवते.'
                : 'In live EPFO services, 96% of minor name mismatches can be resolved digitally via Joint Declaration. This demo simulates that instant match.'}
            </p>
          </div>
        )}

        {/* Interactive Action Button */}
        {!fixed ? (
          <button
            className="primary-action"
            type="button"
            onClick={() => setFixed(true)}
          >
            <span>{t.matchDetailsBtn}</span>
            <DirectionalIcon />
          </button>
        ) : (
          <Link className="primary-action" href="/claim/new">
            <span>{t.choosePurposeBtn}</span>
            <DirectionalIcon />
          </Link>
        )}

        <Link className="quiet-link" href="/readiness">
          {t.backToRecord}
        </Link>
      </section>
    </AppShell>
  );
}
