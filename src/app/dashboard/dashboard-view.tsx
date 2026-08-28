'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CircleAlert,
  LockKeyhole,
  Scale,
  ShieldCheck,
  Undo2,
  UserPlus,
  Wallet,
  Zap,
} from 'lucide-react';
import { AppShell } from '../_components/app-shell';
import { PassbookDrawer } from '../_components/passbook-drawer';
import { useLanguage } from '../_components/language-context';
import { claimsFor, firstNameOf, memberFor, type Persona } from '../_data/personas';
import { eligibleMemberBalance, ringFencedAmount } from '@/rules/money';
import { detectBlockers } from '@/rules/blockers';

const rupees = (v: number) => `₹${new Intl.NumberFormat('en-IN').format(v)}`;

const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export function DashboardView({ persona, fullName }: { persona: Persona; fullName: string }) {
  const { t, language } = useLanguage();
  const [isPassbookOpen, setIsPassbookOpen] = useState(false);

  const member = memberFor(persona);
  const claims = claimsFor(persona);
  const firstName = firstNameOf(fullName);

  const hello =
    language === 'hi' ? `नमस्कार, ${firstName}` : language === 'mr' ? `नमस्कार, ${firstName}` : `Namaskar, ${firstName}`;

  // A self-registered account has no PF record behind it. Say so plainly rather
  // than showing a demonstrator member's money as if it were theirs.
  if (!member) {
    return (
      <AppShell hideSidebar>
        <div className="dash-layout">
          <div className="dash-main">
            <section className="dash-empty">
              <div className="dash-empty-icon">
                <UserPlus className="w-6 h-6" />
              </div>
              <h1>{hello}</h1>
              <p>
                Your account is created, but no PF record is linked to it yet. This is a demonstrator, so
                there is no live EPFO connection to pull your real passbook from.
              </p>
              <p className="dash-empty-hint">
                To see the full journey, sign out and use one of the demonstrator logins on the sign-in page.
              </p>
              <Link href="/login" className="dash-cta">
                <span>View demonstrator logins</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </section>
          </div>
          <DashboardRail />
        </div>
      </AppShell>
    );
  }

  const available = eligibleMemberBalance(member.balance);
  const locked = ringFencedAmount(member.balance, false);
  const blockers = detectBlockers(member, new Date('2026-08-28'));
  const topBlocker = blockers[0];

  return (
    <AppShell hideSidebar>
      <div className="dash-layout">
        <div className="dash-main">
          {/* Money first — the one thing every member opens this for. */}
          <section className="dash-money">
            <div className="dash-money-head">
              <p className="dash-hello">{hello}</p>
              <span className="dash-uan">UAN {member.maskedUan}</span>
            </div>

            <p className="dash-money-label">{t.availableLabel}</p>
            <h1 className="dash-money-value">{rupees(available)}</h1>

            <div className="dash-money-foot">
              <span className="dash-protected">
                <LockKeyhole className="w-4 h-4" />
                <span>
                  <strong>{rupees(locked)}</strong> {t.staysProtected} · 8.25% p.a.
                </span>
              </span>
              <button type="button" className="dash-passbook-btn" onClick={() => setIsPassbookOpen(true)}>
                <Wallet className="w-4 h-4" />
                <span>{t.viewPassbook}</span>
              </button>
            </div>
          </section>

          {/* Claims — previously absent entirely, and the reason people sign in. */}
          <section className="dash-section">
            <div className="dash-section-head">
              <h2>{language === 'hi' ? 'आपके क्लेम' : language === 'mr' ? 'तुमचे क्लेम' : 'Your claims'}</h2>
              <span>{claims.length} {claims.length === 1 ? 'active' : 'active'}</span>
            </div>

            {claims.map(claim => (
              <Link key={claim.claimId} href={claim.href} className={`dash-claim ${claim.tone}`}>
                <span className="dash-claim-icon">
                  {claim.tone === 'critical' ? <Undo2 className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
                </span>

                <span className="dash-claim-body">
                  <span className="dash-claim-top">
                    <strong>{claim.headline}</strong>
                    <span className="dash-claim-amount">{rupees(claim.amount)}</span>
                  </span>
                  <span className="dash-claim-meta">
                    {claim.claimId} · {claim.form} · {claim.purpose} · submitted {shortDate(claim.submittedAt)}
                  </span>
                  <span className="dash-claim-status">
                    {language === 'hi' ? 'पोर्टल कहता है' : language === 'mr' ? 'पोर्टल म्हणते' : 'Portal says'}:{' '}
                    <code>{claim.portalStatus}</code>
                  </span>
                </span>

                <ArrowRight className="w-4 h-4 dash-claim-arrow" />
              </Link>
            ))}
          </section>

          {/* One blocker, one action — not two controls pointing at the same page. */}
          {topBlocker && (
            <section className="dash-section">
              <div className="dash-section-head">
                <h2>{language === 'hi' ? 'आवेदन से पहले' : language === 'mr' ? 'अर्जापूर्वी' : 'Before you claim again'}</h2>
              </div>
              <Link href="/readiness" className="dash-blocker">
                <span className="dash-blocker-icon">
                  <CircleAlert className="w-5 h-5" />
                </span>
                <span className="dash-blocker-body">
                  <strong>{topBlocker.humanExplanation}</strong>
                  {topBlocker.fieldA && topBlocker.fieldB && (
                    <span className="dash-blocker-diff">
                      <span>
                        {topBlocker.fieldA.label}: <code>{topBlocker.fieldA.value}</code>
                      </span>
                      <span>
                        {topBlocker.fieldB.label}: <code>{topBlocker.fieldB.value}</code>
                      </span>
                    </span>
                  )}
                </span>
                <ArrowRight className="w-4 h-4 dash-claim-arrow" />
              </Link>
            </section>
          )}
        </div>

        <DashboardRail />
      </div>

      <PassbookDrawer isOpen={isPassbookOpen} onClose={() => setIsPassbookOpen(false)} />
    </AppShell>
  );
}

/** Rights and official links. Deliberately carries no balance — the hero has it. */
function DashboardRail() {
  const { language } = useLanguage();

  return (
    <aside className="dash-rail">
      <div className="dash-rail-card rights">
        <span className="dash-rail-title">
          <Scale className="w-4 h-4" />
          {language === 'hi' ? 'आपका वैधानिक अधिकार' : language === 'mr' ? 'तुमचा वैधानिक हक्क' : 'Your statutory right'}
        </span>
        <p>
          {language === 'hi'
            ? 'ईपीएफ योजना 2026 के तहत पूर्ण क्लेम 20 दिनों में निपटाना अनिवार्य है। अकारण देरी पर 12% वार्षिक दंडात्मक ब्याज आपको मिलता है।'
            : language === 'mr'
            ? 'ईपीएफ योजना २०२६ नुसार २० दिवसांत क्लेम निकाली निघणे आवश्यक आहे. अवाजवी विलंबावर १२% दंडात्मक व्याज तुम्हाला देय आहे.'
            : 'Under EPF Scheme 2026 a complete claim must be settled in 20 days. Past that, 12% penal interest is owed to you.'}
        </p>
        <Link href="/claim/PF-48291/explain" className="dash-rail-link">
          <span>
            {language === 'hi' ? 'शिकायत प्रारूप बनाएं' : language === 'mr' ? 'तक्रार मसुदा तयार करा' : 'Build a grievance'}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="dash-rail-card">
        <span className="dash-rail-title">
          <ShieldCheck className="w-4 h-4" />
          {language === 'hi' ? 'आधिकारिक ईपीएफओ पोर्टल' : language === 'mr' ? 'अधिकृत ईपीएफओ पोर्टल' : 'Official EPFO portals'}
        </span>
        <a href="https://unifiedportal-mem.epfindia.gov.in/memberinterface/" target="_blank" rel="noopener noreferrer" className="dash-rail-ext">
          Unified Member Portal
        </a>
        <a href="https://passbook.epfindia.gov.in/MemberPassBook/login" target="_blank" rel="noopener noreferrer" className="dash-rail-ext">
          Member Passbook
        </a>
        <a href="https://epfigms.gov.in/" target="_blank" rel="noopener noreferrer" className="dash-rail-ext">
          EPFiGMS Grievance
        </a>
      </div>
    </aside>
  );
}
