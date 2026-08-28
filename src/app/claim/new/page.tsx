'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Stethoscope,
  Home,
  AlertCircle,
  GraduationCap,
  Sparkles,
  Zap,
  CheckCircle2,
  LockKeyhole,
} from 'lucide-react';
import { AppShell } from '../../_components/app-shell';
import { BackLink } from '../../_components/back-link';
import { DirectionalIcon } from '../../_components/directional-icon';
import { useLanguage } from '../../_components/language-context';

export default function NewClaimPage() {
  const { t, language } = useLanguage();
  const [purpose, setPurpose] = useState('hospital');
  const [amount, setAmount] = useState(90_000);

  const purposes = useMemo(
    () => [
      {
        id: 'hospital',
        icon: Stethoscope,
        title: t.purposeMedical,
        detail: t.purposeMedicalDesc,
      },
      {
        id: 'house',
        icon: Home,
        title: t.purposeHouse,
        detail: t.purposeHouseDesc,
      },
      {
        id: 'urgent',
        icon: AlertCircle,
        title: t.purposeUrgent,
        detail: t.purposeUrgentDesc,
      },
      {
        id: 'education',
        icon: GraduationCap,
        title: t.purposeEducation,
        detail: t.purposeEducationDesc,
      },
    ],
    [t]
  );

  const selected = useMemo(() => purposes.find(p => p.id === purpose) || purposes[0], [purposes, purpose]);

  const formatRupees = (n: number) => `₹${new Intl.NumberFormat('en-IN').format(n)}`;

  const totalAvailable = 232500;
  const remainingProtected = 310000 - amount;

  return (
    <AppShell>
      <section className="journey-hero">
        <BackLink href="/fix/name" label="Back to correction" />
        <p className="eyebrow">{language === 'hi' ? 'आपका पैसा, आपकी आवश्यकता' : language === 'mr' ? 'तुमचे पैसे, तुमचे कारण' : 'Your money, your reason'}</p>
        <h1>{t.purposeTitle}</h1>
        <p>{t.purposeSubtitle}</p>
      </section>

      <section className="content">
        {/* Purpose Cards Grid */}
        <div className="purpose-grid">
          {purposes.map(item => {
            const Icon = item.icon;
            const isSelected = purpose === item.id;
            return (
              <button
                type="button"
                key={item.id}
                className={`purpose-card ${isSelected ? 'selected' : ''}`}
                onClick={() => setPurpose(item.id)}
              >
                <div className="purpose-icon">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="purpose-copy">
                  <strong>{item.title}</strong>
                  <small>{item.detail}</small>
                </div>
                {isSelected && <CheckCircle2 className="w-5 h-5 text-blue-600 ml-auto shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Amount Slider Panel */}
        <div className="amount-panel">
          <div className="amount-panel-top">
            <span>{t.howMuchNeed}</span>
            <strong>{formatRupees(amount)}</strong>
          </div>
          <input
            aria-label="Claim amount selector"
            type="range"
            min="10000"
            max={totalAvailable}
            step="1000"
            value={amount}
            onChange={e => setAmount(Number(e.target.value))}
          />
          <div className="range-scale">
            <span>₹10,000 (Min)</span>
            <span>{formatRupees(totalAvailable)} (Max Available)</span>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span className="flex items-center gap-1">
              <LockKeyhole className="w-3.5 h-3.5 text-emerald-600" />
              {language === 'hi' ? 'खाते में सुरक्षित रहेगा:' : language === 'mr' ? 'खात्यात सुरक्षित राहील:' : 'Remaining Protected in PF:'}
            </span>
            <strong className="text-slate-900 font-bold">{formatRupees(remainingProtected)} (earning 8.25%)</strong>
          </div>
        </div>

        {/* Fast Lane ETA Card */}
        <div className="eta-card">
          <div className="eta-spark">
            <Zap className="w-5 h-5 text-black" />
          </div>
          <div>
            <strong>{t.fastLaneNotice}</strong>
            <span>{t.fastLaneExpect}</span>
          </div>
        </div>

        {/* Primary CTA */}
        <Link className="primary-action" href="/claim/PF-48291">
          <span>{t.continueWithAmount} {formatRupees(amount)}</span>
          <DirectionalIcon />
        </Link>
      </section>
    </AppShell>
  );
}
