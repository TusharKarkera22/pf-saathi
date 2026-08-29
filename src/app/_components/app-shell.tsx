'use client';

import React, { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { signOut } from '../login/actions';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShieldCheck,
  Globe2,
  BookOpen,
  Wallet,
  Scale,
  ChevronDown,
  CheckCircle2,
  ExternalLink,
  Home,
  FileText,
  LogIn,
  LogOut,
  MapPin,
} from 'lucide-react';
import { EpfoLogo, IndiaEmblem } from './epfo-logo';
import { AudioGuide } from './audio-guide';
import { A11yPanel } from './a11y-panel';
import { JargonBusterModal } from './jargon-buster';
import { PassbookDrawer } from './passbook-drawer';
import { useLanguage } from './language-context';
import { Language } from '@/i18n/messages';

/* Section labels lifted from epfo.gov.in's primary navigation, each mapped to a
   route that actually exists here rather than a placeholder. */
type NavItem = { en: string; hi: string; mr: string; href?: string; action?: 'jargon' };

const PRIMARY_NAV: NavItem[] = [
  { en: 'About', hi: 'हमारे बारे में', mr: 'आमच्याविषयी', href: '/honesty' },
  { en: 'Employee', hi: 'कर्मचारी', mr: 'कर्मचारी', href: '/login' },
  { en: 'Employer', hi: 'नियोक्ता', mr: 'नियोक्ता', href: '/login?role=employer' },
  { en: 'Pensioner', hi: 'पेंशनभोगी', mr: 'पेन्शनधारक', href: '/login?role=pensioner' },
  { en: 'Legal Framework', hi: 'विधिक ढाँचा', mr: 'कायदेशीर चौकट', href: '/claim/PF-48291/explain' },
  { en: 'Resources', hi: 'संसाधन', mr: 'संसाधने', action: 'jargon' },
  { en: 'Opportunities', hi: 'अवसर', mr: 'संधी', href: '/readiness' },
];

export function AppShell({
  children,
  audioText,
  hideSidebar,
}: {
  children: React.ReactNode;
  audioText?: string;
  hideSidebar?: boolean;
}) {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isJargonOpen, setIsJargonOpen] = useState(false);
  const [isPassbookOpen, setIsPassbookOpen] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setSignedIn(Boolean(data.user)));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) =>
      setSignedIn(Boolean(session?.user))
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  // Restore the reader's text-size choice; the official portal forgets it on reload.
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem('pf-saathi-font-scale'));
      if (saved >= 0.9 && saved <= 1.15) setFontScale(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = `${16 * fontScale}px`;
    try {
      localStorage.setItem('pf-saathi-font-scale', String(fontScale));
    } catch {}
  }, [fontScale]);

  const isLandingPage = pathname === '/';
  const showSidebar = !hideSidebar && !isLandingPage;

  const langNames: Record<Language, { label: string; native: string; short: string }> = {
    en: { label: 'English', native: 'English', short: 'EN' },
    hi: { label: 'Hindi', native: 'हिन्दी', short: 'HI' },
    mr: { label: 'Marathi', native: 'मराठी', short: 'MR' },
  };

  const isHomeActive = pathname === '/' || pathname.startsWith('/readiness') || pathname.startsWith('/fix') || pathname.startsWith('/claim');
  const isGrievanceActive = pathname.includes('explain');
  const isHonestyActive = pathname === '/honesty';

  return (
    <div className="portal-root">
      <a href="#main-content" className="skip-link">
        {language === 'hi' ? 'मुख्य सामग्री पर जाएँ' : language === 'mr' ? 'मुख्य मजकुरावर जा' : 'Skip to main content'}
      </a>

      {/* Tricolour hairline — the one piece of ornament, and it earns its place. */}
      <div className="tricolour-rule" aria-hidden="true" />

      {/* TIER 1 — statutory identity left, every utility grouped right. */}
      <div className="govt-bar">
        <div className="govt-bar-inner">
          <div className="govt-bar-left">
            <IndiaEmblem size={13} />
            <span className="govt-text">
              भारत सरकार <span className="govt-sep">|</span>{' '}
              <span className="govt-text-full">
                Government of India · {language === 'hi' ? 'श्रम एवं रोजगार मंत्रालय' : language === 'mr' ? 'कामगार आणि रोजगार मंत्रालय' : 'Ministry of Labour & Employment'}
              </span>
              <span className="govt-text-short">Government of India</span>
            </span>
          </div>

          <div className="govt-bar-right">
            <span className="demo-badge">
              <span className="live-dot" />
              <span>Demo · EPFO 2026 Rules</span>
            </span>

            {/* Assistive tools live together: read aloud, text size, language. */}
            <div className="utility-cluster">
              <div className="a11y-group" role="group" aria-label="Text size">
                <button type="button" className="a11y-btn" onClick={() => setFontScale(0.9)} aria-pressed={fontScale === 0.9} title="Decrease text size">A<span className="a11y-sign">−</span></button>
                <button type="button" className="a11y-btn" onClick={() => setFontScale(1)} aria-pressed={fontScale === 1} title="Normal text size">A</button>
                <button type="button" className="a11y-btn" onClick={() => setFontScale(1.15)} aria-pressed={fontScale === 1.15} title="Increase text size">A<span className="a11y-sign">+</span></button>
              </div>

              {/* Everything else that changes how the page reads lives behind one
                  icon, so adding four settings costs the header one control. */}
              <A11yPanel onResetTextSize={() => setFontScale(1)} />

              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  className="lang-select-btn"
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  aria-expanded={langMenuOpen}
                  aria-label="Change Language"
                >
                  <Globe2 className="w-3.5 h-3.5" />
                  <span className="lang-label-full">{langNames[language].native}</span>
                  <span className="lang-label-short">{langNames[language].short}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {langMenuOpen && (
                  <div className="lang-menu" role="menu">
                    {(['en', 'hi', 'mr'] as Language[]).map(code => (
                      <button
                        key={code}
                        type="button"
                        role="menuitem"
                        className={`lang-option ${language === code ? 'selected' : ''}`}
                        onClick={() => {
                          setLanguage(code);
                          setLangMenuOpen(false);
                        }}
                      >
                        <span>{langNames[code].native}</span>
                        <small style={{ color: '#94a3b8' }}>({langNames[code].label})</small>
                        {language === code && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" style={{ marginLeft: 'auto' }} />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <header className="site-header">
        {/* TIER 2 — identity, and exactly one call to action. */}
        <div className="site-header-inner">
          <Link className="brand-lockup" href="/">
            <div className="brand-logo-wrap">
              <EpfoLogo size={38} />
            </div>
            <span className="brand-text">
              {/* One name, in the reader's language. The switcher handles the rest. */}
              <span className="brand-org">
                {language === 'en' ? 'Employees’ Provident Fund Organisation' : 'कर्मचारी भविष्य निधि संगठन'}
              </span>
              <span className="brand-tagline">
                {language === 'hi'
                  ? 'सामाजिक सुरक्षा का आपका प्रवेशद्वार'
                  : language === 'mr'
                  ? 'सामाजिक सुरक्षेचे तुमचे प्रवेशद्वार'
                  : 'Your Gateway to Social Security'}
              </span>
            </span>
            <span className="brand-mark">{t.portalTitle}</span>
          </Link>

          <AudioGuide textToRead={audioText} />

          {signedIn ? (
            <form action={signOut}>
              <button type="submit" className="login-btn ghost">
                <LogOut className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'साइन आउट' : language === 'mr' ? 'साइन आउट' : 'Sign out'}</span>
              </button>
            </form>
          ) : (
            <Link href="/login" className="login-btn">
              <LogIn className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'लॉगिन' : language === 'mr' ? 'लॉगिन' : 'Login'}</span>
            </Link>
          )}
        </div>

        {/* TIER 3 — wayfinding only. */}
        <nav className="primary-nav" aria-label="Primary">
          <div className="primary-nav-inner">
            {PRIMARY_NAV.map(item =>
              item.action === 'jargon' ? (
                <button key={item.en} type="button" className="primary-nav-link" onClick={() => setIsJargonOpen(true)}>
                  {language === 'hi' ? item.hi : language === 'mr' ? item.mr : item.en}
                </button>
              ) : (
                <Link
                  key={item.en}
                  href={item.href as string}
                  className={`primary-nav-link ${pathname === item.href ? 'active' : ''}`}
                >
                  {language === 'hi' ? item.hi : language === 'mr' ? item.mr : item.en}
                </Link>
              )
            )}
          </div>
        </nav>
      </header>

      {/* Main Layout Container with Desktop Side Panels */}
      <div className={`app-container ${isLandingPage || hideSidebar ? 'full-width-layout' : ''}`}>
        {/* Main interactive workflow column */}
        <main id="main-content" className="main-content-flow">
          {children}
        </main>

        {/* Desktop Knowledge & Rights Sidebar */}
        {showSidebar && (
          <aside className="desktop-sidebar">
            {/* Quick Statutory Card */}
            <div className="sidebar-card highlight-card">
              <div className="sidebar-card-title">
                <Scale className="w-4 h-4 text-amber-700" />
                <span>{language === 'hi' ? 'नागरिक कानूनी अधिकार' : language === 'mr' ? 'नागरिक कायदेशीर हक्क' : 'Statutory Settlement Guarantee'}</span>
              </div>
              <p className="sidebar-card-p">
                {language === 'hi'
                  ? 'ईपीएफ योजना 2026 के तहत पूर्ण क्लेम 20 दिनों में निपटाना अनिवार्य है। अकारण देरी पर 12% वार्षिक दंडात्मक ब्याज मिलता है।'
                  : language === 'mr'
                  ? 'ईपीएफ योजना २०२६ नुसार २० दिवसांत क्लेम निकाली निघणे आवश्यक आहे. अवाजवी विलंबावर १२% दंडात्मक व्याज देय आहे.'
                  : 'Under EPF Scheme 2026, complete claims must be settled within 20 days. Unjustified delays entitle members to 12% penal interest.'}
              </p>
              <Link href="/claim/PF-48291/explain" className="sidebar-link">
                <span>{language === 'hi' ? 'शिकायत प्रारूप व अधिकार देखें' : language === 'mr' ? 'तक्रार मसुदा व हक्क पहा' : 'View legal grievance builder'}</span>
                <span>→</span>
              </Link>
            </div>

            {/* Quick Passbook preview card. Signed-in only: pages like /offices
                and /honesty are public, and a balance has no business showing
                to someone who has not proved they own it. */}
            {signedIn === true && (
              <div className="sidebar-card">
                <div className="sidebar-card-stat">
                  <span className="sidebar-stat-label">
                    {language === 'hi' ? 'संचित पीएफ बैलेंस' : language === 'mr' ? 'संचित पीएफ रक्कम' : 'Accumulated PF'}
                  </span>
                  <span className="sidebar-stat-badge">
                    8.25% p.a.
                  </span>
                </div>
                <div className="sidebar-stat-amount">₹3,10,000</div>
                <p className="sidebar-stat-sub">
                  {language === 'hi' ? '₹2,32,500 निकासी योग्य · ₹77,500 सुरक्षित' : language === 'mr' ? '₹२,३२,५०० काढण्यायोग्य · ₹७७,५०० सुरक्षित' : '₹2,32,500 available · ₹77,500 protected'}
                </p>
                <button
                  type="button"
                  onClick={() => setIsPassbookOpen(true)}
                  className="sidebar-link"
                >
                  <Wallet className="w-3.5 h-3.5 text-blue-600" />
                  <span>{t.viewPassbook} →</span>
                </button>
              </div>
            )}

            {/* Official EPFO Links Card */}
            <div className="sidebar-card">
              <div className="sidebar-stat-label" style={{ marginBottom: '8px' }}>
                {language === 'hi' ? 'आधिकारिक ईपीएफओ पोर्टल' : language === 'mr' ? 'अधिकृत ईपीएफओ पोर्टल्स' : 'Official EPFO Portals'}
              </div>
              <ul className="official-links-list">
                <li>
                  <Link href="/offices">
                    <span>
                      {language === 'hi' ? 'अपना EPFO कार्यालय खोजें' : language === 'mr' ? 'तुमचे EPFO कार्यालय शोधा' : 'Find your EPFO office'}
                    </span>
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <a href="https://unifiedportal-mem.epfindia.gov.in/memberinterface/" target="_blank" rel="noopener noreferrer">
                    <span>Unified Member Portal (UAN)</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </li>
                <li>
                  <a href="https://passbook.epfindia.gov.in/MemberPassBook/Login" target="_blank" rel="noopener noreferrer">
                    <span>Member Passbook Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </li>
                <li>
                  <a href="https://epfigms.gov.in/" target="_blank" rel="noopener noreferrer">
                    <span>EPFiGMS Grievance Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        )}
      </div>

      {/* Mobile Sticky Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        <Link href="/" className={`mobile-nav-item ${isHomeActive && !pathname.includes('explain') ? 'active' : ''}`}>
          <Home className="mobile-nav-icon" />
          <span className="mobile-nav-label">{language === 'hi' ? 'होम' : language === 'mr' ? 'होम' : 'Home'}</span>
        </Link>
        <button type="button" onClick={() => setIsPassbookOpen(true)} className="mobile-nav-item">
          <Wallet className="mobile-nav-icon" />
          <span className="mobile-nav-label">{language === 'hi' ? 'पासबुक' : language === 'mr' ? 'पासबुक' : 'Passbook'}</span>
        </button>
        <button type="button" onClick={() => setIsJargonOpen(true)} className="mobile-nav-item">
          <BookOpen className="mobile-nav-icon" />
          <span className="mobile-nav-label">{language === 'hi' ? 'शब्दावली' : language === 'mr' ? 'सोपे शब्द' : 'Jargon'}</span>
        </button>
        <Link href="/claim/PF-48291/explain" className={`mobile-nav-item ${isGrievanceActive ? 'active' : ''}`}>
          <Scale className="mobile-nav-icon" />
          <span className="mobile-nav-label">{language === 'hi' ? 'अधिकार' : language === 'mr' ? 'हक्क' : 'Rights'}</span>
        </Link>
        <Link href="/honesty" className={`mobile-nav-item ${isHonestyActive ? 'active' : ''}`}>
          <FileText className="mobile-nav-icon" />
          <span className="mobile-nav-label">Audit</span>
        </Link>
      </nav>

      {/* Mobile-Friendly Global Footer */}
      <footer className="portal-footer">
        <div className="portal-footer-inner">
          <div className="footer-top">
            <div className="flex items-center gap-2 footer-trust-badge">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <strong className="footer-trust-title">{t.privacyNotice}</strong>
            </div>
            <p className="footer-trust-sub">
              {t.privacyNoticeSub}
            </p>
          </div>

          <div className="footer-bottom">
            <div className="footer-copy">
              © 2026 PF Saathi · Built for the <em>Build What Moves India</em> Hackathon.
            </div>
            <div className="footer-links">
              <Link href="/honesty" className="footer-link">
                Honesty & JSON Audit
              </Link>
              <button
                type="button"
                onClick={() => setIsJargonOpen(true)}
                className="footer-link"
              >
                {t.tabJargon}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <JargonBusterModal isOpen={isJargonOpen} onClose={() => setIsJargonOpen(false)} />
      <PassbookDrawer isOpen={isPassbookOpen} onClose={() => setIsPassbookOpen(false)} />
    </div>
  );
}
