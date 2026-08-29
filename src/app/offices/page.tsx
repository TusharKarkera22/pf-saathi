'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { MapPin, Search, ExternalLink, Building2, Info } from 'lucide-react';
import { AppShell } from '../_components/app-shell';
import { BackLink } from '../_components/back-link';
import { useLanguage } from '../_components/language-context';
import {
  EPFO_OFFICES,
  EPFO_STATES,
  mapsUrl,
  searchOffices,
  type EpfoOffice,
} from '../_data/offices';

/** How many office cards to paint before asking the member to narrow down. */
const PAGE = 60;

/**
 * Which EPFO office owns your claim.
 *
 * This exists because of a hole in our own product, not because epfo.gov.in has one:
 * every escalation letter in `src/lib/letters.ts` is addressed to "the Regional PF
 * Commissioner", and until now the `where` line told the member to go back to
 * epfo.gov.in and look the address up themselves. A letter you cannot post is not
 * a finished letter.
 */

const COPY = {
  en: {
    eyebrow: 'Where to send it',
    title: 'Find the EPFO office that holds your file',
    sub:
      'Every escalation letter has to reach a named office. All 265 offices EPFO publishes are listed here — search by city, state or office name.',
    search: 'Search by city, state or office name',
    stateAll: 'All states',
    results: (n: number) => `${n} office${n === 1 ? '' : 's'}`,
    more: (n: number) => `Show ${Math.min(n, 60)} more · ${n} not shown`,
    none: 'No office matches that. Try the district headquarters instead — EPFO does not have an office in every town.',
    maps: 'Open in Maps',
    copy: 'Copy address',
    copied: 'Copied',
    noteTitle: 'Why there is no email address here',
    note:
      'EPFO publishes a postal address for every office and an email for none. Sending a statutory letter to an address we guessed from a naming pattern would be worse than sending nothing, so we print only what EPFO stands behind. For RTI applications post is the correct channel anyway — the receipt is your proof of the 30-day clock.',
    kinds: 'RO = Regional Office · DO = District Office · ZO = Zonal Office',
  },
  hi: {
    eyebrow: 'कहाँ भेजें',
    title: 'वह EPFO कार्यालय खोजें जिसके पास आपकी फाइल है',
    sub:
      'हर escalation पत्र किसी निर्दिष्ट कार्यालय तक पहुँचना चाहिए। EPFO द्वारा प्रकाशित सभी 265 कार्यालय यहाँ हैं — शहर, राज्य या कार्यालय के नाम से खोजें।',
    search: 'शहर, राज्य या कार्यालय का नाम खोजें',
    stateAll: 'सभी राज्य',
    results: (n: number) => `${n} कार्यालय`,
    more: (n: number) => `${Math.min(n, 60)} और दिखाएँ · ${n} अभी नहीं दिखाए गए`,
    none: 'कोई कार्यालय नहीं मिला। जिला मुख्यालय आज़माएँ — हर शहर में EPFO कार्यालय नहीं है।',
    maps: 'मैप में खोलें',
    copy: 'पता कॉपी करें',
    copied: 'कॉपी हो गया',
    noteTitle: 'यहाँ ईमेल पता क्यों नहीं है',
    note:
      'EPFO हर कार्यालय का डाक पता प्रकाशित करता है, ईमेल किसी का नहीं। अनुमान से बनाया गया ईमेल पता देना कुछ न देने से भी बुरा होगा, इसलिए हम केवल वही दिखाते हैं जिसकी EPFO स्वयं पुष्टि करता है। RTI के लिए डाक ही सही माध्यम है — रसीद ही 30-दिन की समय-सीमा का प्रमाण है।',
    kinds: 'RO = क्षेत्रीय कार्यालय · DO = जिला कार्यालय · ZO = आंचलिक कार्यालय',
  },
  mr: {
    eyebrow: 'कुठे पाठवायचे',
    title: 'तुमची फाइल असलेले EPFO कार्यालय शोधा',
    sub:
      'प्रत्येक escalation पत्र विशिष्ट कार्यालयापर्यंत पोहोचले पाहिजे. EPFO ने प्रकाशित केलेली सर्व २६५ कार्यालये येथे आहेत — शहर, राज्य किंवा कार्यालयाच्या नावाने शोधा.',
    search: 'शहर, राज्य किंवा कार्यालयाचे नाव शोधा',
    stateAll: 'सर्व राज्ये',
    results: (n: number) => `${n} कार्यालये`,
    more: (n: number) => `आणखी ${Math.min(n, 60)} दाखवा · ${n} दाखवली नाहीत`,
    none: 'कोणतेही कार्यालय सापडले नाही. जिल्हा मुख्यालय पाहा — प्रत्येक शहरात EPFO कार्यालय नाही.',
    maps: 'नकाशात उघडा',
    copy: 'पत्ता कॉपी करा',
    copied: 'कॉपी झाले',
    noteTitle: 'येथे ईमेल पत्ता का नाही',
    note:
      'EPFO प्रत्येक कार्यालयाचा टपाल पत्ता प्रकाशित करते, ईमेल कोणाचाही नाही. अंदाजाने तयार केलेला ईमेल देणे काहीच न देण्यापेक्षा वाईट ठरेल, म्हणून आम्ही फक्त EPFO ने दिलेलेच दाखवतो. RTI साठी टपालच योग्य मार्ग आहे — पावतीच ३० दिवसांच्या मुदतीचा पुरावा असते.',
    kinds: 'RO = विभागीय कार्यालय · DO = जिल्हा कार्यालय · ZO = झोनल कार्यालय',
  },
} as const;

export default function OfficesPage() {
  const { language } = useLanguage();
  const c = COPY[language as keyof typeof COPY] ?? COPY.en;

  const [query, setQuery] = useState('');
  const [state, setState] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const results = useMemo(
    () => searchOffices(query, state || undefined),
    [query, state],
  );

  /* Rendering all 265 at once costs a visible pause on the cheap Android phones
     most members use. Nobody scrolls 265 offices anyway — they type a city. The
     count above the list always states the true total, so the cap never reads
     as "this is everything". */
  const [limit, setLimit] = useState(PAGE);
  const shown = results.slice(0, limit);
  const hidden = results.length - shown.length;

  // A new search starts a new list; carrying the old cap over would hide results.
  const setQueryAndReset = (v: string) => {
    setQuery(v);
    setLimit(PAGE);
  };

  const setStateAndReset = (v: string) => {
    setState(v);
    setLimit(PAGE);
  };

  const copyAddress = async (o: EpfoOffice) => {
    await navigator.clipboard.writeText(`${o.name}\n${o.address}`);
    setCopied(o.name + o.city);
    setTimeout(() => setCopied(null), 1600);
  };

  return (
    <AppShell audioText={`${c.title}. ${c.sub}`}>
      <section className="journey-hero">
        <BackLink href="/" label="Back home" />
        <p className="eyebrow">{c.eyebrow}</p>
        <h1>{c.title}</h1>
        <p>{c.sub}</p>
      </section>

      <section className="content">
        <div className="off-controls">
          <div className="off-search-wrap">
            <Search className="off-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="off-search"
              value={query}
              onChange={(e) => setQueryAndReset(e.target.value)}
              placeholder={c.search}
              aria-label={c.search}
            />
          </div>

          <select
            className="off-state"
            value={state}
            onChange={(e) => setStateAndReset(e.target.value)}
            aria-label={c.stateAll}
          >
            <option value="">{c.stateAll}</option>
            {EPFO_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="off-count-row">
          <span className="off-count">{c.results(results.length)}</span>
          <span className="off-legend">{c.kinds}</span>
        </div>

        {results.length === 0 ? (
          <p className="off-empty">{c.none}</p>
        ) : (
          <ul className="off-list">
            {shown.map((o) => (
              <li key={o.state + o.city + o.name} className="off-card">
                <div className="off-card-head">
                  <Building2 className="off-card-icon" aria-hidden="true" />
                  <div className="off-card-titles">
                    <h2 className="off-name">{o.name}</h2>
                    <span className="off-state-label">{o.state}</span>
                  </div>
                </div>

                <address className="off-address">{o.address}</address>

                <div className="off-actions">
                  <button
                    type="button"
                    className="off-action"
                    onClick={() => copyAddress(o)}
                  >
                    {copied === o.name + o.city ? c.copied : c.copy}
                  </button>
                  <a
                    className="off-action"
                    href={mapsUrl(o)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {c.maps}
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}

        {hidden > 0 && (
          <button type="button" className="off-more" onClick={() => setLimit(limit + PAGE)}>
            {c.more(hidden)}
          </button>
        )}

        <aside className="off-note">
          <div className="off-note-head">
            <Info className="w-4 h-4" aria-hidden="true" />
            <h2>{c.noteTitle}</h2>
          </div>
          <p>{c.note}</p>
          <p className="off-note-src">
            {EPFO_OFFICES.length} offices, reproduced verbatim from{' '}
            <a
              href="https://www.epfo.gov.in/locate-epfo-office/"
              target="_blank"
              rel="noopener noreferrer"
            >
              epfo.gov.in/locate-epfo-office
            </a>{' '}
            on 29 August 2026. <Link href="/honesty">What else is real</Link>.
          </p>
        </aside>
      </section>
    </AppShell>
  );
}
