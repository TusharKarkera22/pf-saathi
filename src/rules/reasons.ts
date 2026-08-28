/**
 * Case C — rejection remarks, decoded.
 *
 * A third of final-settlement claims are rejected (24.93 lakh of 73.87 lakh in
 * FY2022-23), often over a single character in a name. The portal shows the
 * remark verbatim in EPFO's internal shorthand and nothing else: not what it
 * means, not whose problem it is, not how to clear it.
 *
 * Every string in REJECTION_CODES is one members actually reported seeing.
 */

export type FixOwner = 'YOU' | 'EMPLOYER' | 'EPFO';

export interface Localised {
  en: string;
  hi: string;
  mr: string;
}

/** Where EPFO has itself ruled that this rejection is not valid. */
export interface Counter {
  source: string;
  date: string;
  quote: string;
}

export interface ReasonCode {
  code: string;
  /** Verbatim fragments as they appear on the portal, lowercased for matching. */
  matches: string[];
  plain: Localised;
  owner: FixOwner;
  fix: Localised;
  href?: string;
  counter?: Counter;
}

export const REJECTION_CODES: ReasonCode[] = [
  {
    code: 'FATHER_NAME_DIFFERS',
    matches: ["fathers name differs", "father's name differs", 'father name mismatch'],
    plain: {
      en: 'Your father’s name is spelt differently on your EPF record and your Aadhaar.',
      hi: 'आपके ईपीएफ रिकॉर्ड और आधार में पिता का नाम अलग-अलग लिखा है।',
      mr: 'तुमच्या ईपीएफ नोंदीत आणि आधारमध्ये वडिलांचे नाव वेगळे लिहिले आहे.',
    },
    owner: 'EMPLOYER',
    fix: {
      en: 'File a Joint Declaration to correct the name. Your employer must approve it before EPFO acts, and approval alone is not enough — confirm EPFO has received it.',
      hi: 'नाम सुधार हेतु संयुक्त घोषणा (Joint Declaration) दाखिल करें। नियोक्ता की स्वीकृति आवश्यक है, और स्वीकृति के बाद ईपीएफओ तक पहुँचने की पुष्टि करें।',
      mr: 'नाव दुरुस्तीसाठी संयुक्त घोषणा (Joint Declaration) दाखल करा. नियोक्त्याची मंजुरी आवश्यक आहे आणि ती ईपीएफओकडे पोहोचल्याची खात्री करा.',
    },
    href: '/fix/name',
  },
  {
    code: 'NAME_KYC_MISMATCH',
    matches: ['demographic mismatch', 'kyc error', 'name mismatch', 'name is incorrect'],
    plain: {
      en: 'Your name does not match exactly across EPFO, Aadhaar and your bank.',
      hi: 'ईपीएफओ, आधार और बैंक में आपका नाम पूरी तरह मेल नहीं खाता।',
      mr: 'ईपीएफओ, आधार आणि बँकेत तुमचे नाव तंतोतंत जुळत नाही.',
    },
    owner: 'YOU',
    fix: {
      en: 'Make the three records read identically — usually the shortest correction is the one that clears fastest.',
      hi: 'तीनों रिकॉर्ड एक जैसे करें — आमतौर पर सबसे छोटा सुधार सबसे जल्दी स्वीकृत होता है।',
      mr: 'तिन्ही नोंदी सारख्या करा — सहसा सर्वात लहान दुरुस्ती लवकर मंजूर होते.',
    },
    href: '/fix/name',
  },
  {
    code: 'EXIT_DATE_MISSING',
    matches: [
      'previous service joining and leving not updated',
      'date of exit',
      "member's date of exit epf is less than 12",
    ],
    plain: {
      en: 'Your former employer never recorded the date you left.',
      hi: 'आपके पिछले नियोक्ता ने नौकरी छोड़ने की तारीख दर्ज ही नहीं की।',
      mr: 'तुमच्या मागील नियोक्त्याने नोकरी सोडल्याची तारीख नोंदवलेलीच नाही.',
    },
    owner: 'EMPLOYER',
    fix: {
      en: 'Ask your former employer to update the date of exit. If they will not, you can file a Joint Declaration attested by a Gazetted Officer instead.',
      hi: 'पिछले नियोक्ता से निकास तिथि अद्यतन कराएँ। यदि वे नहीं करते, तो राजपत्रित अधिकारी से सत्यापित संयुक्त घोषणा दाखिल करें।',
      mr: 'मागील नियोक्त्याकडून बाहेर पडल्याची तारीख अद्ययावत करा. त्यांनी नकार दिल्यास राजपत्रित अधिकाऱ्याच्या साक्षांकनासह संयुक्त घोषणा दाखल करा.',
    },
  },
  {
    code: 'SERVICE_OVERLAP',
    matches: [
      'service is overlapping',
      'overlap in service',
      'member having multiple pf a/c and service is overlapping',
    ],
    plain: {
      en: 'Two jobs appear to overlap in your service history — often by a single day.',
      hi: 'आपकी सेवा में दो नौकरियाँ ओवरलैप दिखती हैं — अक्सर केवल एक दिन की।',
      mr: 'तुमच्या सेवेत दोन नोकऱ्या ओव्हरलॅप दिसतात — अनेकदा फक्त एका दिवसाची.',
    },
    owner: 'EPFO',
    fix: {
      en: 'This rejection should not have been made. EPFO instructed all Regional Offices to stop rejecting transfers on overlap alone. Quote the circular back to them.',
      hi: 'यह अस्वीकृति नहीं होनी चाहिए थी। ईपीएफओ ने सभी क्षेत्रीय कार्यालयों को केवल ओवरलैप के आधार पर अस्वीकार न करने का निर्देश दिया है। परिपत्र का हवाला दें।',
      mr: 'ही नाकारणी होऊ नये होती. ईपीएफओने सर्व क्षेत्रीय कार्यालयांना केवळ ओव्हरलॅपच्या आधारे नाकारू नये असे निर्देश दिले आहेत. परिपत्रकाचा संदर्भ द्या.',
    },
    counter: {
      source: 'EPFO Head Office circular to all Regional Offices',
      date: '20 May 2025',
      quote:
        'overlapping in services can occur due to genuine reasons and therefore the same should not be considered to be a disqualification per-se in effecting transfers',
    },
  },
  {
    code: 'INSUFFICIENT_SERVICE',
    matches: ['insufficient service', 'not eligible'],
    plain: {
      en: 'EPFO says you have not completed the service period this advance requires.',
      hi: 'ईपीएफओ के अनुसार इस अग्रिम के लिए आवश्यक सेवा अवधि पूरी नहीं हुई है।',
      mr: 'ईपीएफओनुसार या अ‍ॅडव्हान्ससाठी आवश्यक सेवा कालावधी पूर्ण झालेला नाही.',
    },
    owner: 'YOU',
    fix: {
      en: 'Check your total service across all employers. If earlier jobs were never transferred in, the count is wrong — transfer them first, then reapply.',
      hi: 'सभी नियोक्ताओं की कुल सेवा जाँचें। यदि पुरानी नौकरियाँ स्थानांतरित नहीं हुईं तो गणना गलत है — पहले स्थानांतरण कराएँ।',
      mr: 'सर्व नियोक्त्यांची एकूण सेवा तपासा. जुन्या नोकऱ्या हस्तांतरित नसतील तर गणना चुकीची आहे — आधी हस्तांतरण करा.',
    },
    href: '/readiness',
  },
  {
    code: 'WAITING_PERIOD',
    matches: ['waiting period of 2 months not completed', 'waiting period'],
    plain: {
      en: 'You applied before the compulsory waiting period after leaving had finished.',
      hi: 'नौकरी छोड़ने के बाद अनिवार्य प्रतीक्षा अवधि पूरी होने से पहले आवेदन कर दिया गया।',
      mr: 'नोकरी सोडल्यानंतरची अनिवार्य प्रतीक्षा मुदत पूर्ण होण्याआधी अर्ज केला गेला.',
    },
    owner: 'YOU',
    fix: {
      en: 'Wait until the period is complete and reapply. Nothing is lost — this is a timing rule, not a defect in your record.',
      hi: 'अवधि पूरी होने पर पुनः आवेदन करें। कुछ भी नहीं खोया — यह समय का नियम है, रिकॉर्ड में दोष नहीं।',
      mr: 'मुदत पूर्ण झाल्यावर पुन्हा अर्ज करा. काहीही गमावले नाही — हा वेळेचा नियम आहे, नोंदीतील दोष नाही.',
    },
  },
  {
    code: 'EPS_NOT_AVAILABLE',
    matches: ['eps contribution not available', 'pension in previous service but not contributed'],
    plain: {
      en: 'Your pension (EPS) contributions are missing for part of your service.',
      hi: 'आपकी सेवा के कुछ हिस्से के लिए पेंशन (ईपीएस) अंशदान दर्ज नहीं है।',
      mr: 'तुमच्या सेवेच्या काही भागासाठी पेन्शन (ईपीएस) अंशदान नोंदलेले नाही.',
    },
    owner: 'EMPLOYER',
    fix: {
      en: 'Ask the employer for that period to file the missing EPS contribution details. Until they do, the pension portion cannot be computed.',
      hi: 'उस अवधि के नियोक्ता से लंबित ईपीएस अंशदान विवरण दाखिल कराएँ। तब तक पेंशन भाग की गणना नहीं हो सकती।',
      mr: 'त्या कालावधीच्या नियोक्त्याकडून प्रलंबित ईपीएस अंशदान तपशील दाखल करून घ्या. तोपर्यंत पेन्शन भाग मोजता येणार नाही.',
    },
  },
  {
    code: 'ALREADY_SETTLED',
    matches: ['claim already settled'],
    plain: {
      en: 'EPFO believes this claim was already paid.',
      hi: 'ईपीएफओ मानता है कि यह क्लेम पहले ही भुगतान हो चुका है।',
      mr: 'ईपीएफओला वाटते की हा क्लेम आधीच दिला गेला आहे.',
    },
    owner: 'EPFO',
    fix: {
      en: 'If no money reached your bank, this is a records error. Ask for the UTR and the date of the payment they believe was made — an RTI is the reliable way to get it.',
      hi: 'यदि बैंक में पैसा नहीं आया तो यह रिकॉर्ड की त्रुटि है। भुगतान का यूटीआर और तिथि माँगें — आरटीआई विश्वसनीय तरीका है।',
      mr: 'बँकेत पैसे आले नसतील तर ही नोंदीतील चूक आहे. देयकाचा यूटीआर आणि तारीख मागा — आरटीआय हा विश्वासार्ह मार्ग आहे.',
    },
  },
];

export interface DecodedReason extends ReasonCode {
  /** The remark exactly as the portal showed it. */
  raw: string;
}

/** Matches a portal remark against the known codes. Returns null when blank or unrecognised. */
export function decodeRemark(remark: string | null | undefined): DecodedReason | null {
  if (!remark || !remark.trim()) return null;
  const needle = remark.toLowerCase();
  const hit = REJECTION_CODES.find(code => code.matches.some(m => needle.includes(m)));
  return hit ? { ...hit, raw: remark } : null;
}

/* ---------------------------------------------------------------------------
   Status regression — claims moving backwards through the pipeline.
   Widely reported after the CITES 2.01 migration and never explained to the
   member, who reasonably reads it as their claim being undone.
   --------------------------------------------------------------------------- */

/** How far through the pipeline each portal status sits. */
const STATUS_RANK: Record<string, number> = {
  'claim submitted at portal': 1,
  'under process': 2,
  'under processing': 2,
  'claim is under processing': 2,
  'sent to field office': 3,
  'available for settlement': 4,
  'the claim has been finally approved': 5,
  'claim settled': 6,
  'settled': 6,
};

export interface StatusEvent {
  status: string;
  at: string;
}

export function rankOf(status: string): number | null {
  return STATUS_RANK[status.trim().toLowerCase()] ?? null;
}

/**
 * True when the claim moved backwards at any point. Rejection is terminal, not
 * a regression, so it is ignored here.
 */
export function detectRegression(history: StatusEvent[]): { regressed: boolean; from?: StatusEvent; to?: StatusEvent } {
  let best: { rank: number; event: StatusEvent } | null = null;

  for (const event of history) {
    const rank = rankOf(event.status);
    if (rank === null) continue;
    if (best && rank < best.rank) {
      return { regressed: true, from: best.event, to: event };
    }
    if (!best || rank > best.rank) best = { rank, event };
  }

  return { regressed: false };
}
