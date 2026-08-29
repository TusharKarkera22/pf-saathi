'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Users,
  Building2,
  HeartHandshake,
  Globe2,
  TrendingUp,
  Zap,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Scale,
  Wallet,
  BookOpen,
  PhoneCall,
  ChevronRight,
  CheckCircle2,
  FileCheck,
  Clock,
  ExternalLink,
  Award,
  Layers,
  MapPin,
  Landmark,
  FileText,
  BadgeAlert,
  Smartphone,
  Check,
  Shield,
  HelpCircle,
  Activity,
  Heart,
  Send,
  Star,
} from 'lucide-react';
import { AppShell } from './_components/app-shell';
import { JargonBusterModal } from './_components/jargon-buster';
import { PassbookDrawer } from './_components/passbook-drawer';
import { useLanguage } from './_components/language-context';
import { EpfoLogo } from './_components/epfo-logo';

/* Announcements carried over from the top ticker, plus the campaign EPFO
   currently leads with on epfo.gov.in. */
const UPDATES = [
  {
    Icon: MapPin,
    tone: 'indigo',
    en: { tag: 'Outreach', title: 'Nidhi Aapke Nikat 2.0', body: 'District-level camps held on the 27th of every month for on-the-spot grievance resolution.', date: '27 Aug 2026' },
    hi: { tag: 'जनसंपर्क', title: 'निधि आपके निकट 2.0', body: 'प्रत्येक माह की 27 तारीख को सभी जिलों में शिविर, मौके पर ही शिकायत निवारण।', date: '27 अग 2026' },
    mr: { tag: 'जनसंपर्क', title: 'निधी तुमच्या निकट २.०', body: 'दर महिन्याच्या २७ तारखेला सर्व जिल्ह्यांत शिबिर, जागेवरच तक्रार निवारण.', date: '२७ ऑग २०२६' },
  },
  {
    Icon: Zap,
    tone: 'emerald',
    en: { tag: 'Claims', title: 'Auto-settlement raised to ₹5,00,000', body: 'Eligible advances clear without entering the manual approval queue.', date: '12 Aug 2026' },
    hi: { tag: 'क्लेम', title: 'स्वतः निपटान सीमा ₹5,00,000', body: 'पात्र अग्रिम बिना मानवीय कतार के स्वतः स्वीकृत होंगे।', date: '12 अग 2026' },
    mr: { tag: 'क्लेम', title: 'ऑटो-सेटलमेंट मर्यादा ₹५,००,०००', body: 'पात्र अ‍ॅडव्हान्स मॅन्युअल रांगेशिवाय मंजूर होतील.', date: '१२ ऑग २०२६' },
  },
  {
    Icon: TrendingUp,
    tone: 'amber',
    en: { tag: 'Interest', title: '8.25% annual return credited', body: 'Compound interest for the financial year now reflects in member passbooks.', date: '01 Aug 2026' },
    hi: { tag: 'ब्याज', title: '8.25% वार्षिक ब्याज जमा', body: 'वित्तीय वर्ष का चक्रवृद्धि ब्याज सदस्य पासबुक में दिख रहा है।', date: '01 अग 2026' },
    mr: { tag: 'व्याज', title: '८.२५% वार्षिक व्याज जमा', body: 'आर्थिक वर्षाचे चक्रवाढ व्याज सभासद पासबुकमध्ये दिसत आहे.', date: '०१ ऑग २०२६' },
  },
  {
    Icon: Award,
    tone: 'violet',
    en: { tag: 'Scheme', title: 'Pradhan Mantri Viksit Bharat Rozgar Yojana', body: 'Supports employment generation, employability and social security coverage.', date: '15 Jul 2026' },
    hi: { tag: 'योजना', title: 'प्रधानमंत्री विकसित भारत रोजगार योजना', body: 'रोजगार सृजन, रोजगार-क्षमता और सामाजिक सुरक्षा कवरेज को बढ़ावा।', date: '15 जुल 2026' },
    mr: { tag: 'योजना', title: 'प्रधानमंत्री विकसित भारत रोजगार योजना', body: 'रोजगार निर्मिती, रोजगारक्षमता आणि सामाजिक सुरक्षा कवच.', date: '१५ जुलै २०२६' },
  },
];

/* The real epfo.gov.in gives this slot to "EPFO and You" — a grid of tasks
   (Activate UAN, View Passbook, Update KYC…). Members do not arrive with a
   task, they arrive with a symptom, so the grid is keyed on what went wrong
   rather than on which form clears it. The fourth card is a failure we have
   not built for; it stays visible because hiding it would be the same
   silence this project is about. */
const SYMPTOMS = [
  {
    Icon: BadgeAlert,
    tone: 'crimson',
    href: '/claim/PF-77104',
    en: { tag: 'Case A', title: 'The portal says Settled. Nothing reached my bank.', body: 'EPFO does not retry a failed credit. We split “Settled” into approved, dispatched and credited, and surface the UTR your branch needs.', cta: 'Trace the money' },
    hi: { tag: 'केस A', title: 'पोर्टल पर “Settled” है, बैंक में कुछ नहीं आया।', body: 'फेल हुआ भुगतान EPFO दोबारा नहीं भेजता। हम “Settled” को स्वीकृत, भेजा गया और जमा — तीन चरणों में बाँटते हैं और UTR दिखाते हैं।', cta: 'पैसा ट्रैक करें' },
    mr: { tag: 'केस A', title: 'पोर्टल “Settled” दाखवते, बँकेत काहीच आले नाही.', body: 'अयशस्वी पेमेंट EPFO पुन्हा पाठवत नाही. आम्ही “Settled” चे तीन टप्पे दाखवतो आणि UTR देतो.', cta: 'पैसे शोधा' },
  },
  {
    Icon: Clock,
    tone: 'amber',
    href: '/claim/PF-48291/escalate',
    en: { tag: 'Case B', title: 'Stuck on Under Process, past the 20-day limit.', body: 'The 2026 Schemes give you a deadline and 12% penal interest. We count the days, compute what you are owed, and unlock one escalation at a time.', cta: 'Start the clock' },
    hi: { tag: 'केस B', title: '20 दिन बीत गए, अब भी “Under Process”।', body: '2026 की योजनाएँ समय-सीमा और 12% दंड ब्याज देती हैं। हम दिन गिनते हैं, राशि जोड़ते हैं और एक-एक कदम खोलते हैं।', cta: 'घड़ी शुरू करें' },
    mr: { tag: 'केस B', title: '२० दिवस उलटले, तरी “Under Process”.', body: '२०२६ च्या योजना मुदत आणि १२% दंड व्याज देतात. आम्ही दिवस मोजतो आणि एक-एक पायरी उघडतो.', cta: 'घड्याळ सुरू करा' },
  },
  {
    Icon: HelpCircle,
    tone: 'indigo',
    href: '/claim/PF-52310/why',
    en: { tag: 'Case C', title: 'Rejected — and the reason makes no sense.', body: 'Eight real remark strings decoded into plain language, with the person who can actually clear it named. One of them EPFO itself withdrew in May 2025.', cta: 'Decode the reason' },
    hi: { tag: 'केस C', title: 'क्लेम रिजेक्ट — कारण समझ नहीं आया।', body: 'आठ असली रिमार्क सरल भाषा में, और यह भी कि इसे कौन ठीक कर सकता है। इनमें से एक कारण EPFO ने मई 2025 में वापस ले लिया था।', cta: 'कारण समझें' },
    mr: { tag: 'केस C', title: 'क्लेम नाकारला — कारण कळत नाही.', body: 'आठ खरी रिमार्क सोप्या भाषेत, आणि हे कोण दुरुस्त करू शकते तेही. यातले एक कारण EPFO ने मे २०२५ मध्ये मागे घेतले होते.', cta: 'कारण समजून घ्या' },
  },
  {
    Icon: Heart,
    tone: 'slate',
    href: '/honesty',
    unbuilt: true,
    en: { tag: 'Not built yet', title: 'A nominee claiming after a death.', body: 'The most acute failure we found, and the least served anywhere. We have not built it, and we would rather say so here than let this page imply otherwise.', cta: 'What else we did not build' },
    hi: { tag: 'अभी नहीं बना', title: 'मृत्यु के बाद नामांकित व्यक्ति का क्लेम।', body: 'हमें मिली सबसे गंभीर समस्या, और सबसे कम हल की गई। हमने इसे नहीं बनाया — यह छिपाने से बेहतर है कि कह दें।', cta: 'और क्या नहीं बनाया' },
    mr: { tag: 'अद्याप बनवले नाही', title: 'मृत्यूनंतर नॉमिनीचा क्लेम.', body: 'आम्हाला सापडलेली सर्वात गंभीर अडचण, आणि सर्वात दुर्लक्षित. आम्ही ती बनवलेली नाही — लपवण्यापेक्षा सांगणे बरे.', cta: 'आणखी काय बनवले नाही' },
  },
] as const;

export default function MedicareStyleEpfoLandingPage() {
  const { t, language } = useLanguage();
  const [isJargonOpen, setIsJargonOpen] = useState(false);
  const [isPassbookOpen, setIsPassbookOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setIsSubscribed(true);
    }
  };

  return (
    <AppShell
      audioText={
        language === 'hi'
          ? 'कर्मचारी भविष्य निधि संगठन में आपका स्वागत है। 7 करोड़ से अधिक भारतीय कामगारों के लिए सामाजिक सुरक्षा, 8.25% वार्षिक ब्याज, और 5 लाख रुपये तक का 72 घंटे में त्वरित क्लेम लाभ।'
          : language === 'mr'
          ? 'कर्मचारी भविष्य निर्वाह निधी संघटनेमध्ये आपले स्वागत आहे. ७ कोटींहून अधिक कामगारांसाठी सामाजिक सुरक्षा, ८.२५% व्याज आणि ५ लाख रुपयांपर्यंत थेट ऑटो-सेटलमेंट लाभ.'
          : 'Welcome to the Employees’ Provident Fund Organisation. Universal social security, 8.25% compound growth, and 72-hour auto-claim delivery for India’s workforce.'
      }
    >
      <div className="med-landing-wrapper">
        {/* 2. HERO SECTION */}
        <section className="med-hero-section">
          {/* Centered Main Display Headline */}
          <h1 className="med-hero-title">
            {language === 'hi'
              ? 'नागरिक-केंद्रित सामाजिक सुरक्षा में हमारे मिशन और मूल्यों को जानें'
              : language === 'mr'
              ? 'नागरिक-केंद्रित सामाजिक सुरक्षेमध्ये आमचे ध्येय आणि मूल्ये जाणून घ्या'
              : 'Discover Our Mission and Values in Citizen-Centered Social Security'}
          </h1>

          {/* Subtitle */}
          <p className="med-hero-sub">
            {language === 'hi'
              ? 'हम 7+ करोड़ भारतीय कामगारों को 8.25% सुनिश्चित ब्याज, ₹5 लाख की आपातकालीन स्वतः अग्रिम निकासी और ससम्मान पेंशन प्रदान करने के लिए समर्पित हैं।'
              : language === 'mr'
              ? 'आम्ही ७+ कोटी भारतीय कामगारांना ८.२५% खात्रीशीर परतावा, ५ लाख रुपयांपर्यंत थेट ऑटो-अ‍ॅडव्हान्स आणि सन्माननीय पेन्शन देण्यासाठी कटिबद्ध आहोत.'
              : 'We are dedicated to providing universal retirement protection, 8.25% compound growth, and 72-hour auto-claim delivery through a transparent, compassionate approach.'}
          </p>

          {/* Center Pill Button */}
          <div className="med-hero-cta-wrap">
            <Link href="/login" className="med-pill-btn primary">
              <span>{t.personaMemberCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </section>

        {/* 2.5 WHAT WENT WRONG — the wayfinding slot epfo.gov.in gives to
             "EPFO and You", keyed on symptoms instead of forms. */}
        <section className="sym-section" aria-labelledby="sym-heading">
          <div className="sym-head">
            <span className="sym-eyebrow">
              {language === 'hi' ? 'शुरुआत यहाँ से' : language === 'mr' ? 'इथून सुरुवात' : 'Start here'}
            </span>
            <h2 className="sym-heading" id="sym-heading">
              {language === 'hi'
                ? 'आपके साथ क्या हुआ?'
                : language === 'mr'
                ? 'तुमच्यासोबत काय झाले?'
                : 'What went wrong?'}
            </h2>
            <p className="sym-sub">
              {language === 'hi'
                ? 'फॉर्म के नाम से नहीं — जो दिक्कत आ रही है, उससे शुरू करें।'
                : language === 'mr'
                ? 'फॉर्मच्या नावाने नाही — जी अडचण येत आहे तिथून सुरुवात करा.'
                : 'Not by the name of a form. By the thing that actually happened to you.'}
            </p>
          </div>

          <div className="sym-grid">
            {SYMPTOMS.map((s) => {
              const copy = s[language as 'en' | 'hi' | 'mr'] ?? s.en;
              return (
                <Link
                  key={s.href + copy.tag}
                  href={s.href}
                  className={`sym-card ${s.tone}${'unbuilt' in s && s.unbuilt ? ' unbuilt' : ''}`}
                >
                  <span className="sym-tag">{copy.tag}</span>
                  <s.Icon className="sym-icon" aria-hidden="true" />
                  <h3 className="sym-title">{copy.title}</h3>
                  <p className="sym-body">{copy.body}</p>
                  <span className="sym-cta">
                    {copy.cta}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* EPFO's own FAQ asks this question. It does not answer it. */}
          <div className="sym-faq">
            <div className="sym-faq-q">
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <div>
                <span className="sym-faq-label">
                  {language === 'hi' ? 'epfo.gov.in के अपने FAQ से' : language === 'mr' ? 'epfo.gov.in च्या स्वतःच्या FAQ मधून' : 'From the FAQ on epfo.gov.in'}
                </span>
                <p className="sym-faq-text">
                  &ldquo;In case the PF amount is not settled within 20 days to whom the matter is to be reported?&rdquo;
                </p>
              </div>
            </div>
            <div className="sym-faq-a">
              <p>
                {language === 'hi'
                  ? 'उनका पोर्टल यह सवाल पूछता है। हमारा जवाब देता है — किस अधिकारी को, किस क्रम में, किस पते पर, और आपको कितना दंड ब्याज मिलना चाहिए।'
                  : language === 'mr'
                  ? 'त्यांचे पोर्टल हा प्रश्न विचारते. आमचे उत्तर देते — कोणत्या अधिकाऱ्याला, कोणत्या क्रमाने, कोणत्या पत्त्यावर, आणि तुम्हाला किती दंड व्याज मिळावे.'
                  : 'Their portal asks the question. Ours answers it — which officer, in what order, at which address, and what penal interest you are owed.'}
              </p>
              <div className="sym-faq-links">
                <Link href="/claim/PF-48291/escalate" className="sym-faq-btn primary">
                  {language === 'hi' ? 'एस्केलेशन क्रम देखें' : language === 'mr' ? 'एस्केलेशन क्रम पाहा' : 'See the escalation ladder'}
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link href="/offices" className="sym-faq-btn">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {language === 'hi' ? 'अपना EPFO कार्यालय खोजें' : language === 'mr' ? 'तुमचे EPFO कार्यालय शोधा' : 'Find your EPFO office'}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* The gallery follows the question rather than preceding it: a member
           should meet their own problem before they meet our photography. */}
        <section className="med-gallery-section">
            <div className="med-gallery-grid">
              {/* Left Card: Workforce / KYC Member */}
              <div className="med-gallery-card left photo">
                <Image
                  src="/assets/hero-worker.jpg"
                  alt="Factory employee covered by EPF"
                  fill
                  priority
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="med-gallery-photo"
                />
                <div className="med-gallery-overlay">
                  <strong>{language === 'hi' ? 'संगठित कामगार' : language === 'mr' ? 'संघटित कामगार' : 'Organized Workforce'}</strong>
                  <p>{language === 'hi' ? '100% आधार व बैंक सत्यापित' : language === 'mr' ? '१००% आधार व बँक सत्यापित' : '100% Aadhaar & Bank KYC'}</p>
                  <div className="med-pill-tag green">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>9 Yrs Tenure · Ready</span>
                  </div>
                </div>
              </div>

              {/* Center Wide Hero Card: Family Protection & Auto-Settlement */}
              <div className="med-gallery-card center">
                <Image
                  src="/assets/hero-service.jpg"
                  alt="EPFO officer assisting a member at a service centre"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="med-gallery-photo"
                />
                <div className="med-gallery-center-content">
                  <div className="med-floating-badge top-right">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    <span>100% Fast Response (72h)</span>
                  </div>
                  <div className="med-center-visual-badge">
                    <EpfoLogo size={44} />
                    <div className="med-center-badge-text">
                      <strong>{language === 'hi' ? '₹5 लाख तक स्वतः निपटान' : language === 'mr' ? '₹५ लाख थेट ऑटो-मंजुरी' : '₹5L Fast-Lane Settlement'}</strong>
                      <span>{language === 'hi' ? 'चिकित्सा, आवास व शिक्षा अग्रिम' : language === 'mr' ? 'वैद्यकीय व गृहनिर्माण अ‍ॅडव्हान्स' : 'Medical, Housing & Education advances'}</span>
                    </div>
                  </div>
                  <div className="med-floating-badge bottom-left">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                    <span>8.25% Annual Compounding</span>
                  </div>
                </div>
              </div>

              {/* Right Card: Senior Pensioner / Prayaas */}
              <div className="med-gallery-card right photo">
                <Image
                  src="/assets/hero-pensioner.jpg"
                  alt="EPS-95 pensioner"
                  fill
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="med-gallery-photo"
                />
                <div className="med-gallery-overlay">
                  <strong>{language === 'hi' ? 'पेंशनभोगी (EPS-95)' : language === 'mr' ? 'पेन्शनधारक (EPS-95)' : 'EPS-95 Pensioners'}</strong>
                  <p>{language === 'hi' ? 'प्रयास: पहले दिन ही पीपीओ' : language === 'mr' ? 'प्रयास: पहिल्याच दिवशी पीपीओ' : 'Prayaas: Day-1 PPO Handover'}</p>
                  <div className="med-pill-tag amber">
                    <Star className="w-3 h-3" />
                    <span>78 Lakh Beneficiaries</span>
                  </div>
                </div>
              </div>
            </div>
        </section>

        {/* 3. BENTO GRID: YOUR TRUSTED SOCIAL SECURITY PROVIDER */}
        <section className="med-bento-section">
          {/* Card 1 (Left 1/3): Your Trusted Partner */}
          <div className="med-bento-card text-card">
            <h2 className="med-bento-title">
              {language === 'hi'
                ? 'आपका विश्वसनीय सामाजिक सुरक्षा साथी'
                : language === 'mr'
                ? 'तुमचा विश्वासू सामाजिक सुरक्षा भागीदार'
                : 'Your Trusted Social Security Provider'}
            </h2>
            <p className="med-bento-p">
              {language === 'hi'
                ? 'ईपीएफओ बिना किसी बिचौलिए के सीधे बैंक खाते में भुगतान, 72 घंटे में स्वतः क्लेम निपटान और पूर्ण वित्तीय पारदर्शिता सुनिश्चित करता है।'
                : language === 'mr'
                ? 'ईपीएफओ कोणत्याही मध्यस्थाशिवाय थेट बँक खात्यात रक्कम जमा, ७२ तासांत ऑटो-सेटलमेंट आणि संपूर्ण पारदर्शकता सुनिश्चित करते.'
                : 'EPFO provides direct statutory benefits without intermediaries, automated claim clearance, and complete financial transparency for 7.2 Cr citizens.'}
            </p>
            <Link href="/readiness" className="med-purple-pill-btn">
              <span>{language === 'hi' ? 'पात्रता जांचें' : language === 'mr' ? 'पात्रता तपासा' : 'Check Readiness'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 2 (Center 1/3): Interactive Mobile App Mockup */}
          <div className="med-bento-card app-mockup-card">
            <div className="med-app-mockup-header">
              <span className="med-mockup-pill">
                <Zap className="w-3 h-3 text-amber-300" />
                Very fast and accurate service with us
              </span>
            </div>
            <div className="med-app-screen">
              <div className="med-app-screen-top">
                <div className="med-app-user-info">
                  <small>Hello,</small>
                  <strong>Rekha Pawar</strong>
                </div>
                <span className="med-app-status-tag">Ready</span>
              </div>
              <div className="med-app-balance-box">
                <span className="med-app-balance-label">Available for Withdrawal</span>
                <span className="med-app-balance-val">₹2,32,500</span>
              </div>
              <div className="med-app-mini-stat">
                <span>⚡ 72h Fast-Lane Auto-Clear</span>
                <span>8.25% Growth</span>
              </div>
              <button
                type="button"
                onClick={() => setIsPassbookOpen(true)}
                className="med-app-view-btn"
              >
                <Wallet className="w-3.5 h-3.5" />
                <span>{t.viewPassbook}</span>
              </button>
            </div>
          </div>

          {/* Card 3 (Right 1/3): Track Lifelong Pension from Anywhere */}
          <div className="med-bento-card track-card">
            <h3 className="med-track-title">
              {language === 'hi'
                ? 'कहीं से भी अपनी पेंशन और वृद्धि ट्रैक करें'
                : language === 'mr'
                ? 'कुठूनही तुमची पेन्शन आणि वाढ ट्रॅक करा'
                : 'Track your social security & growth from anywhere'}
            </h3>
            <p className="med-track-p">
              {language === 'hi'
                ? 'सदस्य, नियोक्ता, पेंशनभोगी व अंतर्राष्ट्रीय कामगारों के लिए एकीकृत रियल-टाइम ट्रैकिंग।'
                : language === 'mr'
                ? 'सभासद, नियोक्ता, पेन्शनधारक आणि आंतरराष्ट्रीय कामगारांसाठी एकत्रित ट्रॅकिंग.'
                : 'Unified real-time tracking for members, employers, pensioners, and global workers.'}
            </p>
            {/* 4 Avatar Pills */}
            <div className="med-avatars-row">
              <div className="med-avatar-item">
                <div className="med-avatar-circle blue">👷</div>
                <span>Member</span>
              </div>
              <div className="med-avatar-item">
                <div className="med-avatar-circle purple">🏢</div>
                <span>Employer</span>
              </div>
              <div className="med-avatar-item">
                <div className="med-avatar-circle amber">👵</div>
                <span>Pensioner</span>
              </div>
              <div className="med-avatar-item">
                <div className="med-avatar-circle green">🌐</div>
                <span>Global</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. METRICS / NUMBERS STRIP */}
        <section className="med-metrics-strip">
          <div className="med-metric-item">
            <div className="med-metric-top">
              <span className="med-metric-val">100%</span>
              <div className="med-metric-icon-badge">
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
              </div>
            </div>
            <p className="med-metric-label">Statutory 20-Day Claim Guarantee</p>
            <span className="med-metric-num">001</span>
          </div>

          <div className="med-metric-item">
            <div className="med-metric-top">
              <span className="med-metric-val">₹24L Cr+</span>
              <div className="med-metric-icon-badge">
                <TrendingUp className="w-4 h-4 text-indigo-600" />
              </div>
            </div>
            <p className="med-metric-label">Managed Social Security Fund</p>
            <span className="med-metric-num">002</span>
          </div>

          <div className="med-metric-item">
            <div className="med-metric-top">
              <span className="med-metric-val">7.2 Cr+</span>
              <div className="med-metric-icon-badge">
                <Users className="w-4 h-4 text-indigo-600" />
              </div>
            </div>
            <p className="med-metric-label">Active Worker Members</p>
            <span className="med-metric-num">003</span>
          </div>

          <div className="med-metric-item">
            <div className="med-metric-top">
              <span className="med-metric-val">8.25%</span>
              <div className="med-metric-icon-badge">
                <Sparkles className="w-4 h-4 text-indigo-600" />
              </div>
            </div>
            <p className="med-metric-label">Annual Compound Interest</p>
            <span className="med-metric-num">004</span>
          </div>
        </section>

        {/* 5. LATEST UPDATES — relocated out of the top ticker so the hero leads. */}
        <section className="med-updates-section">
          <div className="med-updates-head">
            <div className="med-updates-head-text">
              <span className="med-updates-eyebrow">
                <span className="med-live-pulse" />
                {language === 'hi' ? 'ताज़ा सूचनाएँ' : language === 'mr' ? 'ताज्या सूचना' : 'Latest Updates'}
              </span>
              <h2 className="med-section-h2">
                {language === 'hi' ? 'नवीनतम घोषणाएँ व परिपत्र' : language === 'mr' ? 'नवीनतम घोषणा व परिपत्रके' : 'What’s new at EPFO'}
              </h2>
            </div>
            <a
              className="med-updates-all"
              href="https://www.epfo.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{language === 'hi' ? 'सभी सूचनाएँ' : language === 'mr' ? 'सर्व सूचना' : 'All notices'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="med-updates-grid">
            {UPDATES.map(u => {
              const copy = u[language];
              return (
                <article className="med-update-card" key={u.en.title}>
                  <div className={`med-update-icon ${u.tone}`}>
                    <u.Icon className="w-4 h-4" />
                  </div>
                  <span className="med-update-tag">{copy.tag}</span>
                  <h3 className="med-update-title">{copy.title}</h3>
                  <p className="med-update-body">{copy.body}</p>
                  <span className="med-update-date">{copy.date}</span>
                </article>
              );
            })}
          </div>
        </section>

        {/* 5. MAIN GOAL SPOTLIGHT CARD */}
        <section className="med-spotlight-card">
          <div className="med-spotlight-left">
            <h2 className="med-spotlight-title">
              {language === 'hi'
                ? 'आइए जानें हमारे मुख्य लक्ष्य के बारे में'
                : language === 'mr'
                ? 'चला जाणून घेऊया आमच्या मुख्य उद्दिष्टाबद्दल'
                : 'Let’s know about our main goal'}
            </h2>
            <p className="med-spotlight-p">
              {language === 'hi'
                ? 'हमारा उद्देश्य पूरे भारत में प्रत्येक कामगार को सुलभ सामाजिक सुरक्षा, 72 घंटे में स्वतः क्लेम निपटान और पूर्ण पारदर्शिता प्रदान करना है।'
                : language === 'mr'
                ? 'आमचे उद्दिष्ट संपूर्ण भारतातील प्रत्येक कामगाराला सुलभ सामाजिक सुरक्षा, ७२ तासांत थेट मंजुरी आणि संपूर्ण पारदर्शकता देणे हे आहे.'
                : 'We aim to deliver social security to every worker across India, ensuring seamless access, instant claim settlement, and complete financial peace of mind.'}
            </p>

            {/* 6 Checklist items in 2 columns */}
            <div className="med-checklist-grid">
              <div className="med-checklist-item">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Providing Accessible Information</span>
              </div>
              <div className="med-checklist-item">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Building Public Trust</span>
              </div>
              <div className="med-checklist-item">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>72-Hour Auto-Claim Clearance</span>
              </div>
              <div className="med-checklist-item">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Nidhi Aapke Nikat Outreach</span>
              </div>
              <div className="med-checklist-item">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>1-Tap Joint Declaration Fix</span>
              </div>
              <div className="med-checklist-item">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Security and Data Privacy</span>
              </div>
            </div>
          </div>

          <div className="med-spotlight-right">
            <div className="med-officer-figure">
              <Image
                src="/assets/officer.png"
                alt="EPFO Digital Mitra service officer"
                width={600}
                height={800}
                sizes="(min-width: 768px) 300px, 60vw"
                className="med-officer-photo"
              />
              <div className="med-officer-caption">
                <strong>EPFO Digital Mitra</strong>
                <small>Empowering 7.2 Cr Workers</small>
                <div className="med-officer-pill">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Govt of India Verified</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. WHO WE SERVE / MEET OUR SERVICE PILLARS */}
        <section className="med-personas-section">
          <div className="med-section-header-center">
            <h2 className="med-section-h2">
              {language === 'hi'
                ? 'हमारे सेवा स्तंभों से मिलें'
                : language === 'mr'
                ? 'आमच्या सेवा स्तंभांना भेटा'
                : 'Meet our stakeholder service pillars'}
            </h2>
            <p className="med-section-p">
              {language === 'hi'
                ? 'कर्मचारी, नियोक्ता, पेंशनभोगी और अंतर्राष्ट्रीय कामगारों के लिए विशेष सेवा द्वार।'
                : language === 'mr'
                ? 'कर्मचारी, नियोक्ता, पेन्शनधारक आणि आंतरराष्ट्रीय कामगारांसाठी विशेष सेवा प्रवेशद्वार.'
                : 'Dedicated service portals designed specifically for employees, employers, pensioners, and global workers.'}
            </p>
          </div>

          <div className="med-personas-cards-grid">
            {/* Pillar 1: Rekha Pawar (Active Member - Highlighted) */}
            <div className="med-persona-column active-pillar">
              <div className="med-persona-card-top">
                <div className="med-persona-photo-circle blue">
                  <Image src="/assets/portrait-member.jpg" alt="Rekha Pawar, active EPF member" width={168} height={168} sizes="84px" />
                </div>
                <strong className="med-persona-name">Rekha Pawar</strong>
                <span className="med-persona-role">Factory Operator · Member</span>
              </div>
              <div className="med-persona-meta">
                <span><Wallet className="w-3 h-3 shrink-0" />₹2,32,500 Available</span>
                <span><BadgeAlert className="w-3 h-3 shrink-0" />1 Name Mismatch</span>
              </div>
              <Link href="/login" className="med-persona-action-btn primary">
                <span>Enter as Member →</span>
              </Link>
            </div>

            {/* Pillar 2: Employers & Establishments */}
            <div className="med-persona-column">
              <div className="med-persona-card-top">
                <div className="med-persona-photo-circle purple">
                  <Image src="/assets/portrait-employer.jpg" alt="Employer establishment owner" width={168} height={168} sizes="84px" />
                </div>
                <strong className="med-persona-name">Employers</strong>
                <span className="med-persona-role">7.5L Establishments</span>
              </div>
              <div className="med-persona-meta">
                <span><FileText className="w-3 h-3 shrink-0" />Electronic Challan (ECR)</span>
                <span><Award className="w-3 h-3 shrink-0" />PMRPY Subsidy</span>
              </div>
              <Link href="/login?role=employer" className="med-persona-action-btn secondary">
                <span>Employer Portal →</span>
              </Link>
            </div>

            {/* Pillar 3: EPS-95 Pensioners */}
            <div className="med-persona-column">
              <div className="med-persona-card-top">
                <div className="med-persona-photo-circle amber">
                  <Image src="/assets/portrait-pensioner.jpg" alt="EPS-95 pensioner" width={168} height={168} sizes="84px" />
                </div>
                <strong className="med-persona-name">Pensioners</strong>
                <span className="med-persona-role">78L EPS-95 Beneficiaries</span>
              </div>
              <div className="med-persona-meta">
                <span><Smartphone className="w-3 h-3 shrink-0" />Jeevan Pramaan (DLC)</span>
                <span><FileCheck className="w-3 h-3 shrink-0" />12-Digit PPO Tracking</span>
              </div>
              <Link href="/login?role=pensioner" className="med-persona-action-btn secondary">
                <span>Pensioner Portal →</span>
              </Link>
            </div>

            {/* Pillar 4: International Workers */}
            <div className="med-persona-column">
              <div className="med-persona-card-top">
                <div className="med-persona-photo-circle green">
                  <Image src="/assets/portrait-global.jpg" alt="International worker" width={168} height={168} sizes="84px" />
                </div>
                <strong className="med-persona-name">Int’l Workers</strong>
                <span className="med-persona-role">21+ Bilateral SSA Nations</span>
              </div>
              <div className="med-persona-meta">
                <span><ShieldCheck className="w-3 h-3 shrink-0" />Coverage Cert (COC)</span>
                <span><Globe2 className="w-3 h-3 shrink-0" />Social Security Treaty</span>
              </div>
              <Link href="/login" className="med-persona-action-btn secondary">
                <span>Global Portal →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 7. KEY VISION & STATUTORY SERVICES (8 Numbered Cards 001 to 008) */}
        <section className="med-vision-section">
          <div className="med-section-header-center">
            <h2 className="med-section-h2">
              {language === 'hi'
                ? 'हमारे प्रमुख वैधानिक सेवा स्तंभ'
                : language === 'mr'
                ? 'आमचे प्रमुख कायदेशीर सेवा स्तंभ'
                : 'Here are some key statutory services'}
            </h2>
            <p className="med-section-p">
              {language === 'hi'
                ? 'ईपीएफ, ईपीएस व ईडीएलआई अधिनियम 1952 के अंतर्गत प्रत्येक नागरिक के लिए सामाजिक सुरक्षा।'
                : language === 'mr'
                ? 'ईपीएफ, ईपीएस आणि ईडीएलआय कायदा १९५२ अंतर्गत प्रत्येक नागरिकासाठी सामाजिक सुरक्षा.'
                : 'Comprehensive retirement, healthcare advance, and family insurance schemes managed under EPF Act 1952.'}
            </p>
          </div>

          <div className="med-vision-grid">
            {/* 001: EPF Scheme 1952 */}
            <div className="med-vision-card">
              <div className="med-vision-top">
                <span className="med-vision-num">001</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <strong className="med-vision-title">EPF Scheme 1952</strong>
              <p className="med-vision-desc">
                Retirement wealth accumulation earning 8.25% compound annual interest.
              </p>
            </div>

            {/* 002: EPS Scheme 1995 */}
            <div className="med-vision-card">
              <div className="med-vision-top">
                <span className="med-vision-num">002</span>
                <HeartHandshake className="w-4 h-4 text-amber-600" />
              </div>
              <strong className="med-vision-title">EPS Pension 1995</strong>
              <p className="med-vision-desc">
                Lifelong monthly pension with widow, orphan, and disability coverage.
              </p>
            </div>

            {/* 003: EDLI Insurance 1976 */}
            <div className="med-vision-card">
              <div className="med-vision-top">
                <span className="med-vision-num">003</span>
                <ShieldCheck className="w-4 h-4 text-blue-600" />
              </div>
              <strong className="med-vision-title">EDLI Life Insurance</strong>
              <p className="med-vision-desc">
                Up to ₹7 Lakh complimentary life insurance coverage for family nominees.
              </p>
            </div>

            {/* 004: ₹5L Fast-Lane Advance */}
            <div className="med-vision-card">
              <div className="med-vision-top">
                <span className="med-vision-num">004</span>
                <Zap className="w-4 h-4 text-amber-500" />
              </div>
              <strong className="med-vision-title">₹5L Auto-Settlement</strong>
              <p className="med-vision-desc">
                72-hour direct bank credit for medical, housing, and education needs.
              </p>
            </div>

            {/* 005: 1-Tap Joint Declaration */}
            <div className="med-vision-card">
              <div className="med-vision-top">
                <span className="med-vision-num">005</span>
                <FileCheck className="w-4 h-4 text-indigo-600" />
              </div>
              <strong className="med-vision-title">1-Tap Joint Declaration</strong>
              <p className="med-vision-desc">
                Resolve bank name and clerical record discrepancies online in seconds.
              </p>
            </div>

            {/* 006: Jeevan Pramaan (DLC) */}
            <div className="med-vision-card">
              <div className="med-vision-top">
                <span className="med-vision-num">006</span>
                <Smartphone className="w-4 h-4 text-purple-600" />
              </div>
              <strong className="med-vision-title">Jeevan Pramaan (DLC)</strong>
              <p className="med-vision-desc">
                Face authentication digital life certificate submission from home.
              </p>
            </div>

            {/* 007: Nidhi Aapke Nikat 2.0 */}
            <div className="med-vision-card">
              <div className="med-vision-top">
                <span className="med-vision-num">007</span>
                <MapPin className="w-4 h-4 text-emerald-600" />
              </div>
              <strong className="med-vision-title">Nidhi Aapke Nikat 2.0</strong>
              <p className="med-vision-desc">
                Nationwide district outreach & grievance camps on the 27th of every month.
              </p>
            </div>

            {/* 008: EPFiGMS Statutory Grievance */}
            <div className="med-vision-card">
              <div className="med-vision-top">
                <span className="med-vision-num">008</span>
                <Scale className="w-4 h-4 text-indigo-600" />
              </div>
              <strong className="med-vision-title">20-Day Legal Mandate</strong>
              <p className="med-vision-desc">
                Enforce 20-day statutory settlement with 12% penal interest rights.
              </p>
            </div>
          </div>
        </section>

        {/* 8. VIBRANT PURPLE/BLUE CTA BANNER */}
        <section className="med-cta-banner">
          <div className="med-cta-banner-content">
            <h2 className="med-cta-banner-title">
              {language === 'hi'
                ? 'अपनी सामाजिक सुरक्षा सेवाओं को उत्कृष्टता के नए स्तर पर ले जाएं।'
                : language === 'mr'
                ? 'तुमच्या सामाजिक सुरक्षा सेवांना उत्कृष्टतेच्या नव्या पातळीवर घेऊन जा.'
                : 'Bring your social security services to the next level of excellence.'}
            </h2>
            <Link href="/dashboard" className="med-cta-banner-btn">
              <span>{language === 'hi' ? 'रेखा पवार (श्रमिक डैशबोर्ड) में प्रवेश करें →' : language === 'mr' ? 'रेखा पवार (कामगार डॅशबोर्ड) मध्ये प्रवेश करा →' : 'Enter Worker Dashboard (Rekha Pawar) →'}</span>
            </Link>
          </div>
        </section>

        {/* 9. PREMIUM DARK FOOTER */}
        <footer className="med-dark-footer">
          <div className="med-dark-footer-top">
            <div className="med-footer-connect-head">
              <h2>Let’s Connect with us</h2>
              <p>Employees’ Provident Fund Organisation · Ministry of Labour & Employment</p>
            </div>
            <div className="med-footer-top-actions">
              <Link href="/login" className="med-footer-pill-btn purple">
                Member Portal
              </Link>
              <a href="tel:14470" className="med-footer-pill-btn dark">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Helpline: 14470</span>
              </a>
            </div>
          </div>

          <div className="med-dark-footer-middle">
            {/* Brand & Newsletter */}
            <div className="med-footer-brand-col">
              <div className="flex items-center gap-2">
                <EpfoLogo size={32} />
                <span className="med-footer-logo-text">EPFO · PF Saathi</span>
              </div>
              <p className="med-footer-brand-p">
                Subscribe for real-time statutory circulars, interest crediting alerts, and camp venue updates.
              </p>
              {isSubscribed ? (
                <div className="med-subscribed-alert">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Subscribed to official EPFO citizen alerts!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="med-footer-form">
                  <input
                    type="email"
                    placeholder="Enter your email address..."
                    value={newsletterEmail}
                    onChange={e => setNewsletterEmail(e.target.value)}
                    required
                    className="med-footer-input"
                  />
                  <button type="submit" className="med-footer-form-btn">
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            {/* Footer Column: Services */}
            <div className="med-footer-nav-col">
              <strong>Member Services</strong>
              <Link href="/login">Activate UAN</Link>
              <button type="button" onClick={() => setIsPassbookOpen(true)} className="med-footer-text-btn">
                Member E-Passbook
              </button>
              <Link href="/readiness">Pre-Claim Readiness</Link>
              <Link href="/claim/PF-48291">Track Claim Status</Link>
              <button type="button" onClick={() => setIsJargonOpen(true)} className="med-footer-text-btn">
                Jargon Buster
              </button>
            </div>

            {/* Footer Column: Schemes */}
            <div className="med-footer-nav-col">
              <strong>Statutory Schemes</strong>
              <a href="https://www.epfo.gov.in/epf-scheme" target="_blank" rel="noopener noreferrer">EPF Scheme 1952</a>
              <a href="https://www.epfo.gov.in/pension-scheme-eps" target="_blank" rel="noopener noreferrer">EPS Pension 1995</a>
              <a href="https://www.epfo.gov.in/insurance-scheme-edli" target="_blank" rel="noopener noreferrer">EDLI Insurance 1976</a>
              <a href="https://pmvbry.epfindia.gov.in/" target="_blank" rel="noopener noreferrer">PMVBRY Rozgar Yojana</a>
              <a href="https://www.epfo.gov.in/jeevan-pramaan" target="_blank" rel="noopener noreferrer">Jeevan Pramaan (DLC)</a>
            </div>

            {/* Footer Column: Legal & Grievance */}
            <div className="med-footer-nav-col">
              <strong>Legal & Grievance</strong>
              <Link href="/claim/PF-48291/explain">Statutory 20-Day Rights</Link>
              <Link href="/offices">Find Your EPFO Office</Link>
              <a href="https://epfigms.gov.in" target="_blank" rel="noopener noreferrer">EPFiGMS Portal</a>
              <Link href="/honesty">Deterministic Rules Audit</Link>
              <a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer">Government of India</a>
              <a href="https://www.epfo.gov.in" target="_blank" rel="noopener noreferrer">Official epfo.gov.in</a>
            </div>
          </div>

          <div className="med-dark-footer-bottom">
            <p>© 2026 Employees’ Provident Fund Organisation (EPFO), Ministry of Labour and Employment, Govt. of India.</p>
            <div className="med-footer-legal-links">
              <span>Privacy Policy</span>
              <span>Accessibility</span>
              <span>Citizen Charter</span>
              <span>RTI Act</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals & Drawers */}
      <JargonBusterModal isOpen={isJargonOpen} onClose={() => setIsJargonOpen(false)} />
      <PassbookDrawer isOpen={isPassbookOpen} onClose={() => setIsPassbookOpen(false)} />
    </AppShell>
  );
}
