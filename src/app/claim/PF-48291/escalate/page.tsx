'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  FileText,
  Lock,
  Scale,
} from 'lucide-react';
import { AppShell } from '../../../_components/app-shell';
import { RealPost } from '../../../_components/real-post';
import { useLanguage } from '../../../_components/language-context';
import { rekha, rekhaClaim } from '../../../_data/rekha';
import { DEMO_TODAY } from '../../../_data/ramesh';
import {
  AUTO_SETTLE_DAYS,
  STATUTORY_LIMIT_DAYS,
  clockState,
  currentRung,
  daysSince,
  escalationLadder,
  penalInterest,
} from '@/rules/sla';
import { letterFor } from '@/lib/letters';

const rupees = (v: number) => `₹${new Intl.NumberFormat('en-IN').format(v)}`;
const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function EscalatePage() {
  const { language } = useLanguage();
  const [openRung, setOpenRung] = useState<string | null>('epfigms');
  const [copied, setCopied] = useState<string | null>(null);

  const claim = rekhaClaim;
  const elapsed = daysSince(claim.submittedAt, DEMO_TODAY);
  const state = clockState(elapsed);
  const penalty = penalInterest(claim.amount, elapsed);
  const ladder = escalationLadder(elapsed);
  const next = currentRung(elapsed);
  const stalledDays = daysSince(claim.lastMovementAt, DEMO_TODAY);

  const ctx = {
    memberName: rekha.displayName,
    maskedUan: rekha.maskedUan,
    claimId: claim.claimId,
    form: claim.form,
    purpose: claim.purpose,
    amount: claim.amount,
    submittedAt: shortDate(claim.submittedAt),
    portalStatus: claim.portalStatus,
    office: claim.office,
    elapsedDays: elapsed,
    overdueDays: penalty.overdueDays,
    penalAmount: penalty.amount,
    today: shortDate(DEMO_TODAY.toISOString()),
  };

  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).then(
      () => {
        setCopied(key);
        setTimeout(() => setCopied(null), 2000);
      },
      () => setCopied(null)
    );
  };

  /** Progress along the statutory clock, capped so a long overrun still reads. */
  const progress = Math.min(100, (elapsed / (STATUTORY_LIMIT_DAYS * 2)) * 100);
  const limitMark = (STATUTORY_LIMIT_DAYS / (STATUTORY_LIMIT_DAYS * 2)) * 100;
  const autoMark = (AUTO_SETTLE_DAYS / (STATUTORY_LIMIT_DAYS * 2)) * 100;

  return (
    <AppShell
      hideSidebar
      audioText={
        language === 'hi'
          ? `रेखा जी, आपका ${rupees(claim.amount)} का क्लेम ${elapsed} दिन से अटका है। कानून के अनुसार 20 दिन की सीमा है, यानी ${penalty.overdueDays} दिन की देरी हो चुकी है। इस देरी पर आपको ${rupees(penalty.amount)} दंडात्मक ब्याज मिलना चाहिए। अगला कदम नीचे दिया है।`
          : language === 'mr'
          ? `रेखा, तुमचा ${rupees(claim.amount)} चा क्लेम ${elapsed} दिवसांपासून अडकला आहे. कायद्याने २० दिवसांची मर्यादा आहे, म्हणजे ${penalty.overdueDays} दिवस उशीर झाला आहे. या विलंबासाठी तुम्हाला ${rupees(penalty.amount)} दंडात्मक व्याज मिळाले पाहिजे.`
          : `Rekha, your ${rupees(claim.amount)} claim has been stuck for ${elapsed} days. The law allows 20, so it is ${penalty.overdueDays} days overdue. That delay earns you ${rupees(penalty.amount)} in penal interest. Your next step is below.`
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
          {/* ---------- the clock ---------- */}
          <section className="esc-hero">
            <span className="esc-eyebrow">
              <AlertTriangle className="w-3.5 h-3.5" />
              Statutory clock · {claim.claimId}
            </span>

            <h1 className="esc-title">
              {language === 'hi'
                ? 'आपका क्लेम कानूनी समय-सीमा पार कर चुका है।'
                : language === 'mr'
                ? 'तुमचा क्लेम कायदेशीर मुदत ओलांडून गेला आहे.'
                : 'Your claim is past the deadline the law gives EPFO.'}
            </h1>

            <p className="esc-lede">
              The portal has said <code>{claim.portalStatus}</code> for {stalledDays} days without a
              deficiency memo or any reason. That is not you doing something wrong — EPFO&rsquo;s own officers
              told the Labour Minister that lakhs of claims were sitting past 20 days &ldquo;with no
              explanation to either the subscribers or field offices.&rdquo;
            </p>

            {/* the bar */}
            <div className="esc-clock">
              <div className="esc-clock-track">
                <div
                  className={`esc-clock-fill ${state === 'BREACHED' ? 'breached' : ''}`}
                  style={{ width: `${progress}%` }}
                />
                <span className="esc-clock-mark" style={{ left: `${autoMark}%` }} data-label={`${AUTO_SETTLE_DAYS}d`} />
                <span
                  className="esc-clock-mark limit"
                  style={{ left: `${limitMark}%` }}
                  data-label={`${STATUTORY_LIMIT_DAYS}d limit`}
                />
              </div>

              <div className="esc-clock-legend">
                <span>Submitted {shortDate(claim.submittedAt)}</span>
                <span className="esc-clock-now">Day {elapsed} — today</span>
              </div>
            </div>

            <div className="esc-stats">
              <div className="esc-stat breach">
                <dt>Days overdue</dt>
                <dd>{penalty.overdueDays}</dd>
                <span>past the {STATUTORY_LIMIT_DAYS}-day limit</span>
              </div>
              <div className="esc-stat owed">
                <dt>Penal interest owed to you</dt>
                <dd>{rupees(penalty.amount)}</dd>
                <span>12% a year, still accruing</span>
              </div>
              <div className="esc-stat">
                <dt>Claim amount</dt>
                <dd>{rupees(claim.amount)}</dd>
                <span>
                  {claim.form} · {claim.purpose}
                </span>
              </div>
            </div>
          </section>

          {/* ---------- the ladder ---------- */}
          <section className="esc-section">
            <span className="trail-label">The order that works</span>
            <div className="esc-section-head">
              <h2>Escalate in sequence, not all at once</h2>
              <p>
                Firing every channel together is what gets tickets merged and closed as duplicates —{' '}
                <code>You have already lodged a grievance on the similar subject</code>. One member who
                escalated everywhere at once was asked by an officer why they had raised so many. Each rung
                below unlocks only once you have genuinely earned it.
              </p>
            </div>

            <ol className="esc-ladder">
              {ladder.map(rung => {
                const letter = letterFor(rung.id, ctx);
                const isOpen = openRung === rung.id;
                const locked = rung.state === 'LOCKED';

                return (
                  <li key={rung.id} className={`esc-rung ${rung.state.toLowerCase()}`}>
                    <div className="esc-rung-marker">
                      <span className="esc-rung-dot">
                        {rung.state === 'PASSED' ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : locked ? (
                          <Lock className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </div>

                    <div className="esc-rung-body">
                      <div className="esc-rung-head">
                        <span className="esc-rung-day">
                          {rung.id === 'rti' ? 'Any time after day 20' : `Day ${rung.day}+`}
                        </span>
                        {rung.state === 'NOW' && (
                          <span className={`esc-rung-badge ${rung.id === 'rti' ? 'parallel' : ''}`}>
                            {rung.id === 'rti' ? 'Run in parallel' : 'Do this now'}
                          </span>
                        )}
                        {rung.state === 'PASSED' && <span className="esc-rung-badge passed">Already earned</span>}
                      </div>

                      <strong className="esc-rung-title">{rung.title}</strong>
                      <p className="esc-rung-what">{rung.what}</p>
                      <p className="esc-rung-why">{rung.why}</p>

                      {letter && !locked && (
                        <>
                          <button
                            type="button"
                            className="esc-rung-toggle"
                            onClick={() => setOpenRung(isOpen ? null : rung.id)}
                            aria-expanded={isOpen}
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>{isOpen ? 'Hide the letter' : 'Show the letter, ready to send'}</span>
                          </button>

                          {isOpen && (
                            <div className="esc-letter">
                              <div className="esc-letter-meta">
                                <span>
                                  <strong>To</strong> {letter.to}
                                </span>
                                <span>
                                  {/* The RO rung is posted, the rest are filed online. */}
                                  {letter.where.startsWith('By post') ? (
                                    <MapPin className="w-3 h-3" />
                                  ) : (
                                    <ExternalLink className="w-3 h-3" />
                                  )}{' '}
                                  {letter.where}
                                </span>
                                <span>
                                  <strong>Subject</strong> {letter.subject}
                                </span>
                              </div>

                              <div className="esc-letter-head">
                                <span>Your details are already filled in</span>
                                <button
                                  type="button"
                                  className="trail-copy-btn"
                                  onClick={() =>
                                    copy(rung.id, `Subject: ${letter.subject}\n\n${letter.body}`)
                                  }
                                >
                                  {copied === rung.id ? (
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
                              <pre className="trail-letter-body">{letter.body}</pre>
                            </div>
                          )}
                        </>
                      )}

                      {locked && (
                        <p className="esc-rung-locked">
                          Unlocks on day {rung.day}. Filing this now would be closed as premature and would
                          weaken the record when you do need it.
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        {/* ---------- rail ---------- */}
        <aside className="esc-rail">
          <div className="esc-rail-card now">
            <span className="rail-eyebrow">Your next step</span>
            <strong className="esc-rail-next">{next.title}</strong>
            <p>{next.what}</p>
            <a className="rail-cta" href={`#`} onClick={e => { e.preventDefault(); setOpenRung(next.id); }}>
              <span>Open the letter</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="esc-rail-card">
            <span className="rail-eyebrow">What the law says</span>
            <dl className="rail-meta">
              <div className="rail-meta-row">
                <dt>Auto-settlement target</dt>
                <dd>{AUTO_SETTLE_DAYS} days</dd>
              </div>
              <div className="rail-meta-row">
                <dt>Statutory outer limit</dt>
                <dd>{STATUTORY_LIMIT_DAYS} days</dd>
              </div>
              <div className="rail-meta-row">
                <dt>Your claim</dt>
                <dd className="overdue">{elapsed} days</dd>
              </div>
              <div className="rail-meta-row">
                <dt>Penal rate</dt>
                <dd>12% p.a.</dd>
              </div>
            </dl>
            <p className="esc-rail-note">
              <Scale className="w-3.5 h-3.5" />
              EPF Scheme 2026, in force 29 June 2026. The penal interest is recoverable from the responsible
              Commissioner&rsquo;s salary.
            </p>
          </div>
        </aside>
      </div>

      <RealPost
        src="/evidence/under-process-ysr065.jpeg"
        width={893}
        height={815}
        title={'EPFO claim stuck on "Under Processing" for 20+ days after a month. Is this normal?'}
        author="ysr065"
        ago="23d ago"
        upvotes={10}
        comments={32}
        quote="For the last 20+ days, the status has been stuck at Claim is Under Processing with absolutely no movement. I'm honestly at my breaking point."
      />

      <section className="trail-honesty">
        <FileText className="w-4 h-4 shrink-0" />
        <p>
          Demonstrator built on a synthetic member record. The 20-day limit, the 12% penal interest, the
          escalation channels and the officers&rsquo; letter are real and documented.{' '}
          <Link href="/honesty">See what is real and what is simulated</Link>.
        </p>
      </section>
    </AppShell>
  );
}
