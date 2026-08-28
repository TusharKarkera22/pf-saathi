'use client';

import React from 'react';
import { X, TrendingUp, ShieldCheck, Wallet, Landmark, Award } from 'lucide-react';
import { useLanguage } from './language-context';

export function PassbookDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { language } = useLanguage();

  if (!isOpen) return null;

  const formatRupees = (n: number) => `₹${new Intl.NumberFormat('en-IN').format(n)}`;

  const memberShare = 232500;
  const employerShare = 77500;
  const totalPF = memberShare + employerShare; // ₹3,10,000
  const epsPensionFund = 124000;
  const projectedInterestNextYear = Math.round(totalPF * 0.0825); // ₹25,575

  const memberPct = Math.round((memberShare / totalPF) * 100);
  const employerPct = 100 - memberPct;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="PF Passbook Inspector">
      <div className="modal-content passbook-modal" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <div className="flex items-center gap-3">
            <div className="modal-icon-badge" style={{ background: '#d1fae5', color: '#047857' }}>
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="modal-title">
                {language === 'hi' ? 'ई-पासबुक व ब्याज विश्लेषण' : language === 'mr' ? 'ई-पासबुक व व्याज विश्लेषण' : 'E-Passbook & Growth Breakdown'}
              </h2>
              <p className="modal-sub">
                {language === 'hi' ? 'सदस्य: रेखा पवार · यूएएन: 100928374612' : language === 'mr' ? 'सदस्य: रेखा पवार · युएएन: १००९२८३७४६१२' : 'Member: Rekha Pawar · UAN: 100928374612'}
              </p>
            </div>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close modal">
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="passbook-body">
          {/* Main Total Banner */}
          <div className="total-pf-card">
            <div className="flex justify-between items-start">
              <div>
                <span className="sidebar-stat-label" style={{ color: '#93c5fd' }}>
                  {language === 'hi' ? 'कुल संचित पीएफ बैलेंस' : language === 'mr' ? 'एकूण जमा पीएफ रक्कम' : 'Total Accumulated PF Balance'}
                </span>
                <div className="sidebar-stat-amount" style={{ color: '#ffffff', fontSize: '2rem', marginTop: '4px' }}>
                  {formatRupees(totalPF)}
                </div>
              </div>
              <span className="sidebar-stat-badge flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> 8.25% p.a.
              </span>
            </div>

            {/* Graphical Distribution Bar */}
            <div className="passbook-bar-wrap">
              <div className="flex justify-between text-xs text-blue-100 font-medium mb-1.5">
                <span>{language === 'hi' ? 'कर्मचारी हिस्सा (75%)' : language === 'mr' ? 'कर्मचारी हिस्सा (७५%)' : `Member Share (${memberPct}%)`}</span>
                <span>{language === 'hi' ? 'कंपनी हिस्सा (25%)' : language === 'mr' ? 'कंपनी हिस्सा (२५%)' : `Employer Share (${employerPct}%)`}</span>
              </div>
              <div className="passbook-bar">
                <div className="bar-member" style={{ width: `${memberPct}%` }} />
                <div className="bar-employer" style={{ width: `${employerPct}%` }} />
              </div>
            </div>
          </div>

          {/* Breakdown Grid */}
          <div className="passbook-grid">
            <div className="passbook-stat-card stat-member">
              <div className="stat-card-title">
                <Wallet className="w-4 h-4" />
                <span>{language === 'hi' ? 'कर्मचारी शेयर (निकासी योग्य)' : language === 'mr' ? 'कर्मचारी हिस्सा (काढण्यायोग्य)' : 'Member Share (Withdrawable)'}</span>
              </div>
              <div className="stat-card-amount">{formatRupees(memberShare)}</div>
              <p className="stat-card-p">
                {language === 'hi' ? 'आपकी मासिक 12% वेतन कटौती से जमा।' : language === 'mr' ? 'तुमच्या मासिक १२% पगारातून कपात.' : 'Accumulated from your monthly 12% salary deductions.'}
              </p>
            </div>

            <div className="passbook-stat-card stat-employer">
              <div className="stat-card-title">
                <Landmark className="w-4 h-4" />
                <span>{language === 'hi' ? 'कंपनी शेयर (सुरक्षित हिस्सा)' : language === 'mr' ? 'कंपनी हिस्सा (सुरक्षित हिस्सा)' : 'Employer Share (Protected)'}</span>
              </div>
              <div className="stat-card-amount">{formatRupees(employerShare)}</div>
              <p className="stat-card-p">
                {language === 'hi' ? 'कंपनी द्वारा 3.67% अंशदान से जमा।' : language === 'mr' ? 'कंपनीकडून ३.६७% योगदानातून जमा.' : 'Deposited by company (3.67% of wages).'}
              </p>
            </div>

            <div className="passbook-stat-card stat-eps">
              <div className="stat-card-title">
                <Award className="w-4 h-4" />
                <span>{language === 'hi' ? 'ईपीएस पेंशन फंड (EPS-95)' : language === 'mr' ? 'ईपीएस पेन्शन फंड (EPS-95)' : 'EPS Pension Fund (Separate)'}</span>
              </div>
              <div className="stat-card-amount">{formatRupees(epsPensionFund)}</div>
              <p className="stat-card-p">
                {language === 'hi' ? 'कंपनी द्वारा 8.33% अंशदान। 10 वर्ष पूरे होने पर मासिक पेंशन।' : language === 'mr' ? 'कंपनीचे ८.३३% योगदान. १० वर्षे पूर्ण झाल्यावर मासिक पेन्शन.' : '8.33% contribution. Converts to monthly pension after 10 years.'}
              </p>
            </div>

            <div className="passbook-stat-card stat-growth">
              <div className="stat-card-title">
                <TrendingUp className="w-4 h-4" />
                <span>{language === 'hi' ? 'वार्षिक ब्याज अनुमान (+8.25%)' : language === 'mr' ? 'वार्षिक व्याज अंदाज (+८.२५%)' : 'Estimated Annual Growth (+8.25%)'}</span>
              </div>
              <div className="stat-card-amount">+{formatRupees(projectedInterestNextYear)}/yr</div>
              <p className="stat-card-p">
                {language === 'hi' ? 'सरकार द्वारा तय उच्चतम कर-मुक्त सुरक्षित रिटर्न।' : language === 'mr' ? 'शासनाने मंजूर केलेला करमुक्त चक्रवाढ परतावा.' : 'Government approved tax-exempt compounding returns.'}
              </p>
            </div>
          </div>

          <div className="privacy-banner">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              {language === 'hi'
                ? 'ईपीएफओ दिशा-निर्देशों के अनुसार, अग्रिम निकासी के बाद बची राशि पर निरंतर 8.25% ब्याज मिलता रहता है।'
                : language === 'mr'
                ? 'ईपीएफओ नियमांनुसार, अ‍ॅडव्हान्स काढल्यानंतर उरलेल्या रकमेवर सलग ८.२५% व्याज मिळत राहते.'
                : 'According to EPFO rules, the ring-fenced balance continues to earn 8.25% compound interest seamlessly.'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
