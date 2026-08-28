'use client';

import React, { useState } from 'react';
import { BookOpen, X, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from './language-context';

export interface JargonTerm {
  term: string;
  officialCode: string;
  simpleName: Record<'en' | 'hi' | 'mr', string>;
  plainMeaning: Record<'en' | 'hi' | 'mr', string>;
  proTip: Record<'en' | 'hi' | 'mr', string>;
}

export const JARGON_TERMS: JargonTerm[] = [
  {
    term: 'Form 31 (PF Advance)',
    officialCode: 'Section 68B / 68J / 68N',
    simpleName: {
      en: 'Emergency & Advance Withdrawal',
      hi: 'आपातकालीन व अग्रिम निकासी',
      mr: 'तातडीची व आगाऊ रक्कम उचल',
    },
    plainMeaning: {
      en: 'Taking out your own PF money while still working at your job. You do NOT have to resign.',
      hi: 'नौकरी करते हुए अपने ही पीएफ का पैसा निकालना। इसके लिए इस्तीफा देने की आवश्यकता नहीं है।',
      mr: 'नोकरी सुरू असताना स्वतःच्या पीएफचे पैसे काढणे. यासाठी राजीनामा देण्याची गरज नसते.',
    },
    proTip: {
      en: 'Claims under ₹5 Lakh under medical/emergency grounds are auto-settled in 72 hours.',
      hi: 'चिकित्सा आधार पर ₹5 लाख तक के क्लेम 72 घंटे में स्वतः मंजूर हो जाते हैं।',
      mr: 'वैद्यकीय कारणासाठी ५ लाख रुपयांपर्यंतचे क्लेम ७२ तासांत थेट मंजूर होतात.',
    },
  },
  {
    term: 'Form 19 (Final PF Settlement)',
    officialCode: 'EPF Full Settlement',
    simpleName: {
      en: 'Complete PF Account Closing',
      hi: 'पीएफ खाता पूर्ण बंद करना',
      mr: 'पीएफ खाते पूर्ण बंद करून पैसे काढणे',
    },
    plainMeaning: {
      en: 'Withdrawing all your PF money (Member + Employer share) after leaving employment for at least 2 months.',
      hi: 'नौकरी छोड़ने के कम से कम 2 महीने बाद पूरा पीएफ (कर्मचारी + कंपनी हिस्सा) निकालना।',
      mr: 'नोकरी सोडल्यानंतर किमान २ महिन्यांनी पूर्ण पीएफ (स्वतःचा + कंपनीचा हिस्सा) काढणे.',
    },
    proTip: {
      en: 'If you have worked less than 5 years and withdraw over ₹50,000, TDS may apply unless Form 15G/15H is submitted.',
      hi: '5 वर्ष से कम सेवा पर ₹50,000 से अधिक निकालने पर टीडीएस लग सकता है, 15G/15H फॉर्म अवश्य भरें।',
      mr: '५ वर्षांपेक्षा कमी सेवा असल्यास आणि ₹५०,००० पेक्षा जास्त काढल्यास टीडीएस लागू होऊ नये म्हणून १५G भरा.',
    },
  },
  {
    term: 'Form 10C (EPS Pension Scheme)',
    officialCode: 'EPS Withdrawal Benefit / Scheme Certificate',
    simpleName: {
      en: 'Pension Fund Withdrawal / Certificate',
      hi: 'पेंशन फंड निकासी या प्रमाणपत्र',
      mr: 'पेन्शन फंड काढणे किंवा प्रमाणपत्र',
    },
    plainMeaning: {
      en: 'Withdrawing your pension contribution if service is under 10 years, or getting a Scheme Certificate if joining another firm.',
      hi: 'यदि सेवा 10 वर्ष से कम है तो पेंशन राशि निकालना, या नई नौकरी के लिए स्कीम सर्टिफिकेट लेना।',
      mr: '१० वर्षांपेक्षा कमी सेवा असल्यास पेन्शनचे पैसे काढणे किंवा स्कीम सर्टिफिकेट मिळवणे.',
    },
    proTip: {
      en: 'If you complete 10 years of service, you qualify for lifetime monthly pension after age 58 (Form 10D).',
      hi: '10 वर्ष सेवा पूर्ण करने पर आप 58 वर्ष की आयु के बाद आजीवन मासिक पेंशन (फॉर्म 10D) के हकदार होते हैं।',
      mr: '१० वर्षे सेवा पूर्ण झाल्यास वयाच्या ५८ नंतर आजीवन मासिक पेन्शन (फॉर्म १०D) मिळते.',
    },
  },
  {
    term: '20-Day Legal Rule & 12% Penal Interest',
    officialCode: 'EPF Scheme 2026 Statutory Provision',
    simpleName: {
      en: 'Your Legal Right Against Delay',
      hi: 'विलंब के विरुद्ध आपका कानूनी अधिकार',
      mr: 'विभागाच्या विलंबाविरुद्ध तुमचा कायदेशीर हक्क',
    },
    plainMeaning: {
      en: 'EPFO must settle complete claims within 20 days. Unjustified delays attract 12% per annum penal interest payable to you.',
      hi: 'ईपीएफओ को 20 दिनों में क्लेम निपटाना अनिवार्य है। अकारण देरी पर आपको 12% वार्षिक ब्याज दिया जाता है।',
      mr: 'ईपीएफओने २० दिवसांत क्लेम निकाली काढणे बंधनकारक आहे. अवाजवी विलंबावर १२% दंडात्मक व्याज मिळते.',
    },
    proTip: {
      en: 'The 12% interest is recoverable directly from the responsible EPFO officer’s salary, not public funds.',
      hi: 'यह 12% ब्याज जिम्मेदार ईपीएफओ अधिकारी के वेतन से वसूला जाता है, किसी सरकारी कोष से नहीं।',
      mr: 'हे १२% व्याज जबाबदार अधिकाऱ्याच्या पगारातून कापले जाते.',
    },
  },
  {
    term: 'Joint Declaration (JD)',
    officialCode: 'Online Member Profile Correction',
    simpleName: {
      en: 'Correcting Name / DOB / Exit Date',
      hi: 'नाम, जन्मतिथि या कार्यमुक्ति तिथि सुधार',
      mr: 'नाव, जन्मतारीख किंवा सोडलेली तारीख दुरुस्ती',
    },
    plainMeaning: {
      en: 'An online request co-signed by you and your employer to fix name typos, gender, father name, or bank mismatch in EPFO.',
      hi: 'ईपीएफओ में नाम की स्पेलिंग, पिता का नाम या बैंक अंतर ठीक करने के लिए ऑनलाइन सुधार फॉर्म।',
      mr: 'ईपीएफओ खात्यातील स्पेलिंग किंवा बँक तफावत सुधारण्यासाठी मालक आणि कर्मचाऱ्याचा एकत्रित अर्ज.',
    },
    proTip: {
      en: '96% of minor profile corrections can now be completed without visiting any EPFO physical office.',
      hi: '96% छोटे सुधार अब बिना किसी ईपीएफओ दफ्तर जाए सीधे ऑनलाइन हो जाते हैं।',
      mr: '९६% दुरुस्त्या आता कोणत्याही कार्यालयात न जाता थेट ऑनलाइन होतात.',
    },
  },
];

export function JargonBusterModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { language } = useLanguage();
  const [selectedTerm, setSelectedTerm] = useState<JargonTerm>(JARGON_TERMS[0]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="EPFO Jargon Buster">
      <div className="modal-content jargon-modal" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <div className="flex items-center gap-3">
            <div className="modal-icon-badge" style={{ background: '#dbeafe', color: '#1e40af' }}>
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="modal-title">
                {language === 'hi' ? 'ईपीएफओ शब्दावली सरलक (Jargon Buster)' : language === 'mr' ? 'ईपीएफओ सोपे शब्द (Jargon Buster)' : 'EPFO Jargon Buster'}
              </h2>
              <p className="modal-sub">
                {language === 'hi' ? 'कठिन सरकारी फॉर्म और नियमों का सरल अर्थ' : language === 'mr' ? 'क्लिष्ट सरकारी नियम व फॉर्म्सचा सोपा अर्थ' : 'Plain language guide to complex government terms'}
              </p>
            </div>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close modal">
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="jargon-body-grid">
          <nav className="jargon-nav" aria-label="Terminology list">
            {JARGON_TERMS.map(item => (
              <button
                key={item.term}
                type="button"
                className={`jargon-nav-item ${selectedTerm.term === item.term ? 'active' : ''}`}
                onClick={() => setSelectedTerm(item)}
              >
                <div>
                  <div className="jargon-nav-term">{item.term}</div>
                  <div className="jargon-nav-sub truncate">{item.simpleName[language]}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </nav>

          <section className="jargon-detail-view">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="badge-code">{selectedTerm.officialCode}</span>
              <span className="badge-plain">
                <CheckCircle2 className="w-3.5 h-3.5" /> Plain Meaning
              </span>
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px' }}>
              {selectedTerm.simpleName[language]}
            </h3>
            <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '0 0 12px', fontFamily: 'monospace' }}>
              Official Code: {selectedTerm.term}
            </p>

            <div className="jargon-card-box">
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '4px' }}>
                {language === 'hi' ? 'इसका सरल अर्थ:' : language === 'mr' ? 'याचा सोपा अर्थ:' : 'What it actually means:'}
              </div>
              <p style={{ fontSize: '0.86rem', color: '#0f172a', margin: 0, lineHeight: 1.5 }}>
                {selectedTerm.plainMeaning[language]}
              </p>
            </div>

            <div className="jargon-card-tip">
              <div className="flex items-center gap-1.5" style={{ fontSize: '0.78rem', fontWeight: 800, color: '#78350f', marginBottom: '4px' }}>
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{language === 'hi' ? 'साथी टिप व अधिकार:' : language === 'mr' ? 'साथी सल्ला व हक्क:' : 'Saathi Pro-Tip & Rule:'}</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#92400e', margin: 0, lineHeight: 1.45 }}>
                {selectedTerm.proTip[language]}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
