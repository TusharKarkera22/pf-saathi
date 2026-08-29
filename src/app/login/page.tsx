'use client';

import React, { Suspense, useActionState, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  User,
} from 'lucide-react';
import { AppShell } from '../_components/app-shell';
import { useLanguage } from '../_components/language-context';
import { signIn, signUp, type AuthState } from './actions';

const DEMO_ACCOUNTS = [
  {
    email: 'ramesh@demo.pfsaathi.in',
    label: 'Ramesh Sutar',
    case: 'Money never arrived',
    blurb: 'Portal says Settled. The bank got nothing — a bounced NEFT nobody retried.',
  },
  {
    email: 'rekha@demo.pfsaathi.in',
    label: 'Rekha Pawar',
    case: 'Stuck with no reason',
    blurb: '28 days in Under Process, past the 20-day legal limit, no explanation given.',
  },
  {
    email: 'imran@demo.pfsaathi.in',
    label: 'Imran Shaikh',
    case: 'Rejected wrongly',
    blurb: 'Transfer refused over a one-day overlap EPFO itself told offices to ignore.',
  },
];

const DEMO_PASSWORD = 'SaathiDemo2026';

function LoginView() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();
  const next = searchParams.get('next') ?? '/dashboard';

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const initial: AuthState = {};
  const [signInState, signInAction, signingIn] = useActionState(signIn, initial);
  const [signUpState, signUpAction, signingUp] = useActionState(signUp, initial);

  const state = mode === 'signin' ? signInState : signUpState;
  const pending = mode === 'signin' ? signingIn : signingUp;

  const pendingLabel =
    mode === 'signin'
      ? language === 'hi'
        ? 'साइन इन हो रहा है…'
        : language === 'mr'
        ? 'साइन इन होत आहे…'
        : 'Signing in…'
      : language === 'hi'
      ? 'खाता बन रहा है…'
      : language === 'mr'
      ? 'खाते तयार होत आहे…'
      : 'Creating account…';

  const useDemo = (demoEmail: string) => {
    setMode('signin');
    setEmail(demoEmail);
    setPassword(DEMO_PASSWORD);
  };

  return (
    <div className="auth-layout">
      {/* Identity and trust — no member data, nobody is signed in yet */}
      <aside className="auth-aside">
        <div className="auth-aside-top">
          <span className="auth-aside-tag">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Secure Unified Authentication Gateway</span>
          </span>
          <h1 className="auth-aside-title">{t.loginTitle}</h1>
          <p className="auth-aside-sub">
            {language === 'hi'
              ? 'अपने ईमेल और पासवर्ड से साइन इन करें।'
              : language === 'mr'
              ? 'तुमच्या ईमेल आणि पासवर्डने साइन इन करा.'
              : 'Sign in with your email and password.'}
          </p>
        </div>

        {/* The three people this portal exists for — member, employer, pensioner.
            Bleeds to the panel edges and fades into the navy at top and bottom. */}
        <figure className="auth-aside-figure">
          <Image
            src="/assets/auth-members.jpg"
            alt="An EPF member, an employer and an EPS-95 pensioner"
            fill
            sizes="(min-width: 940px) 640px, 100vw"
            priority
          />
        </figure>

        <ul className="auth-assurances">
          <li>
            <Lock className="w-4 h-4" />
            <div>
              <strong>
                {language === 'hi'
                  ? 'हम कभी ओटीपी या आधार नहीं माँगते'
                  : language === 'mr'
                  ? 'आम्ही कधीही ओटीपी किंवा आधार विचारत नाही'
                  : 'We never ask for your OTP or Aadhaar'}
              </strong>
              <span>
                {language === 'hi'
                  ? 'न बैंक विवरण। कोई भी ऐसा माँगे तो वह धोखाधड़ी है।'
                  : language === 'mr'
                  ? 'ना बँक तपशील. कोणी मागितल्यास ती फसवणूक आहे.'
                  : 'Nor your bank details. Anyone who asks is defrauding you.'}
              </span>
            </div>
          </li>
          <li>
            <Info className="w-4 h-4" />
            <div>
              <strong>
                {language === 'hi'
                  ? 'आपका यूएएन हमेशा छिपा रहता है'
                  : language === 'mr'
                  ? 'तुमचा युएएन नेहमी लपवलेला असतो'
                  : 'Your UAN stays masked throughout'}
              </strong>
              <span>
                {language === 'hi'
                  ? 'हर स्क्रीन पर केवल अंतिम अंक दिखते हैं।'
                  : language === 'mr'
                  ? 'प्रत्येक स्क्रीनवर फक्त शेवटचे अंक दिसतात.'
                  : 'Only the last digits appear on any screen.'}
              </span>
            </div>
          </li>
          <li>
            <CheckCircle2 className="w-4 h-4" />
            <div>
              <strong>
                {language === 'hi'
                  ? 'ईपीएफ योजना 2026 के नियमों पर आधारित'
                  : language === 'mr'
                  ? 'ईपीएफ योजना २०२६ च्या नियमांवर आधारित'
                  : 'Built on EPF Scheme 2026 rules'}
              </strong>
              <span>
                {language === 'hi'
                  ? '20 दिन की वैधानिक सीमा और 12% दंडात्मक ब्याज सहित।'
                  : language === 'mr'
                  ? '२० दिवसांची वैधानिक मर्यादा आणि १२% दंडात्मक व्याजासह.'
                  : 'Including the 20-day statutory limit and 12% penal interest.'}
              </span>
            </div>
          </li>
        </ul>

        <a className="auth-helpline" href="tel:14470">
          <Smartphone className="w-4 h-4" />
          <span>
            {language === 'hi' ? 'ईपीएफओ हेल्पलाइन' : language === 'mr' ? 'ईपीएफओ हेल्पलाइन' : 'EPFO helpline'} · 14470
          </span>
        </a>
      </aside>

      <section className="auth-main">
        <div className="auth-card">
          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              className={`auth-tab ${mode === 'signin' ? 'active' : ''}`}
              onClick={() => setMode('signin')}
            >
              {language === 'hi' ? 'साइन इन' : language === 'mr' ? 'साइन इन' : 'Sign in'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
              onClick={() => setMode('signup')}
            >
              {language === 'hi' ? 'नया खाता' : language === 'mr' ? 'नवीन खाते' : 'Create account'}
            </button>
          </div>

          <form
            action={mode === 'signin' ? signInAction : signUpAction}
            className="auth-form"
            aria-busy={pending}
          >
            {/* Signing in is a round-trip to the auth server and takes seconds on
                mobile data. A fieldset is the platform's own way to freeze every
                control inside it at once — the submit button keeps rendering its
                own spinner regardless. */}
            <fieldset className="auth-fieldset" disabled={pending}>
            <input type="hidden" name="next" value={next} />

            {mode === 'signup' && (
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">
                  <User className="w-3.5 h-3.5 text-blue-600" />
                  <span>{language === 'hi' ? 'पूरा नाम' : language === 'mr' ? 'पूर्ण नाव' : 'Full name'}</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className="form-input"
                  autoComplete="name"
                  placeholder="As printed on your Aadhaar"
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                <span>{language === 'hi' ? 'ईमेल पता' : language === 'mr' ? 'ईमेल पत्ता' : 'Email address'}</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <KeyRound className="w-3.5 h-3.5 text-blue-600" />
                <span>{language === 'hi' ? 'पासवर्ड' : language === 'mr' ? 'पासवर्ड' : 'Password'}</span>
              </label>
              <div className="input-with-action">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  placeholder={mode === 'signup' ? 'At least 8 characters' : 'Your password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="input-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 text-slate-500" />
                  ) : (
                    <Eye className="w-4 h-4 text-slate-500" />
                  )}
                </button>
              </div>
            </div>

            {state.error && (
              <p className="auth-message error" role="alert">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{state.error}</span>
              </p>
            )}

            {state.notice && (
              <p className="auth-message notice" role="status">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{state.notice}</span>
              </p>
            )}

            <button type="submit" className="auth-submit" disabled={pending}>
              {pending ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{pendingLabel}</span>
                </>
              ) : (
                <>
                  <span>
                    {mode === 'signin'
                      ? language === 'hi'
                        ? 'साइन इन करें'
                        : language === 'mr'
                        ? 'साइन इन करा'
                        : 'Sign in'
                      : language === 'hi'
                      ? 'खाता बनाएं'
                      : language === 'mr'
                      ? 'खाते तयार करा'
                      : 'Create account'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
            </fieldset>

            {/* Announced to screen readers, which otherwise get no signal that
                anything is happening for the whole wait. */}
            <span role="status" aria-live="polite" className="sr-only">
              {pending ? pendingLabel : ''}
            </span>
          </form>
        </div>

        {/* Demonstrator logins */}
        <div className="auth-demo">
          <div className="auth-demo-head">
            <strong>
              {language === 'hi'
                ? 'मूल्यांकन के लिए डेमो खाते'
                : language === 'mr'
                ? 'मूल्यांकनासाठी डेमो खाती'
                : 'Demonstrator logins'}
            </strong>
            <span>
              {language === 'hi'
                ? 'सिंथेटिक डेटा · कोई वास्तविक सदस्य नहीं'
                : language === 'mr'
                ? 'सिंथेटिक डेटा · खरा सभासद नाही'
                : 'Synthetic data · not real members'}
            </span>
          </div>

          {DEMO_ACCOUNTS.map(acct => (
            <button
              key={acct.email}
              type="button"
              className="auth-demo-row"
              disabled={pending}
              onClick={() => useDemo(acct.email)}
            >
              <span className="auth-demo-copy">
                <span className="auth-demo-name">
                  <strong>{acct.label}</strong>
                  <span className="auth-demo-case">{acct.case}</span>
                </span>
                <span>{acct.blurb}</span>
                <code>{acct.email}</code>
              </span>
              <span className="auth-demo-fill">
                {language === 'hi' ? 'भरें' : language === 'mr' ? 'भरा' : 'Fill'}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}

          <p className="auth-demo-pass">
            {language === 'hi' ? 'दोनों का पासवर्ड' : language === 'mr' ? 'दोन्हींचा पासवर्ड' : 'Password for both'}:{' '}
            <code>{DEMO_PASSWORD}</code>
          </p>
        </div>

        <div className="auth-backlink">
          <Link href="/" className="quiet-link">
            ←{' '}
            {language === 'hi'
              ? 'मुख्य द्वार पर वापस जाएं'
              : language === 'mr'
              ? 'मुख्य प्रवेशद्वारावर परत जा'
              : 'Back to Official EPFO Gateway'}
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function LoginPage() {
  return (
    <AppShell hideSidebar>
      <Suspense fallback={null}>
        <LoginView />
      </Suspense>
    </AppShell>
  );
}
