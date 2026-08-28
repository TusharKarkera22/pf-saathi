'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Copy,
  FileText,
  Gavel,
  HelpCircle,
  Landmark,
  Undo2,
  User,
  XCircle,
} from 'lucide-react';
import { AppShell } from '../../../_components/app-shell';
import { useLanguage } from '../../../_components/language-context';
import { imran, imranRejectedClaim } from '../../../_data/imran';
import { DEMO_TODAY } from '../../../_data/ramesh';
import { decodeRemark, detectRegression, rankOf } from '@/rules/reasons';
import { daysSince } from '@/rules/sla';
import { rejectionRtiLetter } from '@/lib/letters';

const rupees = (v: number) => `₹${new Intl.NumberFormat('en-IN').format(v)}`;
const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const OWNER_LABEL = {
  YOU: { en: 'You can fix this', hi: 'यह आप ठीक कर सकते हैं', mr: 'हे तुम्ही दुरुस्त करू शकता', icon: User },
  EMPLOYER: { en: 'Your employer must act', hi: 'आपके नियोक्ता को करना होगा', mr: 'तुमच्या नियोक्त्याने करावे लागेल', icon: Building2 },
  EPFO: { en: 'This one is EPFO’s to fix', hi: 'यह ईपीएफओ को ठीक करना है', mr: 'हे ईपीएफओने दुरुस्त करायचे आहे', icon: Landmark },
} as const;

export default function WhyRejectedPage() {
  const { language } = useLanguage();
  const [showRti, setShowRti] = useState(false);
  const [copied, setCopied] = useState(false);

  const claim = imranRejectedClaim;
  const decoded = decodeRemark(claim.remark);
  const regression = detectRegression(claim.history);
  const daysToReject = daysSince(claim.submittedAt, new Date(claim.rejectedAt));

  const rti = rejectionRtiLetter({
    memberName: imran.displayName,
    maskedUan: imran.maskedUan,
    claimId: claim.claimId,
    form: claim.form,
    purpose: claim.purpose,
    amount: claim.amount,
    submittedAt: shortDate(claim.submittedAt),
    rejectedAt: shortDate(claim.rejectedAt),
    portalStatus: 'Claim Rejected',
    office: claim.office,
    elapsedDays: daysToReject,
    overdueDays: 0,
    penalAmount: 0,
    today: shortDate(DEMO_TODAY.toISOString()),
  });

  const copyRti = () => {
    navigator.clipboard?.writeText(`Subject: ${rti.subject}\n\n${rti.body}`).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => setCopied(false)
    );
  };

  const owner = decoded ? OWNER_LABEL[decoded.owner] : null;
  const OwnerIcon = owner?.icon ?? HelpCircle;

  return (
    <AppShell
      hideSidebar
      audioText={
        language === 'hi'
          ? `इमरान जी, आपका ${rupees(claim.amount)} का क्लेम सेवा अवधि ओवरलैप के कारण अस्वीकार हुआ। लेकिन ईपीएफओ ने स्वयं 20 मई 2025 को सभी क्षेत्रीय कार्यालयों को निर्देश दिया था कि केवल ओवरलैप के आधार पर अस्वीकार न करें। यह गलती ईपीएफओ की है, आपकी नहीं।`
          : language === 'mr'
          ? `इमरान, तुमचा ${rupees(claim.amount)} चा क्लेम सेवा ओव्हरलॅपमुळे नाकारला गेला. पण ईपीएफओनेच २० मे २०२५ रोजी सर्व क्षेत्रीय कार्यालयांना केवळ ओव्हरलॅपच्या आधारे नाकारू नये असे निर्देश दिले होते. ही चूक ईपीएफओची आहे, तुमची नाही.`
          : `Imran, your ${rupees(claim.amount)} transfer was rejected for overlapping service. But EPFO's own head office told all Regional Offices on 20 May 2025 to stop rejecting on overlap alone. This one is their error, not yours, and the circular is quoted below.`
      }
    >
      <div className="trail-backlink">
        <Link href="/dashboard">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to my account</span>
        </Link>
      </div>

      <div className="esc-layout">
        <div className="esc-main">
          {/* ---------- what the portal said ---------- */}
          <section className="esc-hero">
            <span className="why-eyebrow">
              <XCircle className="w-3.5 h-3.5" />
              Rejected · {claim.claimId}
            </span>

            <h1 className="esc-title">
              {language === 'hi'
                ? 'आपका क्लेम इसलिए अस्वीकार हुआ।'
                : language === 'mr'
                ? 'तुमचा क्लेम यामुळे नाकारला गेला.'
                : 'Here is what that rejection actually means.'}
            </h1>

            <div className="why-remark">
              <span className="why-remark-label">
                {language === 'hi' ? 'पोर्टल पर लिखा है' : language === 'mr' ? 'पोर्टलवर लिहिले आहे' : 'The portal says, in full'}
              </span>
              <code className="why-remark-value">{claim.remark || '(no reason given)'}</code>
              <span className="why-remark-meta">
                {claim.form} · {rupees(claim.amount)} · rejected {shortDate(claim.rejectedAt)} after{' '}
                {daysToReject} days
              </span>
            </div>
          </section>

          {/* ---------- the regression ---------- */}
          {regression.regressed && regression.from && regression.to && (
            <section className="esc-section">
              <span className="trail-label">Before it was rejected</span>
              <div className="esc-section-head">
                <h2>Your claim moved backwards, and nobody told you</h2>
                <p>
                  It went from <code>{regression.from.status}</code> back to{' '}
                  <code>{regression.to.status}</code> on {shortDate(regression.to.at)}. This is a known
                  behaviour since the CITES 2.01 migration in June 2026 — it is not something you did, and it
                  does not mean your claim was withdrawn.
                </p>
              </div>

              <ol className="why-history">
                {claim.history.map((event, i) => {
                  const rank = rankOf(event.status);
                  const prevRank = i > 0 ? rankOf(claim.history[i - 1].status) : null;
                  const wentBack = rank !== null && prevRank !== null && rank < prevRank;
                  const rejected = event.status.toLowerCase().includes('reject');

                  return (
                    <li
                      key={`${event.status}-${event.at}`}
                      className={`why-event ${wentBack ? 'back' : ''} ${rejected ? 'rejected' : ''}`}
                    >
                      <span className="why-event-dot">
                        {wentBack ? <Undo2 className="w-3.5 h-3.5" /> : rejected ? <XCircle className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span className="why-event-body">
                        <code>{event.status}</code>
                        <span className="why-event-date">{shortDate(event.at)}</span>
                        {wentBack && <span className="why-event-flag">moved backwards</span>}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {/* ---------- decoded, or the no-reason path ---------- */}
          <section className="esc-section">
            <span className="trail-label">In plain language</span>

            {decoded ? (
              <>
                <div className="esc-section-head">
                  <h2>{decoded.plain[language]}</h2>
                </div>

                <div className={`why-owner ${decoded.owner.toLowerCase()}`}>
                  <span className="why-owner-icon">
                    <OwnerIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <strong>{owner?.[language]}</strong>
                    <p>{decoded.fix[language]}</p>
                  </div>
                </div>

                {decoded.counter && (
                  <div className="why-counter">
                    <span className="why-counter-icon">
                      <Gavel className="w-5 h-5" />
                    </span>
                    <div>
                      <strong>EPFO has already ruled this rejection invalid</strong>
                      <p className="why-counter-quote">&ldquo;{decoded.counter.quote}&rdquo;</p>
                      <span className="why-counter-src">
                        {decoded.counter.source} · {decoded.counter.date}
                      </span>
                    </div>
                  </div>
                )}

                {decoded.href && (
                  <Link href={decoded.href} className="trail-btn primary">
                    <span>
                      {language === 'hi' ? 'अभी ठीक करें' : language === 'mr' ? 'आता दुरुस्त करा' : 'Fix this now'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </>
            ) : (
              <div className="esc-section-head">
                <h2>No reason was recorded — so we ask for it formally</h2>
                <p>
                  The portal gave no remark at all. A grievance will usually come back with a generic closure;
                  an RTI has to be answered specifically. The letter below asks the three questions that
                  produce a real answer.
                </p>
              </div>
            )}
          </section>

          {/* ---------- RTI, always available ---------- */}
          <section className="esc-section">
            <span className="trail-label">If you want it on the record</span>
            <div className="esc-section-head">
              <h2>Make EPFO put the reason in writing</h2>
              <p>
                Ten rupees. Grievances get closed with boilerplate; an RTI has to be answered specifically, and
                the reply is admissible if you escalate later.
              </p>
            </div>

            <button type="button" className="esc-rung-toggle" onClick={() => setShowRti(!showRti)} aria-expanded={showRti}>
              <FileText className="w-3.5 h-3.5" />
              <span>{showRti ? 'Hide the RTI' : 'Show the RTI, ready to file'}</span>
            </button>

            {showRti && (
              <div className="esc-letter">
                <div className="esc-letter-meta">
                  <span>
                    <strong>To</strong> {rti.to}
                  </span>
                  <span>
                    <strong>File at</strong> {rti.where}
                  </span>
                  <span>
                    <strong>Subject</strong> {rti.subject}
                  </span>
                </div>
                <div className="esc-letter-head">
                  <span>Your details are already filled in</span>
                  <button type="button" className="trail-copy-btn" onClick={copyRti}>
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="trail-letter-body">{rti.body}</pre>
              </div>
            )}
          </section>
        </div>

        {/* ---------- rail ---------- */}
        <aside className="esc-rail">
          <div className="esc-rail-card now">
            <span className="rail-eyebrow">What to do</span>
            <strong className="esc-rail-next">
              {decoded ? decoded.plain[language] : 'Ask for the reason in writing'}
            </strong>
            {owner && (
              <p>
                <strong>{owner[language]}.</strong> {decoded?.fix[language]}
              </p>
            )}
            {decoded?.href ? (
              <Link className="rail-cta" href={decoded.href}>
                <span>{language === 'hi' ? 'ठीक करें' : language === 'mr' ? 'दुरुस्त करा' : 'Fix it'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <button type="button" className="rail-cta" onClick={() => setShowRti(true)}>
                <span>
                  {language === 'hi' ? 'आरटीआई खोलें' : language === 'mr' ? 'आरटीआय उघडा' : 'Open the RTI'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="esc-rail-card">
            <span className="rail-eyebrow">You are not unusual</span>
            <div className="why-stat">
              <strong>33.8%</strong>
              <span>of final-settlement claims were rejected in FY2022-23 — 24.93 lakh of 73.87 lakh.</span>
            </div>
            <p className="esc-rail-note">
              <HelpCircle className="w-3.5 h-3.5" />A former Central Board of Trustees member described claims
              returned &ldquo;on account of just an alphabet in the name of the member not matching&rdquo;.
            </p>
          </div>
        </aside>
      </div>

      <section className="trail-honesty">
        <FileText className="w-4 h-4 shrink-0" />
        <p>
          Demonstrator built on a synthetic member record. The rejection strings, the status regression, the
          20 May 2025 circular and the rejection rate are real and documented.{' '}
          <Link href="/honesty">See what is real and what is simulated</Link>.
        </p>
      </section>
    </AppShell>
  );
}
