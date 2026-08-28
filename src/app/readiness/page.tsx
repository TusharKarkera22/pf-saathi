'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, CheckCircle2, ArrowRight, ShieldAlert } from 'lucide-react';
import { AppShell } from '../_components/app-shell';
import { BackLink } from '../_components/back-link';
import { DirectionalIcon } from '../_components/directional-icon';
import { useLanguage } from '../_components/language-context';
import { rekha } from '../_data/rekha';
import { detectBlockers } from '@/rules/blockers';

export default function ReadinessPage() {
  const { t, language } = useLanguage();
  const blockers = detectBlockers(rekha, new Date('2026-08-21'));
  const hasBlocker = blockers.length > 0;

  const displayFor = (code: string) => {
    switch (code) {
      case 'NAME_MISMATCH':
        return {
          title: t.nameMismatchTitle,
          detail: t.nameMismatchDetail,
          action: t.fixInTwoTaps,
        };
      default:
        return {
          title: 'Profile mismatch detected',
          detail: 'A clerical update is needed in your EPFO profile.',
          action: 'Fix now',
        };
    }
  };

  return (
    <AppShell>
      <section className="journey-hero">
        <BackLink href="/" label="Back home" />
        <p className="eyebrow">{language === 'hi' ? 'आवेदन से पूर्व' : language === 'mr' ? 'अर्जापूर्वी' : 'Before you apply'}</p>
        <h1>{t.readinessTitle}</h1>
        <p>{t.readinessSubtitle}</p>
      </section>

      <section className="content">
        {/* Risk Meter */}
        <div className={`risk-pill ${hasBlocker ? 'high' : 'low'}`}>
          <ShieldAlert className="w-4 h-4" />
          <span>{hasBlocker ? t.riskHigh : t.riskLow}</span>
        </div>

        {/* 5-Point Verification Checklist */}
        <div className="check-list">
          {/* Item 1: Aadhaar */}
          <div className="check-row good">
            <span><CheckCircle2 className="w-4 h-4" /></span>
            <p>{t.checkAadhaar}</p>
          </div>

          {/* Item 2: PAN */}
          <div className="check-row good">
            <span><CheckCircle2 className="w-4 h-4" /></span>
            <p>{t.checkPan}</p>
          </div>

          {/* Item 3: Detected Blockers (if any) */}
          {blockers.map(item => {
            const display = displayFor(item.code);
            return (
              <article className="check-row issue" key={item.code}>
                <span><AlertTriangle className="w-4 h-4" /></span>
                <div className="w-full">
                  <p>{display.title}</p>
                  <small className="owner">
                    {language === 'hi' ? 'रुकावट · आपका 1-टैप सुधार' : language === 'mr' ? 'अडचण · तुमची १-टॅप दुरुस्ती' : 'BLOCKING ISSUE · Member Self-Resolution'}
                  </small>
                  <em>{display.detail}</em>
                  <Link className="text-action" href="/fix/name">
                    <span>{display.action}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}

          {/* Item 4: Continuous Service */}
          <div className="check-row good">
            <span><CheckCircle2 className="w-4 h-4" /></span>
            <p>{t.checkTenure}</p>
          </div>

          {/* Item 5: UAN Active */}
          <div className="check-row good">
            <span><CheckCircle2 className="w-4 h-4" /></span>
            <p>{t.checkUan}</p>
          </div>
        </div>

        {/* Primary CTA */}
        {hasBlocker ? (
          <Link className="primary-action" href="/fix/name">
            <span>{t.fixThisNow}</span>
            <DirectionalIcon />
          </Link>
        ) : (
          <Link className="primary-action" href="/claim/new">
            <span>{language === 'hi' ? 'नया क्लेम शुरू करें' : language === 'mr' ? 'नवीन क्लेम सुरू करा' : 'Start My Claim'}</span>
            <DirectionalIcon />
          </Link>
        )}
      </section>
    </AppShell>
  );
}
