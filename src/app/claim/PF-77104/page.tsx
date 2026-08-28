'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Landmark,
  Mail,
  RefreshCw,
  Scale,
  ShieldCheck,
  Undo2,
  XCircle,
} from 'lucide-react';
import { AppShell } from '../../_components/app-shell';
import { RealPost } from '../../_components/real-post';
import { useLanguage } from '../../_components/language-context';
import { ramesh, rameshTrail, DEMO_TODAY } from '../../_data/ramesh';
import {
  daysBetween,
  nextLever,
  paymentLegs,
  penalInterest,
  rankedCauses,
  STATUTORY_LIMIT_DAYS,
  trailVerdict,
} from '@/rules/payment';

const rupees = (v: number) => `₹${new Intl.NumberFormat('en-IN').format(v)}`;

const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function MoneyTrailPage() {
  const { language } = useLanguage();
  const [copied, setCopied] = useState<string | null>(null);

  const trail = rameshTrail;
  const legs = paymentLegs(trail);
  const verdict = trailVerdict(trail, DEMO_TODAY);
  const causes = rankedCauses(trail);
  const penalty = penalInterest(trail, DEMO_TODAY);
  const lever = nextLever(trail, DEMO_TODAY);
  const daysSinceSettled = trail.approvedAt ? daysBetween(trail.approvedAt, DEMO_TODAY) : 0;

  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).then(
      () => {
        setCopied(key);
        setTimeout(() => setCopied(null), 2000);
      },
      () => setCopied(null)
    );
  };

  const roEmail = `To: Regional PF Commissioner, Pune
Subject: Claim ${trail.claimId} shows Settled since ${shortDate(trail.approvedAt!)} — amount not credited (UAN ${ramesh.maskedUan})

Respected Sir/Madam,

My claim ${trail.claimId} (${trail.form}, ${rupees(trail.amount)}) shows the status "${trail.portalStatus}" on the member portal since ${shortDate(trail.approvedAt!)}. The amount has not been credited to my bank account as on today, ${shortDate(DEMO_TODAY.toISOString())} — ${daysSinceSettled} days later.

I believe the NEFT transfer (UTR ${trail.utr}) was returned, as the IFSC held in my EPFO record, ${trail.bankOnRecord.ifsc}, belongs to ${trail.bankOnRecord.bankName}, which merged into ${trail.bankActual?.bankName}. My account number is unchanged; the correct IFSC is ${trail.bankActual?.ifsc}.

I request you to:
1. Confirm the UTR and the date the credit was returned to EPFO.
2. Re-initiate the payment to the corrected IFSC.

Under the EPF Scheme, 2026, a claim is to be settled within ${STATUTORY_LIMIT_DAYS} days. My claim was submitted on ${shortDate(trail.submittedAt)}, which is ${penalty.overdueDays} days beyond that limit.

Regards,
${ramesh.displayName}
UAN: ${ramesh.maskedUan}`;

  const label = {
    en: {
      eyebrow: 'Money trail',
      title: 'EPFO says this is paid. Your bank never received it.',
      epfoSays: 'What EPFO shows you',
      bankSays: 'What your bank received',
      nothing: 'Nothing',
      since: `${daysSinceSettled} days since it said Settled`,
      trailHead: 'Where your money actually is',
      trailSub:
        'The portal calls all of this one word. These are the three separate things that have to happen — and yours stopped at the third.',
    },
    hi: {
      eyebrow: 'पैसे का रास्ता',
      title: 'ईपीएफओ कहता है भुगतान हो गया। आपके बैंक को कुछ नहीं मिला।',
      epfoSays: 'ईपीएफओ आपको यह दिखाता है',
      bankSays: 'आपके बैंक को मिला',
      nothing: 'कुछ नहीं',
      since: `“सेटल्ड” दिखे हुए ${daysSinceSettled} दिन`,
      trailHead: 'आपका पैसा असल में कहाँ है',
      trailSub:
        'पोर्टल इन सबको एक ही शब्द कहता है। असल में तीन अलग चीज़ें होनी चाहिए — आपका पैसा तीसरी पर रुक गया।',
    },
    mr: {
      eyebrow: 'पैशाचा माग',
      title: 'ईपीएफओ म्हणते पैसे दिले. तुमच्या बँकेत काहीच आले नाही.',
      epfoSays: 'ईपीएफओ तुम्हाला हे दाखवते',
      bankSays: 'तुमच्या बँकेला मिळाले',
      nothing: 'काहीही नाही',
      since: `“सेटल्ड” दिसून ${daysSinceSettled} दिवस`,
      trailHead: 'तुमचे पैसे प्रत्यक्षात कुठे आहेत',
      trailSub:
        'पोर्टल या सगळ्याला एकच शब्द वापरते. प्रत्यक्षात तीन वेगळ्या गोष्टी घडाव्या लागतात — तुमचे तिसऱ्यावर अडले.',
    },
  }[language];

  return (
    <AppShell
      hideSidebar
      audioText={
        language === 'hi'
          ? `रमेश जी, आपका ${rupees(trail.amount)} का क्लेम ईपीएफओ पोर्टल पर सेटल्ड दिख रहा है, लेकिन पैसा आपके बैंक तक नहीं पहुँचा। आपका बैंक विलय हो गया था और आईएफएससी कोड बदल गया, इसलिए ट्रांसफर वापस चला गया। इसे ठीक करने के दो कदम नीचे दिए हैं।`
          : language === 'mr'
          ? `रमेश, तुमचा ${rupees(trail.amount)} चा क्लेम पोर्टलवर सेटल्ड दिसतो, पण पैसे बँकेत आले नाहीत. तुमच्या बँकेचे विलीनीकरण झाल्याने आयएफएससी बदलला आणि पैसे परत गेले. ते दुरुस्त करण्यासाठी खालील दोन पावले आहेत.`
          : `Ramesh, your ${rupees(trail.amount)} claim shows as Settled on the EPFO portal, but the money never reached your bank. Your bank merged and the IFSC code changed, so the transfer was returned. Two steps below will fix it.`
      }
    >
      <div className="trail-backlink">
        <Link href="/dashboard">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to my account</span>
        </Link>
      </div>

      <div className="trail-layout">
        <div className="trail-main">

      {/* ---------- 1. THE CONTRADICTION ---------- */}
      <section className="trail-section trail-hero">
        <span className="trail-eyebrow">
          <span className="trail-pulse" />
          {label.eyebrow} · {trail.claimId}
        </span>
        <h1 className="trail-title">{label.title}</h1>

        <div className="trail-versus">
          <div className="trail-vs-card epfo">
            <span className="trail-vs-label">{label.epfoSays}</span>
            <strong className="trail-vs-value">
              <CheckCircle2 className="w-5 h-5" />
              {trail.portalStatus}
            </strong>
            <span className="trail-vs-note">
              {trail.form} · {rupees(trail.amount)} · {shortDate(trail.approvedAt!)}
            </span>
          </div>

          <div className="trail-vs-join">
            <span>vs</span>
          </div>

          <div className="trail-vs-card bank">
            <span className="trail-vs-label">{label.bankSays}</span>
            <strong className="trail-vs-value">
              <XCircle className="w-5 h-5" />
              {label.nothing}
            </strong>
            <span className="trail-vs-note">{label.since}</span>
          </div>
        </div>
      </section>

      {/* ---------- 2. THE THREE LEGS ---------- */}
      <section className="trail-section">
        <span className="trail-label">The trail</span>
        <div className="trail-section-head">
          <h2>{label.trailHead}</h2>
          <p>{label.trailSub}</p>
        </div>

        <ol className="trail-legs">
          {legs.map((leg, i) => (
            <li key={leg.key} className={`trail-leg ${leg.state.toLowerCase()}`}>
              <div className="trail-leg-marker">
                <span className="trail-leg-dot">
                  {leg.state === 'DONE' ? (
                    <Check className="w-4 h-4" />
                  ) : leg.state === 'FAILED' ? (
                    <Undo2 className="w-4 h-4" />
                  ) : (
                    <RefreshCw className="w-4 h-4" />
                  )}
                </span>
                {i < legs.length - 1 && <span className="trail-leg-line" />}
              </div>

              <div className="trail-leg-body">
                <span className="trail-leg-actor">{leg.actor}</span>
                <strong className="trail-leg-title">{leg.title}</strong>
                <p className="trail-leg-detail">{leg.detail}</p>

                {leg.at && <span className="trail-leg-date">{shortDate(leg.at)}</span>}

                {leg.key === 'DISPATCHED' && trail.utr && (
                  <button type="button" className="trail-utr" onClick={() => copy('utr', trail.utr!)}>
                    <span className="trail-utr-label">Bank reference (UTR)</span>
                    <span className="trail-utr-value">{trail.utr}</span>
                    {copied === 'utr' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ol>

        {verdict === 'CONFIRMED_BOUNCE' && (
          <div className="trail-stall">
            <div className="trail-stall-icon">
              <Undo2 className="w-5 h-5" />
            </div>
            <div>
              <strong>Your money went back to EPFO on {shortDate(trail.bouncedAt!)} and has stayed there.</strong>
              <p>
                EPFO does not retry a failed credit automatically. It waits for you to notice — and nothing on
                your screen told you there was anything to notice.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* ---------- 3. WHY ---------- */}
      <section className="trail-section">
        <span className="trail-label">Diagnosis</span>
        <div className="trail-section-head">
          <h2>Why your bank refused it</h2>
          <p>We checked your record against the most common reasons a credit is returned.</p>
        </div>

        <div className="trail-diff">
          <div className="trail-diff-col stale">
            <span className="trail-diff-tag">On your EPFO record</span>
            <strong>{trail.bankOnRecord.bankName}</strong>
            <code>{trail.bankOnRecord.ifsc}</code>
            <span className="trail-diff-note">This branch code no longer exists</span>
          </div>
          <div className="trail-diff-arrow">
            <ArrowRight className="w-5 h-5" />
          </div>
          <div className="trail-diff-col live">
            <span className="trail-diff-tag">Your account today</span>
            <strong>{trail.bankActual?.bankName}</strong>
            <code>{trail.bankActual?.ifsc}</code>
            <span className="trail-diff-note">Same account number · new branch code</span>
          </div>
        </div>

        {trail.mergerNote && <p className="trail-merger-note">{trail.mergerNote}</p>}

        <div className="trail-causes">
          {causes.map(c => (
            <div key={c.cause} className={`trail-cause ${c.matched ? 'matched' : ''}`}>
              <span className="trail-cause-flag">{c.matched ? 'This is yours' : 'Ruled out'}</span>
              <strong>{c.title}</strong>
              <p>{c.because}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- 4. FIX IT ---------- */}
      <section className="trail-section" id="fix">
        <span className="trail-label">What to do</span>
        <div className="trail-section-head">
          <h2>Two steps to get your money</h2>
          <p>
            Do them in this order. The correction has to land before the payment can be re-sent, or it will
            bounce a second time.
          </p>
        </div>

        <div className="trail-steps">
          <article className="trail-step">
            <span className="trail-step-num">1</span>
            <div className="trail-step-body">
              <strong>Correct the IFSC on your EPFO record</strong>
              <p>
                Your account number is right. Only the branch code needs to change to{' '}
                <code>{trail.bankActual?.ifsc}</code>. This is a KYC update, not a new claim — it does not
                restart your queue position.
              </p>
              <Link href="/fix/name" className="trail-btn primary">
                <Landmark className="w-4 h-4" />
                <span>Update bank details</span>
              </Link>
            </div>
          </article>

          <article className="trail-step">
            <span className="trail-step-num">2</span>
            <div className="trail-step-body">
              <strong>Ask the Regional Office to re-send the payment</strong>
              {lever === 'RO_EMAIL_THEN_RTI' && (
                <p className="trail-blocked">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  The portal will not accept a grievance on this claim, because it counts as closed. A direct
                  email to the Regional Office is the route that works — one documented case was acknowledged
                  within four hours and paid in under a week.
                </p>
              )}

              <div className="trail-letter">
                <div className="trail-letter-head">
                  <span>
                    <Mail className="w-3.5 h-3.5" />
                    Ready to send — your details already filled in
                  </span>
                  <button type="button" className="trail-copy-btn" onClick={() => copy('email', roEmail)}>
                    {copied === 'email' ? (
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
                <pre className="trail-letter-body">{roEmail}</pre>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ---------- 5. WHAT YOU ARE OWED ---------- */}
      <section className="trail-section">
        <span className="trail-label">Your entitlement</span>
        <div className="trail-owed">
        <div className="trail-owed-icon">
          <Scale className="w-6 h-6" />
        </div>
        <div className="trail-owed-body">
          <span className="trail-owed-label">You are also owed money for the delay</span>
          <strong className="trail-owed-value">{rupees(penalty.amount)}</strong>
          <p>
            Under the EPF Scheme, 2026, a claim must be settled within {STATUTORY_LIMIT_DAYS} days. Yours has
            been running {penalty.elapsed} days — {penalty.overdueDays} days past the limit. That earns 12% a
            year in penal interest, payable to you and recoverable from the responsible officer&rsquo;s salary.
          </p>
          <span className="trail-owed-foot">
            The claim in the letter above includes this figure and its legal basis.
          </span>
        </div>
        </div>
      </section>

          <RealPost
        src="/evidence/not-credited-impossible-rich.jpeg"
        width={1012}
        height={415}
        title="Claim Approved, but Settlement Not Received"
        author="Impossible_Rich_5431"
        ago="1mo ago"
        upvotes={6}
        comments={19}
        quote="My claim for form 31 was approved on 21 July everywhere including passbook and service history still the credit in bank account is not seen and cannot even register grievance what to do?"
      />

      <section className="trail-honesty">
        <FileText className="w-4 h-4 shrink-0" />
        <p>
          Demonstrator built on a synthetic member record. The failure pattern, the bank merger, the no-retry
          behaviour and the 2026 statutory limits are real and documented.{' '}
          <Link href="/honesty">See what is real and what is simulated</Link>.
        </p>
          </section>

        </div>

        {/* ---------- RAIL: where the money is, right now ---------- */}
        <aside className="trail-rail" aria-label="Claim summary">
          <div className="rail-card locator">
            <span className="rail-eyebrow">Where your money is right now</span>
            <div className="rail-where">
              <span className="rail-where-value">
                <Landmark className="w-5 h-5" />
                Still at EPFO
              </span>
              <span className="rail-where-note">
                Returned by your bank on {shortDate(trail.bouncedAt!)}. It has not moved since, and it will not
                move on its own.
              </span>
            </div>

            <dl className="rail-stat-row">
              <div className="rail-stat overdue">
                <dt>Days stuck</dt>
                <dd>{daysSinceSettled}</dd>
                <span className="rail-stat-sub">since &ldquo;Settled&rdquo;</span>
              </div>
              <div className="rail-stat">
                <dt>Amount</dt>
                <dd>{rupees(trail.amount)}</dd>
                <span className="rail-stat-sub">{trail.form}</span>
              </div>
            </dl>

            <a className="rail-cta" href="#fix">
              <span>Show me how to fix it</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="rail-card">
            <span className="rail-eyebrow">Claim record</span>
            <dl className="rail-meta">
              <div className="rail-meta-row">
                <dt>Claim</dt>
                <dd className="mono">{trail.claimId}</dd>
              </div>
              <div className="rail-meta-row">
                <dt>Purpose</dt>
                <dd>{trail.purpose}</dd>
              </div>
              <div className="rail-meta-row">
                <dt>Submitted</dt>
                <dd>{shortDate(trail.submittedAt)}</dd>
              </div>
              <div className="rail-meta-row">
                <dt>Portal status</dt>
                <dd>{trail.portalStatus}</dd>
              </div>
              <div className="rail-meta-row">
                <dt>UTR</dt>
                <dd className="mono">{trail.utr}</dd>
              </div>
            </dl>

            <div className="rail-owed-mini">
              <span className="val">{rupees(penalty.amount)}</span>
              <span className="cap">
                Penal interest owed to you — {penalty.overdueDays} days past the {STATUTORY_LIMIT_DAYS}-day
                statutory limit.
              </span>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
