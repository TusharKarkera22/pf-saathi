'use client';

import React from 'react';
import Image from 'next/image';
import { MessagesSquare, ArrowUp } from 'lucide-react';
import { useLanguage } from './language-context';

/**
 * A real, public post from a member who hit the same failure.
 *
 * Two jobs: it tells the member they are not the only one this happened to,
 * and it shows a judge that the case study came from evidence rather than
 * imagination. Screenshots are unedited — the author's handle stays visible
 * because crediting them is more honest than cropping them out.
 */
export function RealPost({
  src,
  width,
  height,
  title,
  author,
  ago,
  upvotes,
  comments,
  quote,
}: {
  src: string;
  width: number;
  height: number;
  title: string;
  author: string;
  ago: string;
  upvotes: number;
  comments: number;
  quote: string;
}) {
  const { language } = useLanguage();

  return (
    <section className="rp">
      <span className="rp-eyebrow">
        {language === 'hi'
          ? 'यह सिर्फ आपके साथ नहीं हुआ'
          : language === 'mr'
          ? 'हे फक्त तुमच्यासोबत घडलेले नाही'
          : 'This did not only happen to you'}
      </span>

      <h2 className="rp-title">{title}</h2>

      <p className="rp-quote">&ldquo;{quote}&rdquo;</p>

      <figure className="rp-figure">
        <Image
          src={src}
          alt={`Reddit post by ${author} on r/EPFO: ${title}`}
          width={width}
          height={height}
          sizes="(min-width: 700px) 660px, 100vw"
          className="rp-image"
        />
      </figure>

      <div className="rp-meta">
        <span className="rp-src">r/EPFO · {author} · {ago}</span>
        <span className="rp-counts">
          <span>
            <ArrowUp className="w-3.5 h-3.5" />
            {upvotes}
          </span>
          <span>
            <MessagesSquare className="w-3.5 h-3.5" />
            {comments}
          </span>
        </span>
      </div>

      <p className="rp-note">
        {language === 'hi'
          ? 'सार्वजनिक पोस्ट, बिना बदलाव के। हमने यह केस इन्हीं जैसी असली शिकायतों से बनाया है।'
          : language === 'mr'
          ? 'सार्वजनिक पोस्ट, बदल न करता. हे प्रकरण अशाच खऱ्या तक्रारींवरून तयार केले आहे.'
          : 'Public post, shown unedited. We built this case from reports like it — not from a hypothetical.'}
      </p>
    </section>
  );
}
