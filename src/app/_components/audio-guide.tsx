'use client';

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { useLanguage } from './language-context';

export function AudioGuide({ textToRead }: { textToRead?: string }) {
  const { language, t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);

  const defaultNarration = {
    en: 'Welcome to PF Saathi. Rekha, you have ₹2,32,500 available to withdraw immediately. ₹77,500 stays protected and keeps earning 8.25% interest. Before you submit your claim, please fix your bank name match so your payment is never rejected.',
    hi: 'पीएफ साथी में आपका स्वागत है। रेखा जी, आपके खाते में आज ₹2,32,500 निकालने के लिए उपलब्ध हैं। ₹77,500 सुरक्षित रहेगा और 8.25% ब्याज अर्जित करेगा। क्लेम करने से पहले बैंक नाम का मिलान अवश्य ठीक कर लें ताकि क्लेम रिजेक्ट न हो।',
    mr: 'पीएफ साथी मध्ये आपले स्वागत आहे. रेखा ताई, तुमच्या खात्यात आज ₹२,३२,५०० काढण्यासाठी उपलब्ध आहेत. ₹७७,५०० सुरक्षित राहून ८.२५% व्याज मिळवत राहील. क्लेम करण्यापूर्वी बँक नावातील तफावत दुरुस्त करा जेणेकरून क्लेम फेटाळला जाणार नाही.',
  };

  const handleToggleAudio = () => {
    if (isPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utteranceText = textToRead || defaultNarration[language];
      const utterance = new SpeechSynthesisUtterance(utteranceText);
      utterance.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN';
      utterance.rate = 0.95;
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);

      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    } else {
      setIsPlaying(true);
      setTimeout(() => setIsPlaying(false), 6000);
    }
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className={`audio-guide-pill ${isPlaying ? 'playing' : ''}`}>
      <button
        type="button"
        className="audio-guide-btn"
        onClick={handleToggleAudio}
        aria-label={isPlaying ? t.stopAudio : t.listenGuide}
        title={isPlaying ? t.stopAudio : t.listenGuide}
      >
        <span className="audio-icon-wrap flex items-center justify-center">
          {isPlaying ? <VolumeX className="w-4 h-4 text-emerald-400 animate-pulse" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
        </span>
        <span className="audio-text">
          {isPlaying ? t.listening : t.listenGuide}
        </span>
        {isPlaying ? (
          <span className="sound-wave" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        ) : (
          <span className="ai-tag">
            <Sparkles className="w-3 h-3" /> Voice
          </span>
        )}
      </button>
    </div>
  );
}
