import React from 'react';
import FaqSection from '../components/FaqSection';
import { HelpCircle } from 'lucide-react';

export default function FaqPage({ lang }) {
  return (
    <div className="py-6 sm:py-10 pb-20">
      <div className="relative py-16 bg-gradient-to-b from-[#FFFBF0] via-[#FAF9F5] to-[#FAF9F5] border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
            <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>{lang === 'en' ? 'Knowledge Base & Help' : 'সাধারণ জিজ্ঞাসাসমূহ'}</span>
          </div>

          <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            {lang === 'en' ? (
              <>Frequently Asked <span className="gold-gradient-text italic font-serif font-normal">Questions</span></>
            ) : (
              <>আপনার প্রশ্নের <span className="gold-gradient-text italic font-serif font-normal">সঠিক উত্তর</span></>
            )}
          </h1>

          <p className="text-slate-700 text-sm sm:text-base font-normal max-w-2xl mx-auto">
            Find answers to bridal booking timelines, cosmetics brand authenticity, studio location in Agrabad, and advance deposit policies.
          </p>
        </div>
      </div>

      <FaqSection
        lang={lang}
      />
    </div>
  );
}
