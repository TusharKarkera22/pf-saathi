'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Accessibility, Check, RotateCcw } from 'lucide-react';
import { useLanguage } from './language-context';

/**
 * Reading adjustments.
 *
 * epfo.gov.in ships a widget with twelve of these. We were behind on four that
 * change whether the page is readable at all rather than merely nicer, so those
 * are the ones here: a higher-legibility typeface, visible link boundaries,
 * looser spacing, and inverted contrast.
 *
 * Every setting is written to the <html> element and persisted, because the
 * official portal forgets them on the next page load — which is the single
 * most-reported accessibility complaint about it.
 */

export type A11yKey = 'readable' | 'links' | 'spacing' | 'invert';

const KEYS: A11yKey[] = ['readable', 'links', 'spacing', 'invert'];
const STORAGE = 'pf-saathi-a11y';

const LABELS: Record<string, Record<A11yKey, string> & { title: string; reset: string; open: string }> = {
  en: {
    title: 'Reading adjustments',
    readable: 'Easier-to-read type',
    links: 'Highlight links',
    spacing: 'More line spacing',
    invert: 'Invert colours',
    reset: 'Reset everything',
    open: 'Reading adjustments',
  },
  hi: {
    title: 'पढ़ने की सेटिंग',
    readable: 'आसान पढ़ने योग्य अक्षर',
    links: 'लिंक हाइलाइट करें',
    spacing: 'पंक्तियों में अधिक जगह',
    invert: 'रंग उलटें',
    reset: 'सब रीसेट करें',
    open: 'पढ़ने की सेटिंग',
  },
  mr: {
    title: 'वाचन सेटिंग',
    readable: 'सहज वाचता येणारी अक्षरे',
    links: 'लिंक ठळक करा',
    spacing: 'ओळींमध्ये जास्त जागा',
    invert: 'रंग उलटे करा',
    reset: 'सर्व रीसेट करा',
    open: 'वाचन सेटिंग',
  },
};

export function A11yPanel({ onResetTextSize }: { onResetTextSize: () => void }) {
  const { language } = useLanguage();
  const l = LABELS[language] ?? LABELS.en;

  const [open, setOpen] = useState(false);
  const [on, setOn] = useState<Record<A11yKey, boolean>>({
    readable: false,
    links: false,
    spacing: false,
    invert: false,
  });
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE) ?? '{}');
      setOn((prev) => ({ ...prev, ...saved }));
    } catch {}
  }, []);

  // Apply only. Persisting here too would race the load above: the first run
  // fires with the default all-off state and writes it back over whatever the
  // member had saved — which is exactly the "portal forgets my settings"
  // complaint this panel exists to answer. Writes happen in `apply` instead.
  useEffect(() => {
    for (const k of KEYS) {
      document.documentElement.classList.toggle(`a11y-${k}`, on[k]);
    }
  }, [on]);

  const persist = (next: Record<A11yKey, boolean>) => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(next));
    } catch {}
    return next;
  };

  /* Derived from the previous state rather than the captured one: two toggles
     flipped in the same frame would otherwise both read the pre-render value
     and the first would be silently dropped. The write is idempotent, so
     running inside the updater is safe under StrictMode's double-invoke. */
  const toggle = (k: A11yKey) => setOn((prev) => persist({ ...prev, [k]: !prev[k] }));

  const apply = (next: Record<A11yKey, boolean>) => setOn(persist(next));

  // Click-away and Escape, so the panel never traps a keyboard user.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const activeCount = KEYS.filter((k) => on[k]).length;

  const reset = () => {
    apply({ readable: false, links: false, spacing: false, invert: false });
    onResetTextSize();
  };

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <button
        type="button"
        className="a11y-panel-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={l.open}
        title={l.open}
      >
        <Accessibility className="w-3.5 h-3.5" />
        {activeCount > 0 && <span className="a11y-panel-dot" aria-hidden="true" />}
      </button>

      {open && (
        <div className="a11y-panel" role="group" aria-label={l.title}>
          <p className="a11y-panel-title">{l.title}</p>

          {KEYS.map((k) => (
            <button
              key={k}
              type="button"
              role="switch"
              aria-checked={on[k]}
              className={`a11y-panel-row ${on[k] ? 'on' : ''}`}
              onClick={() => toggle(k)}
            >
              <span>{l[k]}</span>
              <span className="a11y-panel-check" aria-hidden="true">
                {on[k] && <Check className="w-3 h-3" />}
              </span>
            </button>
          ))}

          <button type="button" className="a11y-panel-reset" onClick={reset}>
            <RotateCcw className="w-3 h-3" />
            {l.reset}
          </button>
        </div>
      )}
    </div>
  );
}
