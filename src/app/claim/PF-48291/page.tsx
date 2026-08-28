'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  RefreshCw,
  Zap,
  ArrowRight,
  ShieldAlert,
  Send,
  Building2,
} from 'lucide-react';
import { AppShell } from '../../_components/app-shell';
import { BackLink } from '../../_components/back-link';
import { DirectionalIcon } from '../../_components/directional-icon';
import { useLanguage } from '../../_components/language-context';

export default function TrackerPage() {
  const { t, language } = useLanguage();
  const [breach, setBreach] = useState(false);

  const stages = [
    {
      title: t.stageReceived,
      time: t.stageReceivedTime,
      desc: t.stageReceivedDesc,
      status: 'complete',
    },
    {
      title: t.stageChecked,
      time: t.stageCheckedTime,
      desc: t.stageCheckedDesc,
      status: 'complete',
    },
    {
      title: t.stageApproved,
      time: breach ? 'Delayed > 20 Days' : t.stageApprovedTime,
      desc: breach ? 'Pending with Field Office without deficiency memo.' : t.stageApprovedDesc,
      status: breach ? 'breach' : 'active',
    },
    {
      title: t.stageSent,
      time: '',
      desc: 'Dispatched directly to your bank account via NPCI.',
      status: 'pending',
    },
    {
      title: t.stageBank,
      time: '',
      desc: 'Available immediately in your verified bank account.',
      status: 'pending',
    },
  ];

  return (
    <AppShell>
      <section className="tracker-hero">
        <BackLink href="/claim/new" label="Back to claim details" />
        <p className="eyebrow">{t.trackerTitle} · PF-48291</p>
        <h1>{t.trackerAmount}</h1>

        <div className={`status-chip ${breach ? 'watching' : ''}`}>
          {breach ? <AlertTriangle className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
          <span>{breach ? t.breachStatus : t.onTrackDay2}</span>
        </div>

        <p className="tracker-date">
          {breach ? t.day21Notice : t.moneyExpectedDate}
        </p>
      </section>

      <section className="content">
        {/* Animated Progress Timeline */}
        <ol className="timeline">
          {stages.map((stage, idx) => {
            const isDone = stage.status === 'complete';
            const isActive = stage.status === 'active';
            const isBreach = stage.status === 'breach';

            return (
              <li
                key={stage.title}
                className={`${isDone ? 'complete' : ''} ${isActive ? 'active' : ''} ${isBreach ? 'breach' : ''}`}
              >
                <span className="timeline-dot">
                  {isDone && <CheckCircle2 className="w-4 h-4 text-white" />}
                  {isActive && <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />}
                  {isBreach && <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
                  {!isDone && !isActive && !isBreach && (idx + 1)}
                </span>
                <div>
                  <strong>{stage.title}</strong>
                  {stage.time && <small>{stage.time}</small>}
                  <p>{stage.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Breach Alert Box (when delay triggered) */}
        {breach ? (
          <section className="breach-card">
            <span><AlertTriangle className="w-5 h-5" /></span>
            <div className="w-full">
              <strong>{language === 'hi' ? '21वां दिन: कानूनी 20 दिन की समय सीमा समाप्त' : language === 'mr' ? '२१ वा दिवस: कायदेशीर २० दिवसांची मुदत संपली' : 'Day 21: Exceeded Statutory 20-Day Limit'}</strong>
              <p>
                {language === 'hi'
                  ? 'ईपीएफ योजना 2026 के अनुसार, आप 12% वार्षिक दंडात्मक ब्याज के साथ तुरंत शिकायत दर्ज कर सकते हैं।'
                  : language === 'mr'
                  ? 'ईपीएफ योजना २०२६ नुसार, तुम्ही १२% दंडात्मक व्याजासह त्वरित तक्रार नोंदवू शकता.'
                  : 'Under EPF Scheme 2026, complete claims must be settled in 20 days. You are legally entitled to 12% penal interest.'}
              </p>
              <Link className="primary-action" href="/claim/PF-48291/explain">
                <span>{t.seeWhatToDo}</span>
                <DirectionalIcon />
              </Link>
            </div>
          </section>
        ) : (
          <>
            <button
              className="demo-clock"
              type="button"
              onClick={() => setBreach(true)}
            >
              <Clock className="w-4 h-4 text-blue-600" />
              <span>{t.jumpToDay21}</span>
              <DirectionalIcon />
            </button>
          </>
        )}

        <p className="home-status">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t.updatedJustNow}</span>
        </p>
      </section>
    </AppShell>
  );
}
