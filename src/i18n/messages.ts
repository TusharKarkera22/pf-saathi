export type Language = 'en' | 'hi' | 'mr';

export interface Translations {
  // Navigation & Shell
  portalTitle: string;
  govtOfIndia: string;
  epfoFull: string;
  demoNotice: string;
  demoNoticeSub: string;
  tabEmployees: string;
  tabPensioners: string;
  tabEmployers: string;
  tabGrievance: string;
  tabPassbook: string;
  tabJargon: string;
  listenGuide: string;
  listening: string;
  stopAudio: string;
  privacyNotice: string;
  privacyNoticeSub: string;
  freeServiceNotice: string;

  // Home / Money Map
  greeting: string;
  readyToday: string;
  availableLabel: string;
  availableLede: string;
  staysProtected: string;
  earningInterest: string;
  blockerAlertTitle: string;
  blockerAlertDesc: string;
  seeClaimPath: string;
  updatedJustNow: string;
  viewPassbook: string;
  quickCheckTenure: string;
  quickCheckKyc: string;
  fastLaneEligible: string;
  fastLaneDesc: string;

  // Readiness / Check
  readinessTitle: string;
  readinessSubtitle: string;
  riskHigh: string;
  riskLow: string;
  checkAadhaar: string;
  checkPan: string;
  checkTenure: string;
  checkUan: string;
  nameMismatchTitle: string;
  nameMismatchDetail: string;
  fixInTwoTaps: string;
  fixThisNow: string;

  // Fix Name
  fixTitle: string;
  fixSubtitle: string;
  pfRecord: string;
  bankRecord: string;
  matchesAadhaar: string;
  needsMatch: string;
  riskReduced: string;
  riskReducedDetail: string;
  matchDetailsBtn: string;
  choosePurposeBtn: string;
  backToRecord: string;

  // New Claim
  purposeTitle: string;
  purposeSubtitle: string;
  purposeMedical: string;
  purposeMedicalDesc: string;
  purposeHouse: string;
  purposeHouseDesc: string;
  purposeUrgent: string;
  purposeUrgentDesc: string;
  purposeEducation: string;
  purposeEducationDesc: string;
  howMuchNeed: string;
  fastLaneNotice: string;
  fastLaneExpect: string;
  continueWithAmount: string;

  // Tracker
  trackerTitle: string;
  trackerAmount: string;
  onTrackDay2: string;
  breachStatus: string;
  moneyExpectedDate: string;
  day21Notice: string;
  stageReceived: string;
  stageReceivedTime: string;
  stageReceivedDesc: string;
  stageChecked: string;
  stageCheckedTime: string;
  stageCheckedDesc: string;
  stageApproved: string;
  stageApprovedTime: string;
  stageApprovedDesc: string;
  stageSent: string;
  stageBank: string;
  jumpToDay21: string;
  seeWhatToDo: string;

  // Explain / Grievance
  explainTitle: string;
  explainSubtitle: string;
  penalInterestTitle: string;
  penalInterestDesc: string;
  grievanceReady: string;
  copyGrievance: string;
  copied: string;
  grievanceDraftText: string;

  // Honesty
  honestyTitle: string;
  honestySubtitle: string;
  worksToday: string;
  safelySimulated: string;
  judgeView: string;

  // Landing Page & Personas
  landingHeroTitle: string;
  landingHeroSubtitle: string;
  landingStatsFund: string;
  landingStatsMembers: string;
  landingStatsFastLane: string;
  landingStatsInterest: string;
  landingWhoAreYou: string;
  landingWhoAreYouSub: string;
  personaMemberTitle: string;
  personaMemberSubtitle: string;
  personaMemberCta: string;
  personaEmployerTitle: string;
  personaEmployerSubtitle: string;
  personaEmployerCta: string;
  personaPensionerTitle: string;
  personaPensionerSubtitle: string;
  personaPensionerCta: string;
  personaIWTitle: string;
  personaIWSubtitle: string;
  personaIWCta: string;
  landingQuickServices: string;
  quickTrackClaim: string;
  quickTrackClaimSub: string;
  quickPassbook: string;
  quickPassbookSub: string;
  quickGrievance: string;
  quickGrievanceSub: string;
  quickHelpdesk: string;
  quickHelpdeskSub: string;
  landingReformsTitle: string;
  landingReform1: string;
  landingReform2: string;
  landingReform3: string;
  schemesTitle: string;
  schemesSub: string;
  schemeEpfTitle: string;
  schemeEpfTag: string;
  schemeEpfDesc: string;
  schemeEpsTitle: string;
  schemeEpsTag: string;
  schemeEpsDesc: string;
  schemeEdliTitle: string;
  schemeEdliTag: string;
  schemeEdliDesc: string;
  nanTitle: string;
  nanDesc: string;

  // Login Portal
  loginTitle: string;
  loginSubtitle: string;
  loginTabMember: string;
  loginTabEmployer: string;
  loginTabPensioner: string;
  loginUanLabel: string;
  loginPasswordLabel: string;
  loginDemoWorkerBadge: string;
  loginDemoWorkerTitle: string;
  loginDemoWorkerDesc: string;
  loginDemoWorkerBtn: string;
  loginSubmitBtn: string;
  loginRememberMe: string;
  loginForgot: string;
}

export const MESSAGES: Record<Language, Translations> = {
  en: {
    portalTitle: 'PF Saathi',
    govtOfIndia: 'Employees’ Provident Fund Organisation · Ministry of Labour & Employment',
    epfoFull: 'Employees’ Provident Fund Organisation (EPFO)',
    demoNotice: 'Demonstrator System · Built on EPFO Rules & EPF Scheme 2026',
    demoNoticeSub: 'Synthetic scenario for Rekha Pawar. No live credentials required.',
    tabEmployees: 'For Members',
    tabPensioners: 'For Pensioners (EPS)',
    tabEmployers: 'For Employers',
    tabGrievance: 'EPFiGMS & Rights',
    tabPassbook: 'Passbook & Growth',
    tabJargon: 'Jargon Buster',
    listenGuide: 'Listen to Saathi',
    listening: 'Playing voice guidance...',
    stopAudio: 'Stop audio',
    privacyNotice: 'Your information stays 100% private',
    privacyNoticeSub: 'PF Saathi never asks for your password, OTP, Aadhaar, or bank credentials.',
    freeServiceNotice: 'This assistance is completely free. Never pay agents or middlemen.',

    // Landing Page
    landingHeroTitle: 'Employees’ Provident Fund Organisation',
    landingHeroSubtitle: 'Social Security, Retirement Protection & Fast-Lane Benefits for India’s 7+ Crore Workforce.',
    landingStatsFund: '₹24 Lakh Cr Fund',
    landingStatsMembers: '7.2 Cr Active Members',
    landingStatsFastLane: '₹5 Lakh Auto-Settlement',
    landingStatsInterest: '8.25% Annual Interest',
    landingWhoAreYou: 'Choose Your Service Portal',
    landingWhoAreYouSub: 'Select your category to access member services, employer compliance, or pension tracking.',
    personaMemberTitle: 'For Employees & Members',
    personaMemberSubtitle: 'Check PF Balance, E-Passbook, 1-Tap Joint Declaration, Fast-Lane Advance & Claim Tracker.',
    personaMemberCta: 'Member Login / Enter Saathi →',
    personaEmployerTitle: 'For Employers & Establishments',
    personaEmployerSubtitle: 'Online Registration, Monthly ECR Return Filing, PMRPY Subsidies & Compliance Verification.',
    personaEmployerCta: 'Employer Portal →',
    personaPensionerTitle: 'For Pensioners (EPS-95)',
    personaPensionerSubtitle: 'Digital Life Certificate (Jeevan Pramaan), PPO Status & Monthly Pension Passbook.',
    personaPensionerCta: 'Pensioner Portal →',
    personaIWTitle: 'International Workers',
    personaIWSubtitle: 'Certificate of Coverage (COC) & Bilateral Social Security Agreements (SSA).',
    personaIWCta: 'IW Portal →',
    landingQuickServices: 'Quick Civic Services',
    quickTrackClaim: 'Track Claim Status',
    quickTrackClaimSub: 'Real-time 5-stage timeline tracker',
    quickPassbook: 'Member E-Passbook',
    quickPassbookSub: 'Member & employer share with 8.25% interest',
    quickGrievance: 'EPFiGMS Grievance & Rights',
    quickGrievanceSub: 'Enforce statutory 20-Day settlement limit',
    quickHelpdesk: '24x7 Helpdesk (14470)',
    quickHelpdeskSub: 'Toll-free EPFO citizen helpline & WhatsApp',
    landingReformsTitle: 'EPFO 2026 Citizen Direct Reforms',
    landingReform1: '₹5 Lakh Auto-Settlement Ceiling — 72-hour direct bank credit for medical and urgent needs without human queue.',
    landingReform2: 'Statutory 20-Day Settlement Mandate — 12% penal interest entitled to members for unjustified processing delays.',
    landingReform3: '1-Tap Digital Joint Declaration — Resolve bank name and clerical record discrepancies online in seconds.',
    schemesTitle: 'The Three Pillars of Social Security',
    schemesSub: 'Statutory retirement, pension, and life insurance benefits managed under the EPF & MP Act 1952.',
    schemeEpfTitle: 'EPF Scheme 1952',
    schemeEpfTag: 'Provident Fund (Wealth Accumulation)',
    schemeEpfDesc: 'Guaranteed retirement savings earning 8.25% compound annual interest. Enables partial advance withdrawals for medical emergencies (68J), housing (68B), and education/marriage (68K) with zero penalty.',
    schemeEpsTitle: 'EPS Scheme 1995',
    schemeEpsTag: 'Pension Scheme (Retirement Security)',
    schemeEpsDesc: 'Lifelong monthly pension for organized workforce with widow, orphan, and disability pension coverage. Handed over on retirement day under the Prayaas initiative.',
    schemeEdliTitle: 'EDLI Scheme 1976',
    schemeEdliTag: 'Life Insurance (Free Family Cover)',
    schemeEdliDesc: 'Complimentary life insurance coverage up to ₹7,00,000 paid to family nominees in the event of demise during active service. 100% employer-funded with zero worker deduction.',
    nanTitle: 'Nidhi Aapke Nikat 2.0',
    nanDesc: 'Nationwide district-level citizen outreach and grievance redressal camps organized on the 27th of every month across all 700+ districts in India.',

    // Login Portal
    loginTitle: 'EPFO Unified Citizen Sign-In',
    loginSubtitle: 'Sign in with your Universal Account Number (UAN) or choose a simulated persona.',
    loginTabMember: 'Member / Employee (UAN)',
    loginTabEmployer: 'Employer (Establishment ID)',
    loginTabPensioner: 'Pensioner (PPO)',
    loginUanLabel: 'Universal Account Number (UAN)',
    loginPasswordLabel: 'Password / Aadhaar OTP',
    loginDemoWorkerBadge: 'RECOMMENDED EVALUATION PERSONA',
    loginDemoWorkerTitle: 'Sign in as Rekha Pawar (Worker Persona)',
    loginDemoWorkerDesc: 'Factory Operator · ₹3,10,000 Total PF · ₹2,32,500 Available · 1 Name Mismatch Blocker',
    loginDemoWorkerBtn: 'Enter PF Saathi Companion as Rekha →',
    loginSubmitBtn: 'Sign In to Member Portal',
    loginRememberMe: 'Remember UAN on this device',
    loginForgot: 'Forgot Password / Activate UAN?',

    greeting: 'Namaskar, Rekha',
    readyToday: 'Ready for advance',
    availableLabel: 'Available for your next step',
    availableLede: 'This is the verified PF money you can withdraw today without penalty.',
    staysProtected: 'stays protected',
    earningInterest: 'Remains in your PF account earning 8.25% compound annual interest.',
    blockerAlertTitle: 'Bank name needs a quick match',
    blockerAlertDesc: 'EPFO says "REKHA PAWAR" · Bank says "REKHA S PAWAR". Fix before submitting.',
    seeClaimPath: 'See my claim path',
    updatedJustNow: 'Updated with latest EPFO rules',
    viewPassbook: 'View Passbook Breakdown',
    quickCheckTenure: '9 Years Service',
    quickCheckKyc: 'KYC 100% Seeded',
    fastLaneEligible: '72hr Auto-Settlement Eligible',
    fastLaneDesc: 'Claims under ₹5 Lakh are processed automatically without manual queue.',

    readinessTitle: 'Your Record Check',
    readinessSubtitle: 'We check the 5 common clerical issues that cause 1 in 5 claims to get rejected.',
    riskHigh: 'HIGH REJECTION RISK',
    riskLow: 'READY · ZERO BLOCKERS',
    checkAadhaar: 'Aadhaar linked and verified with UIDAI',
    checkPan: 'PAN linked and verified with Income Tax Dept',
    checkTenure: '9 years of continuous qualifying service',
    checkUan: 'Single active UAN, no duplicate member IDs',
    nameMismatchTitle: "Bank name doesn't match",
    nameMismatchDetail: 'EPFO: REKHA PAWAR · Bank: REKHA S PAWAR (Middle name discrepancy)',
    fixInTwoTaps: 'Fix in 2 taps',
    fixThisNow: 'Fix this mismatch now',

    fixTitle: 'Your name needs to match',
    fixSubtitle: 'Minor name mismatches are the #1 cause of rejection. You can resolve it right now.',
    pfRecord: 'EPFO UAN Record',
    bankRecord: 'Bank Passbook Record',
    matchesAadhaar: 'Matches Aadhaar',
    needsMatch: 'Needs self-match',
    riskReduced: 'Rejection Risk: HIGH → ZERO',
    riskReducedDetail: 'Your bank name is now matched. Ready for instant auto-settlement.',
    matchDetailsBtn: 'Match my details (1-tap fix)',
    choosePurposeBtn: 'Choose why you need money',
    backToRecord: 'Back to record check',

    purposeTitle: 'What do you need the money for?',
    purposeSubtitle: 'Select in everyday language. We map it to the right EPFO rule with no jargon.',
    purposeMedical: 'Hospital or Medical Emergency',
    purposeMedicalDesc: 'For treatment of yourself, spouse, children, or parents.',
    purposeHouse: 'Housing or Home Loan Repayment',
    purposeHouseDesc: 'Buying, building, repairing a home, or repaying housing loan.',
    purposeUrgent: 'Urgent Personal / Illness Need',
    purposeUrgentDesc: 'No bill proofs required up to eligible advance ceiling.',
    purposeEducation: 'Higher Education or Marriage',
    purposeEducationDesc: 'For post-matriculation studies or wedding expenses.',
    howMuchNeed: 'How much do you need?',
    fastLaneNotice: 'Fast-Lane Auto-Settlement Eligible (< ₹5,00,000)',
    fastLaneExpect: 'Expected in your bank account in ~3 working days (by Tue 25 Aug).',
    continueWithAmount: 'Continue with',

    trackerTitle: 'PF Claim Status',
    trackerAmount: '₹90,000',
    onTrackDay2: 'On Track · Fast-Lane Day 2',
    breachStatus: 'Statutory 20-Day Limit Exceeded',
    moneyExpectedDate: 'Expected credit: Tue 25 Aug (Direct Bank Transfer via NPCI)',
    day21Notice: 'Day 21 of your claim. Past the 20-day legal deadline under EPF Scheme 2026.',
    stageReceived: 'Received by EPFO Server',
    stageReceivedTime: '21 Aug, 11:42 AM',
    stageReceivedDesc: 'Application digitally registered with UAN timestamp.',
    stageChecked: 'Automated KYC & Rule Clearance',
    stageCheckedTime: '21 Aug, 11:43 AM',
    stageCheckedDesc: 'Bank details, Aadhaar match, and eligibility passed auto-checks.',
    stageApproved: 'Disbursal Queue & Authorization',
    stageApprovedTime: 'In progress',
    stageApprovedDesc: 'Field Office clearing payment sanction. Nothing required from you.',
    stageSent: 'Payment Dispatched via NEFT/NPCI',
    stageBank: 'Credited to Bank Account',
    jumpToDay21: 'Demo: Simulate Day 21 delay',
    seeWhatToDo: 'See your legal rights & draft grievance',

    explainTitle: 'Day 21: You can follow up now',
    explainSubtitle: 'Under the EPF Scheme 2026, claims must be settled within 20 days. You have legal backing.',
    penalInterestTitle: '12% Annual Penal Interest Applies',
    penalInterestDesc: 'If the delay is unjustified, penal interest is recoverable from the responsible Commissioner.',
    grievanceReady: 'Pre-filled EPFiGMS Grievance Draft',
    copyGrievance: 'Copy grievance text',
    copied: 'Copied to clipboard!',
    grievanceDraftText:
      'My PF advance claim PF-48291 was submitted on 21 August 2026 and remains pending after 20 days without any deficiency memo. Under the EPF Scheme 2026, complete claims must be settled within 20 days. Please arrange immediate settlement along with the applicable 12% penal interest for unjustified delay.',

    honestyTitle: 'Built Honestly · Clear Boundaries',
    honestySubtitle: 'PF Saathi is an independent citizen companion. Understand what is real vs simulated.',
    worksToday: 'Deterministic Rules Engine (Real)',
    safelySimulated: 'Safe Interactive Sandbox (Simulated)',
    judgeView: 'Inspection Payload (JSON)',
  },
  hi: {
    portalTitle: 'पीएफ साथी',
    govtOfIndia: 'कर्मचारी भविष्य निधि संगठन · श्रम एवं रोजगार मंत्रालय',
    epfoFull: 'कर्मचारी भविष्य निधि संगठन (EPFO)',
    demoNotice: 'प्रदर्शन प्रणाली · ईपीएफओ नियम और ईपीएफ योजना 2026 पर आधारित',
    demoNoticeSub: 'रेखा पवार के लिए सुरक्षित सिमुलेशन। कोई वास्तविक पासवर्ड या ओटीपी आवश्यक नहीं।',
    tabEmployees: 'कर्मचारियों के लिए',
    tabPensioners: 'पेंशनभोगियों के लिए (EPS)',
    tabEmployers: 'नियोक्ताओं के लिए',
    tabGrievance: 'शिकायत व कानूनी अधिकार',
    tabPassbook: 'पासबुक व ब्याज',
    tabJargon: 'शब्दावली सरलक',
    listenGuide: 'साथी से सुनें',
    listening: 'आवाज़ में दिशा-निर्देश चल रहा है...',
    stopAudio: 'ऑडियो रोकें',
    privacyNotice: 'आपकी जानकारी 100% सुरक्षित है',
    privacyNoticeSub: 'पीएफ साथी कभी भी आपका पासवर्ड, ओटीपी, आधार या बैंक विवरण नहीं मांगता।',
    freeServiceNotice: 'यह सहायता पूरी तरह निःशुल्क है। किसी भी दलाल को पैसे न दें।',

    // Landing Page
    landingHeroTitle: 'कर्मचारी भविष्य निधि संगठन',
    landingHeroSubtitle: 'भारत के 7+ करोड़ श्रमिकों के लिए सामाजिक सुरक्षा, पेंशन संरक्षण एवं त्वरित लाभ।',
    landingStatsFund: '₹24 लाख करोड़ निधि',
    landingStatsMembers: '7.2 करोड़ सक्रिय सदस्य',
    landingStatsFastLane: '₹5 लाख ऑटो-सेटलमेंट',
    landingStatsInterest: '8.25% वार्षिक ब्याज',
    landingWhoAreYou: 'अपना सेवा पोर्टल चुनें',
    landingWhoAreYouSub: 'कर्मचारी सेवाओं, नियोक्ता अनुपालन या पेंशन ट्रैकिंग के लिए अपनी श्रेणी चुनें।',
    personaMemberTitle: 'कर्मचारियों एवं सदस्यों के लिए',
    personaMemberSubtitle: 'पीएफ बैलेंस देखें, ई-पासबुक, 1-टैप जॉइंट डिक्लेरेशन, फास्ट-लेन अग्रिम एवं क्लेम ट्रैकर।',
    personaMemberCta: 'सदस्य लॉगिन / साथी में प्रवेश करें →',
    personaEmployerTitle: 'नियोक्ताओं एवं प्रतिष्ठानों के लिए',
    personaEmployerSubtitle: 'ऑनलाइन पंजीकरण, मासिक ईसीआर रिटर्न फाइलिंग, पीएमआरपीवाई सब्सिडी एवं अनुपालन।',
    personaEmployerCta: 'नियोक्ता पोर्टल →',
    personaPensionerTitle: 'पेंशनभोगियों के लिए (EPS-95)',
    personaPensionerSubtitle: 'डिजिटल जीवन प्रमाण पत्र (जीवन प्रमाण), पीपीओ स्थिति एवं मासिक पेंशन पासबुक।',
    personaPensionerCta: 'पेंशनभोगी पोर्टल →',
    personaIWTitle: 'अंतर्राष्ट्रीय श्रमिक',
    personaIWSubtitle: 'सर्टिफिकेट ऑफ कवरेज (सीओसी) एवं द्विपक्षीय सामाजिक सुरक्षा समझौते।',
    personaIWCta: 'अंतर्राष्ट्रीय पोर्टल →',
    landingQuickServices: 'त्वरित नागरिक सेवाएं',
    quickTrackClaim: 'क्लेम स्थिति ट्रैक करें',
    quickTrackClaimSub: 'रियल-टाइम 5-चरणीय ट्रैकर',
    quickPassbook: 'सदस्य ई-पासबुक',
    quickPassbookSub: 'कर्मचारी एवं नियोक्ता अंश 8.25% ब्याज सहित',
    quickGrievance: 'EPFiGMS शिकायत व अधिकार',
    quickGrievanceSub: '20-दिवसीय वैधानिक निपटान सीमा लागू करें',
    quickHelpdesk: '24x7 हेल्पलाइन (14470)',
    quickHelpdeskSub: 'टोल-फ्री ईपीएफओ नागरिक हेल्पलाइन व व्हाट्सएप',
    landingReformsTitle: 'ईपीएफओ 2026 नागरिक प्रत्यक्ष सुधार',
    landingReform1: '₹5 लाख ऑटो-सेटलमेंट सीमा — चिकित्सा व आपातकालीन जरूरतों के लिए 72 घंटे में बिना मानवीय कतार के सीधा बैंक ट्रांसफर।',
    landingReform2: '20-दिवसीय वैधानिक निपटान गारंटी — अकारण देरी पर सदस्यों को 12% वार्षिक दंडात्मक ब्याज का अधिकार।',
    landingReform3: '1-टैप डिजिटल जॉइंट डिक्लेरेशन — बैंक नाम व रिकॉर्ड की विसंगतियों को कुछ ही सेकंड में ऑनलाइन ठीक करें।',
    schemesTitle: 'सामाजिक सुरक्षा के तीन मुख्य स्तंभ',
    schemesSub: 'कर्मचारी भविष्य निधि एवं प्रकीर्ण उपबंध अधिनियम, 1952 के तहत वैधानिक सेवानिवृत्ति, पेंशन व जीवन बीमा लाभ।',
    schemeEpfTitle: 'ईपीएफ योजना 1952',
    schemeEpfTag: 'भविष्य निधि (सुरक्षित पूंजी संचय)',
    schemeEpfDesc: '8.25% वार्षिक चक्रवृद्धि ब्याज के साथ सुरक्षित बचत। बीमारी (68J), मकान निर्माण (68B), व शिक्षा/विवाह (68K) के लिए बिना किसी पेनाल्टी के आंशिक अग्रिम निकासी।',
    schemeEpsTitle: 'ईपीएस योजना 1995',
    schemeEpsTag: 'पेंशन योजना (आजीवन सेवानिवृत्ति सुरक्षा)',
    schemeEpsDesc: 'संगठित क्षेत्र के कामगारों के लिए आजीवन मासिक पेंशन, विधवा व बाल पेंशन सुरक्षा। "प्रयास" पहल के तहत सेवानिवृत्ति के दिन ही पीपीओ जारी।',
    schemeEdliTitle: 'ईडीएलआई योजना 1976',
    schemeEdliTag: 'जीवन बीमा (निःशुल्क पारिवारिक सुरक्षा)',
    schemeEdliDesc: 'सक्रिय सेवा के दौरान असमय मृत्यु की स्थिति में परिवार के आश्रितों को ₹7,00,000 तक का निःशुल्क जीवन बीमा कवर। कर्मचारी के वेतन से शून्य कटौती।',
    nanTitle: 'निधि आपके निकट 2.0',
    nanDesc: 'देश भर के सभी 700+ जिलों में प्रत्येक माह की 27 तारीख को आयोजित राष्ट्रव्यापी जिला स्तरीय जन-संवाद एवं शिकायत निवारण शिविर।',

    // Login Portal
    loginTitle: 'ईपीएफओ एकीकृत नागरिक साइन-इन',
    loginSubtitle: 'अपने यूनिवर्सल अकाउंट नंबर (UAN) से लॉगिन करें या डेमो प्रोफाइल चुनें।',
    loginTabMember: 'सदस्य / कर्मचारी (UAN)',
    loginTabEmployer: 'नियोक्ता (प्रतिष्ठान आईडी)',
    loginTabPensioner: 'पेंशनभोगी (PPO)',
    loginUanLabel: 'यूनिवर्सल अकाउंट नंबर (UAN)',
    loginPasswordLabel: 'पासवर्ड / आधार ओटीपी',
    loginDemoWorkerBadge: 'मूल्यांकन के लिए अनुशंसित प्रोफाइल',
    loginDemoWorkerTitle: 'रेखा पवार के रूप में लॉगिन करें (श्रमिक प्रोफाइल)',
    loginDemoWorkerDesc: 'फैक्ट्री ऑपरेटर · कुल पीएफ ₹3,10,000 · उपलब्ध ₹2,32,500 · 1 नाम विसंगति',
    loginDemoWorkerBtn: 'रेखा के रूप में पीएफ साथी में प्रवेश करें →',
    loginSubmitBtn: 'सदस्य पोर्टल में साइन-इन करें',
    loginRememberMe: 'इस डिवाइस पर UAN याद रखें',
    loginForgot: 'पासवर्ड भूल गए / UAN सक्रिय करें?',

    greeting: 'नमस्कार, रेखा जी',
    readyToday: 'अग्रिम राशि के लिए तैयार',
    availableLabel: 'आज निकासी के लिए उपलब्ध राशि',
    availableLede: 'यह आपके पीएफ की वह राशि है जिसे आप आज बिना किसी जुर्माने के निकाल सकते हैं।',
    staysProtected: 'सुरक्षित रहेगा',
    earningInterest: 'यह राशि आपके पीएफ खाते में रहेगी और 8.25% वार्षिक चक्रवृद्धि ब्याज अर्जित करेगी।',
    blockerAlertTitle: 'बैंक नाम में सुधार की आवश्यकता',
    blockerAlertDesc: 'ईपीएफओ में "REKHA PAWAR" है · बैंक में "REKHA S PAWAR"। क्लेम से पहले सुधारें।',
    seeClaimPath: 'मेरा क्लेम मार्ग देखें',
    updatedJustNow: 'नवीनतम ईपीएफओ नियमों से अपडेटेड',
    viewPassbook: 'पासबुक विवरण देखें',
    quickCheckTenure: '9 वर्ष की सेवा',
    quickCheckKyc: 'केवाईसी 100% लिंक',
    fastLaneEligible: '72 घंटे में स्वतः निपटान (Auto-Settlement)',
    fastLaneDesc: '₹5 लाख तक के अग्रिम क्लेम बिना किसी मानवीय रुकावट के स्वतः पास होते हैं।',

    readinessTitle: 'आपके रिकॉर्ड की पूर्व-जांच',
    readinessSubtitle: 'हम उन 5 मुख्य कारणों की जांच करते हैं जिनसे 5 में से 1 क्लेम रिजेक्ट हो जाता है।',
    riskHigh: 'अस्वीकृति का उच्च जोखिम',
    riskLow: 'पूर्णतः तैयार · कोई रुकावट नहीं',
    checkAadhaar: 'आधार यूआईडीएआई (UIDAI) से सत्यापित व लिंक है',
    checkPan: 'पैन आयकर विभाग से सत्यापित है',
    checkTenure: '9 वर्ष की निरंतर पात्र सेवा',
    checkUan: 'एकल सक्रिय यूएएन (UAN), कोई डुप्लीकेट सदस्य आईडी नहीं',
    nameMismatchTitle: 'बैंक खाते के नाम में अंतर',
    nameMismatchDetail: 'ईपीएफओ: REKHA PAWAR · बैंक: REKHA S PAWAR (मध्य नाम का अंतर)',
    fixInTwoTaps: '2 टैप में ठीक करें',
    fixThisNow: 'इस अंतर को अभी ठीक करें',

    fixTitle: 'बैंक नाम का मिलान करें',
    fixSubtitle: 'नाम का थोड़ा सा अंतर क्लेम रिजेक्ट होने का सबसे बड़ा कारण है। इसे तुरंत ठीक करें।',
    pfRecord: 'ईपीएफओ यूएएन रिकॉर्ड',
    bankRecord: 'बैंक पासबुक रिकॉर्ड',
    matchesAadhaar: 'आधार से मेल खाता है',
    needsMatch: 'मिलान की आवश्यकता',
    riskReduced: 'अस्वीकृति जोखिम: उच्च → शून्य',
    riskReducedDetail: 'आपका बैंक नाम अब सत्यापित है। तत्काल स्वतः निपटान के लिए तैयार।',
    matchDetailsBtn: 'नाम का मिलान करें (1-टैप सुधार)',
    choosePurposeBtn: 'पैसे की आवश्यकता का कारण चुनें',
    backToRecord: 'रिकॉर्ड जांच पर वापस जाएं',

    purposeTitle: 'आपको पैसे किस आवश्यकता के लिए चाहिए?',
    purposeSubtitle: 'अपनी सरल भाषा में चुनें। हम इसे बिना किसी जटिल फॉर्म के सही नियम से जोड़ेंगे।',
    purposeMedical: 'अस्पताल या चिकित्सा खर्च',
    purposeMedicalDesc: 'स्वयं, पति/पत्नी, बच्चों या माता-पिता के इलाज के लिए।',
    purposeHouse: 'घर निर्माण, खरीद या होम लोन',
    purposeHouseDesc: 'घर खरीदने, बनाने, मरम्मत या होम लोन की किस्त के लिए।',
    purposeUrgent: 'आपातकालीन व्यक्तिगत जरूरत',
    purposeUrgentDesc: 'पात्र अग्रिम सीमा तक किसी बिल की आवश्यकता नहीं।',
    purposeEducation: 'उच्च शिक्षा या विवाह',
    purposeEducationDesc: 'बच्चों की उच्च शिक्षा या शादी के खर्च के लिए।',
    howMuchNeed: 'आपको कितनी राशि की आवश्यकता है?',
    fastLaneNotice: 'फास्ट-लेन स्वतः निपटान पात्र (< ₹5,00,000)',
    fastLaneExpect: 'लगभग 3 कार्य दिवसों में (मंगलवार 25 अगस्त तक) आपके बैंक खाते में पहुंचेगा।',
    continueWithAmount: 'इस राशि के साथ आगे बढ़ें:',

    trackerTitle: 'पीएफ क्लेम स्थिति',
    trackerAmount: '₹90,000',
    onTrackDay2: 'प्रगति पर · फास्ट-लेन दिन 2',
    breachStatus: 'वैधानिक 20 दिन की समय सीमा समाप्त',
    moneyExpectedDate: 'अपेक्षित राशि हस्तांतरण: मंगलवार 25 अगस्त (एनपीसीआई प्रत्यक्ष बैंक ट्रांसफर)',
    day21Notice: 'क्लेम का 21वां दिन। ईपीएफ योजना 2026 के तहत कानूनी 20 दिनों की सीमा पार हो चुकी है।',
    stageReceived: 'ईपीएफओ सर्वर को प्राप्त हुआ',
    stageReceivedTime: '21 अगस्त, सुबह 11:42',
    stageReceivedDesc: 'आवेदन यूएएन टाइमस्टैम्प के साथ डिजिटल रूप से दर्ज हुआ।',
    stageChecked: 'स्वचालित केवाईसी और नियम जांच',
    stageCheckedTime: '21 अगस्त, सुबह 11:43',
    stageCheckedDesc: 'बैंक विवरण, आधार मिलान और पात्रता स्वतः स्वीकृत।',
    stageApproved: 'भुगतान स्वीकृति और समीक्षा',
    stageApprovedTime: 'प्रक्रिया जारी है',
    stageApprovedDesc: 'संबंधित कार्यालय द्वारा अंतिम स्वीकृति जारी। आपकी ओर से कुछ बाकी नहीं।',
    stageSent: 'एनईएफटी/एनपीसीआई द्वारा प्रेषित',
    stageBank: 'बैंक खाते में जमा',
    jumpToDay21: 'डेमो: 21वें दिन की देरी का सिमुलेशन देखें',
    seeWhatToDo: 'अपने कानूनी अधिकार और शिकायत का प्रारूप देखें',

    explainTitle: '21वां दिन: अब आप वैधानिक कार्रवाई कर सकते हैं',
    explainSubtitle: 'ईपीएफ योजना 2026 के तहत 20 दिनों में क्लेम का निपटारा अनिवार्य है। आपके पास कानूनी अधिकार है।',
    penalInterestTitle: '12% वार्षिक दंडात्मक ब्याज लागू होता है',
    penalInterestDesc: 'यदि देरी अकारण है, तो यह ब्याज जिम्मेदार अधिकारी के वेतन से वसूला जाता है, आपसे नहीं।',
    grievanceReady: 'तैयार ईपीएफ शिकायत प्रारूप (EPFiGMS)',
    copyGrievance: 'शिकायत का टेक्स्ट कॉपी करें',
    copied: 'क्लिपबोर्ड पर कॉपी हो गया!',
    grievanceDraftText:
      'मेरा पीएफ अग्रिम क्लेम PF-48291 दिनांक 21 अगस्त 2026 को प्रस्तुत किया गया था और बिना किसी आपत्ति पत्र के 20 दिन बाद भी लंबित है। ईपीएफ योजना 2026 के अनुसार, पूर्ण क्लेम 20 दिनों के भीतर निपटाए जाने चाहिए। कृपया अकारण देरी के लिए लागू 12% दंडात्मक ब्याज सहित तुरंत भुगतान करने की कृपा करें।',

    honestyTitle: 'पूर्ण पारदर्शिता · स्पष्ट सीमाएं',
    honestySubtitle: 'पीएफ साथी एक स्वतंत्र नागरिक सहायक है। समझें कि क्या वास्तविक है और क्या सिम्युलेटेड।',
    worksToday: 'नियम गणना इंजन (वास्तविक)',
    safelySimulated: 'सुरक्षित सिमुलेशन सैंडबॉक्स (सिम्युलेटेड)',
    judgeView: 'निरीक्षण पेलोड (JSON)',
  },
  mr: {
    portalTitle: 'पीएफ साथी',
    govtOfIndia: 'कर्मचारी भविष्य निर्वाह निधी संघटना · कामगार आणि रोजगार मंत्रालय',
    epfoFull: 'कर्मचारी भविष्य निर्वाह निधी संघटना (EPFO)',
    demoNotice: 'मार्गदर्शक प्रणाली · ईपीएफओ नियम आणि ईपीएफ योजना 2026 वर आधारित',
    demoNoticeSub: 'रेखा पवार यांच्यासाठी सुरक्षित प्रात्यक्षिक. खरा पासवर्ड किंवा ओटीपी आवश्यक नाही.',
    tabEmployees: 'कर्मचाऱ्यांसाठी',
    tabPensioners: 'पेन्शनधारकांसाठी (EPS)',
    tabEmployers: 'नियोक्त्यांसाठी',
    tabGrievance: 'तक्रार आणि हक्क',
    tabPassbook: 'पासबुक आणि व्याज',
    tabJargon: 'सोपे शब्द',
    listenGuide: 'सोप्या भाषेत ऐका',
    listening: 'मार्गदर्शन ऑडिओ चालू आहे...',
    stopAudio: 'ऑडिओ थांबवा',
    privacyNotice: 'तुमची माहिती १००% सुरक्षित आहे',
    privacyNoticeSub: 'पीएफ साथी कधीही तुमचा पासवर्ड, ओटीपी, आधार किंवा बँक तपशील मागत नाही.',
    freeServiceNotice: 'ही मदत पूर्णपणे मोफत आहे. कोणालाही पैसे देऊ नका.',

    // Landing Page
    landingHeroTitle: 'कर्मचारी भविष्य निर्वाह निधी संघटना',
    landingHeroSubtitle: 'भारतातील ७+ कोटी कामगारांसाठी सामाजिक सुरक्षा, पेन्शन संरक्षण आणि जलद लाभ.',
    landingStatsFund: '₹२४ लाख कोटी निधी',
    landingStatsMembers: '७.२ कोटी सक्रिय सभासद',
    landingStatsFastLane: '₹५ लाख ऑटो-सेटलमेंट',
    landingStatsInterest: '८.२५% वार्षिक व्याज',
    landingWhoAreYou: 'तुमचे सेवा पोर्टल निवडा',
    landingWhoAreYouSub: 'कर्मचारी सेवा, नियोक्ता अनुपालन किंवा पेन्शन ट्रॅकिंगसाठी तुमचा पर्याय निवडा.',
    personaMemberTitle: 'कर्मचाऱ्यांसाठी आणि सभासदांसाठी',
    personaMemberSubtitle: 'पीएफ शिल्लक तपासा, ई-पासबुक, १-टॅप संयुक्त घोषणापत्र, जलद अ‍ॅडव्हान्स आणि क्लेम ट्रॅकर.',
    personaMemberCta: 'सभासद लॉगिन / साथीमध्ये प्रवेश करा →',
    personaEmployerTitle: 'नियोक्ते आणि आस्थापनांसाठी',
    personaEmployerSubtitle: 'ऑनलाइन नोंदणी, मासिक ईसीआर रिटर्न भरणे, पीएमआरपीवाय सबसिडी आणि अनुपालन.',
    personaEmployerCta: 'नियोक्ता पोर्टल →',
    personaPensionerTitle: 'पेन्शनधारकांसाठी (EPS-95)',
    personaPensionerSubtitle: 'डिजिटल जीवन प्रमाणपत्र (जीवन प्रमाण), पीपीओ स्थिती आणि मासिक पेन्शन पासबुक.',
    personaPensionerCta: 'पेन्शनधारक पोर्टल →',
    personaIWTitle: 'आंतरराष्ट्रीय कामगार',
    personaIWSubtitle: 'सर्टिफिकेट ऑफ कव्हरेज (COC) आणि द्विपक्षीय सामाजिक सुरक्षा करार.',
    personaIWCta: 'आंतरराष्ट्रीय पोर्टल →',
    landingQuickServices: 'त्वरित नागरिक सेवा',
    quickTrackClaim: 'क्लेम स्थिती तपासा',
    quickTrackClaimSub: 'थेट ५-टप्प्यांचा ट्रॅकर',
    quickPassbook: 'सभासद ई-पासबुक',
    quickPassbookSub: 'कर्मचारी व नियोक्ता हिस्सा ८.२५% व्याजासह',
    quickGrievance: 'EPFiGMS तक्रार आणि हक्क',
    quickGrievanceSub: '२०-दिवसीय कायदेशीर मुदत लागू करा',
    quickHelpdesk: '२४x७ हेल्पलाईन (१४४७०)',
    quickHelpdeskSub: 'टोल-फ्री ईपीएफओ नागरिक हेल्पलाईन व व्हॉट्सअ‍ॅप',
    landingReformsTitle: 'ईपीएफओ २०२६ थेट नागरिक सुधारणा',
    landingReform1: '₹५ लाख ऑटो-सेटलमेंट मर्यादा — वैद्यकीय व तातडीच्या गरजांसाठी ७२ तासांत थेट बँक खात्यात रक्कम जमा.',
    landingReform2: '२० दिवसांची कायदेशीर निपटारा हमी — अवाजवी विलंबासाठी सभासदांना १२% वार्षिक दंडात्मक व्याजाचा अधिकार.',
    landingReform3: '१-टॅप डिजिटल संयुक्त घोषणा — बँक नावातील व नोंदींमधील तफावत काही सेकंदात ऑनलाइन दुरुस्त करा.',
    schemesTitle: 'सामाजिक सुरक्षेचे तीन मुख्य आधारस्तंभ',
    schemesSub: 'कर्मचारी भविष्य निर्वाह निधी व विविध तरतुदी कायदा १९५२ अंतर्गत कायदेशीर निवृत्ती, पेन्शन व जीवन विमा लाभ.',
    schemeEpfTitle: 'ईपीएफ योजना १९५२',
    schemeEpfTag: 'भविष्य निर्वाह निधी (सुरक्षित संपत्ती निर्मिती)',
    schemeEpfDesc: 'वार्षिक ८.२५% चक्रवाढ व्याजासह सुरक्षित बचत. आजारपण (68J), घर खरेदी (68B) आणि शिक्षण/विवाहासाठी (68K) कोणतीही कपात न करता आंशिक अ‍ॅडव्हान्स काढण्याची सुविधा.',
    schemeEpsTitle: 'ईपीएस योजना १९९५',
    schemeEpsTag: 'पेन्शन योजना (आजीवन सेवानिवृत्ती सुरक्षा)',
    schemeEpsDesc: 'संघटित कामगारांसाठी आजीवन मासिक पेन्शन, विधवा व बाल पेन्शन संरक्षण. "प्रयास" उपक्रमांतर्गत सेवानिवृत्तीच्या दिवशीच थेट पीपीओ वाटप.',
    schemeEdliTitle: 'ईडीएलआय योजना १९७६',
    schemeEdliTag: 'जीवन विमा (मोफत कौटुंबिक संरक्षण)',
    schemeEdliDesc: 'नोकरीत असताना मृत्यू झाल्यास वारसदारास ₹७,००,००० पर्यंतचे मोफत जीवन विमा संरक्षण. कामगारांच्या वेतनातून शून्य कपात.',
    nanTitle: 'निधी तुमच्या निकट २.०',
    nanDesc: 'देशातील सर्व ७००+ जिल्ह्यांमध्ये दर महिन्याच्या २७ तारखेला आयोजित केले जाणारे जिल्हास्तरीय जनसंवाद व तक्रार निवारण शिबीर.',

    // Login Portal
    loginTitle: 'ईपीएफओ एकत्रित नागरिक साइन-इन',
    loginSubtitle: 'तुमच्या युनिव्हर्सल अकाउंट नंबरने (UAN) लॉगिन करा किंवा प्रात्यक्षिक प्रोफाइल निवडा.',
    loginTabMember: 'सभासद / कर्मचारी (UAN)',
    loginTabEmployer: 'नियोक्ता (आस्थापना आयडी)',
    loginTabPensioner: 'पेन्शनधारक (PPO)',
    loginUanLabel: 'युनिव्हर्सल अकाउंट नंबर (UAN)',
    loginPasswordLabel: 'पासवर्ड / आधार ओटीपी',
    loginDemoWorkerBadge: 'मूल्यांकनासाठी शिफारस केलेले प्रोफाइल',
    loginDemoWorkerTitle: 'रेखा पवार म्हणून लॉगिन करा (कामगार प्रोफाइल)',
    loginDemoWorkerDesc: 'फॅक्टरी ऑपरेटर · एकूण पीएफ ₹३,१०,००० · उपलब्ध ₹२,३२,५०० · १ नाव दुरुस्ती',
    loginDemoWorkerBtn: 'रेखा म्हणून पीएफ साथीमध्ये प्रवेश करा →',
    loginSubmitBtn: 'सभासद पोर्टलमध्ये साइन-इन करा',
    loginRememberMe: 'या डिव्हाइसवर UAN लक्षात ठेवा',
    loginForgot: 'पासवर्ड विसरलात / UAN सक्रिय करा?',

    greeting: 'नमस्कार, रेखा ताई',
    readyToday: 'अ‍ॅडव्हान्ससाठी तयार',
    availableLabel: 'आज काढण्यासाठी उपलब्ध रक्कम',
    availableLede: 'ही तुमच्या पीएफमधील रक्कम आहे जी तुम्ही आज कोणत्याही कपातीशिवाय काढू शकता.',
    staysProtected: 'सुरक्षित राहील',
    earningInterest: 'ही रक्कम तुमच्या खात्यात सुरक्षित राहून वार्षिक ८.२५% चक्रवाढ व्याज मिळवत राहील.',
    blockerAlertTitle: 'बँक नावामध्ये दुरुस्ती हवी आहे',
    blockerAlertDesc: 'ईपीएफओ मध्ये "REKHA PAWAR" आहे · बँकेत "REKHA S PAWAR". अर्ज करण्यापूर्वी दुरुस्त करा.',
    seeClaimPath: 'माझा क्लेम मार्ग पहा',
    updatedJustNow: 'नवीनतम ईपीएफओ नियमांनुसार',
    viewPassbook: 'पासबुक तपशील पहा',
    quickCheckTenure: '९ वर्षे सेवा पूर्ण',
    quickCheckKyc: 'केवायसी १००% पूर्ण',
    fastLaneEligible: '७२ तासांत थेट खात्यात (Auto-Settlement)',
    fastLaneDesc: '५ लाख रुपयांपर्यंतचे अ‍ॅडव्हान्स क्लेम संगणकाद्वारे त्वरित मंजूर होतात.',

    readinessTitle: 'तुमच्या नोंदींची पूर्व-तपासणी',
    readinessSubtitle: 'ज्या ५ कारणांमुळे ५ पैकी १ क्लेम फेटाळला जातो, त्यांची आम्ही आधीच तपासणी करतो.',
    riskHigh: 'क्लेम फेटाळण्याचा धोका जास्त',
    riskLow: 'तयार · कोणतीही अडचण नाही',
    checkAadhaar: 'आधार युआयडीएआयशी लिंक आणि सत्यापित आहे',
    checkPan: 'पॅन प्राप्तिकर खात्याशी लिंक आहे',
    checkTenure: '९ वर्षांची सलग सेवा',
    checkUan: 'एकच युएएन (UAN) क्रमांक, कोणतीही डुप्लिकेट नोंद नाही',
    nameMismatchTitle: 'बँक खात्याच्या नावात तफावत',
    nameMismatchDetail: 'ईपीएफओ: REKHA PAWAR · बँक: REKHA S PAWAR (मधल्या नावाची तफावत)',
    fixInTwoTaps: '२ टॅपमध्ये दुरुस्त करा',
    fixThisNow: 'ही तफावत आताच दुरुस्त करा',

    fixTitle: 'बँक नावाचा मेळ घाला',
    fixSubtitle: 'नावातील थोडासा फरक क्लेम फेटाळण्याचे प्रमुख कारण ठरतो. हे आताच सोडवा.',
    pfRecord: 'ईपीएफओ युएएन नोंद',
    bankRecord: 'बँक पासबुक नोंद',
    matchesAadhaar: 'आधाराशी जुळते',
    needsMatch: 'मेळ घालणे आवश्यक',
    riskReduced: 'धोका: जास्त → शून्य',
    riskReducedDetail: 'तुमच्या बँक नावाचा मेळ घातला आहे. आता त्वरित क्लेम करू शकता.',
    matchDetailsBtn: 'नावाचा मेळ घाला (१-टॅप दुरुस्ती)',
    choosePurposeBtn: 'पैशांचे कारण निवडा',
    backToRecord: 'नोंद तपासणीकडे परत जा',

    purposeTitle: 'तुम्हाला पैसे कशासाठी हवे आहेत?',
    purposeSubtitle: 'तुमच्या नेहमीच्या भाषेत निवडा. आम्ही ते कोणत्याही क्लिष्ट फॉर्मशिवाय योग्य नियमाशी जोडू.',
    purposeMedical: 'दवाखाना किंवा वैद्यकीय खर्च',
    purposeMedicalDesc: 'स्वतःसाठी, पती, मुले किंवा आई-वडिलांच्या उपचारांसाठी.',
    purposeHouse: 'घर बांधणी, खरेदी किंवा गृहकर्ज',
    purposeHouseDesc: 'घर खरेदी, बांधकाम, दुरुस्ती किंवा गृहकर्जाचा हप्ता फेडण्यासाठी.',
    purposeUrgent: 'तातडीची वैयक्तिक अडचण',
    purposeUrgentDesc: 'पात्र रकमेपर्यंत कोणत्याही बिलाची आवश्यकता नाही.',
    purposeEducation: 'उच्च शिक्षण किंवा लग्नकार्य',
    purposeEducationDesc: 'मुलांचे उच्च शिक्षण किंवा लग्नाच्या खर्चासाठी.',
    howMuchNeed: 'तुम्हाला किती रकमेची गरज आहे?',
    fastLaneNotice: 'फास्ट-लेन थेट मंजुरीसाठी पात्र (< ₹५,००,०००)',
    fastLaneExpect: 'सुमारे ३ कामकाजाच्या दिवसांत (मंगळवार २५ ऑगस्टपर्यंत) बँक खात्यात जमा होईल.',
    continueWithAmount: 'या रकमेसह पुढे जा:',

    trackerTitle: 'पीएफ क्लेम स्थिती',
    trackerAmount: '₹९०,०००',
    onTrackDay2: 'प्रगतीपथावर · फास्ट-लेन दिवस २',
    breachStatus: 'कायदेशीर २० दिवसांची मुदत संपली',
    moneyExpectedDate: 'अपेक्षित बँक जमा: मंगळवार २५ ऑगस्ट (एनपीसीआय थेट बँक ट्रान्सफर)',
    day21Notice: 'क्लेमचा २१ वा दिवस. ईपीएफ योजना २०२६ नुसार २० दिवसांची कायदेशीर मुदत संपली आहे.',
    stageReceived: 'ईपीएफओ सर्व्हरला अर्ज प्राप्त झाला',
    stageReceivedTime: '२१ ऑगस्ट, स. ११:४२',
    stageReceivedDesc: 'युएएन टाइमस्टॅम्पसह अर्ज डिजिटल नोंदवला गेला.',
    stageChecked: 'स्वयंचलित केवायसी व नियम तपासणी',
    stageCheckedTime: '२१ ऑगस्ट, स. ११:४३',
    stageCheckedDesc: 'बँक तपशील, आधार मेळ आणि पात्रता स्वयंचलित मंजूर.',
    stageApproved: 'अंतिम मंजुरी प्रक्रिया',
    stageApprovedTime: 'काम सुरू आहे',
    stageApprovedDesc: 'संबंधित कार्यालयाकडून रक्कम वितरणाची प्रक्रिया सुरू आहे. तुम्हाला काहीही करण्याची गरज नाही.',
    stageSent: 'एनईएफटी/एनपीसीआय द्वारे पाठवले',
    stageBank: 'बँक खात्यात जमा',
    jumpToDay21: 'डेमो: २१ व्या दिवसाची विलंबाची स्थिती पहा',
    seeWhatToDo: 'कायदेशीर हक्क आणि तक्रारीचा मसुदा पहा',

    explainTitle: '२१ वा दिवस: आता तुम्ही अधिकृत पाठपुरावा करू शकता',
    explainSubtitle: 'ईपीएफ योजना २०२६ नुसार २० दिवसांत क्लेम मंजूर करणे बंधनकारक आहे. तुम्हाला कायदेशीर संरक्षण आहे.',
    penalInterestTitle: '१२% वार्षिक दंड व्याज लागू होते',
    penalInterestDesc: 'जर विलंब अवाजवी असेल, तर हे व्याज जबाबदार अधिकाऱ्याच्या पगारातून वसूल केले जाते.',
    grievanceReady: 'तयार ईपीएफ तक्रार मसुदा (EPFiGMS)',
    copyGrievance: 'तक्रारीचा मजकूर कॉपी करा',
    copied: 'क्लिपबोर्डवर कॉपी झाले!',
    grievanceDraftText:
      'माझा पीएफ अ‍ॅडव्हान्स क्लेम PF-48291 दिनांक २१ ऑगस्ट २०२६ रोजी सादर केला होता. कोणतीही त्रुटी नसतानाही २० दिवसांनंतर तो प्रलंबित आहे. ईपीएफ योजना २०२६ नुसार, परिपूर्ण क्लेम २० दिवसांत निकाली निघणे आवश्यक आहे. कृपया विलंबासाठी लागू असलेल्या १२% दंडात्मक व्याजासह रक्कम त्वरित जमा करावी.',

    honestyTitle: 'पूर्ण पारदर्शकता · स्पष्ट चौकट',
    honestySubtitle: 'पीएफ साथी हा एक स्वतंत्र नागरिक मित्र आहे. काय खरे आहे आणि काय प्रात्यक्षिक आहे ते पहा.',
    worksToday: 'नियम गणना इंजिन (वास्तविक)',
    safelySimulated: 'सुरक्षित प्रात्यक्षिक सँडबॉक्स (सिम्युलेटेड)',
    judgeView: 'तपासणी पेलोड (JSON)',
  },
};
