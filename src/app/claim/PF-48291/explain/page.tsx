'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Copy,
  Scale,
  ShieldCheck,
  ExternalLink,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';
import { AppShell } from '../../../_components/app-shell';
import { BackLink } from '../../../_components/back-link';
import { useLanguage } from '../../../_components/language-context';

export default function ExplainPage() {
  const { t, language } = useLanguage();
  const [copied, setCopied] = useState(false);

  const grievanceDraft = t.grievanceDraftText;

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(grievanceDraft);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(true);
    }
  };

  return (
    <AppShell>
      <section className="journey-hero alert-hero">
        <BackLink href="/claim/PF-48291" label="Back to tracker" />
        <p className="eyebrow">{language === 'hi' ? 'नागरिक अधिकार व समाधान' : language === 'mr' ? 'नागरिक हक्क व उपाय' : 'Statutory Rights & Escalation'}</p>
        <h1>{t.explainTitle}</h1>
        <p>{t.explainSubtitle}</p>
      </section>

      <section className="content">
        {/* Statutory 12% Penal Interest Card */}
        <section className="legal-card">
          <span>12%</span>
          <div>
            <strong>{t.penalInterestTitle}</strong>
            <p>{t.penalInterestDesc}</p>
          </div>
        </section>

        {/* Grievance Draft Box */}
        <div className="draft-head">
          <div>
            <p className="eyebrow">{t.grievanceReady}</p>
            <strong className="text-slate-900 text-sm">{language === 'hi' ? 'तथ्यात्मक, स्पष्ट व संपादन योग्य' : language === 'mr' ? 'स्पष्ट, अचूक व संपादन करण्यायोग्य' : 'Factual, Plain Language & Editable'}</strong>
          </div>
          <span className="ai-chip flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> {language === 'hi' ? 'एआई सहायता' : language === 'mr' ? 'एआय मदत' : 'AI Drafted'}
          </span>
        </div>

        <textarea
          aria-label="Editable grievance draft"
          className="grievance-textarea"
          defaultValue={grievanceDraft}
          rows={6}
        />

        <button
          className="primary-action"
          type="button"
          onClick={copyDraft}
        >
          <span>{copied ? t.copied : t.copyGrievance}</span>
          {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
        </button>

        {/* Direct Link to Official EPFiGMS */}
        <a
          href="https://epfigms.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-action-btn"
        >
          <span>{language === 'hi' ? 'आधिकारिक EPFiGMS पोर्टल पर शिकायत दर्ज करें' : language === 'mr' ? 'अधिकृत EPFiGMS पोर्टलवर तक्रार नोंदवा' : 'File on Official EPFiGMS Portal'}</span>
          <ExternalLink className="w-4 h-4 text-slate-500" />
        </a>

        {/* Free Assistance Notice */}
        <div className="free-warning">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <p>
            <strong>{t.freeServiceNotice}</strong>
          </p>
        </div>

        <Link className="quiet-link" href="/honesty">
          {language === 'hi' ? 'पारदर्शिता व नियम विवरण देखें' : language === 'mr' ? 'पारदर्शकता व नियम तपशील पहा' : 'See what is real and safely simulated'}
        </Link>
      </section>
    </AppShell>
  );
}
