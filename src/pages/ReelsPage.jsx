import React from 'react';
import VideoReelsSection from '../components/VideoReelsSection';
import { Film } from 'lucide-react';

export default function ReelsPage({ lang, openOfficeTourModal }) {
  return (
    <div className="py-6 sm:py-10 pb-20">
      <div className="relative py-16 bg-gradient-to-b from-[#FFFBF0] via-[#FAF9F5] to-[#FAF9F5] border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
            <Film className="w-3.5 h-3.5 text-amber-600" />
            <span>{lang === 'en' ? 'Live Transformations & Studio Tour' : 'ভিডিও রিলস ও অফিস ট্যুর'}</span>
          </div>

          <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            {lang === 'en' ? (
              <>Video Reels & <span className="gold-gradient-text italic font-serif font-normal">Studio Walkthrough</span></>
            ) : (
              <>আমাদের কাজ ও <span className="gold-gradient-text italic font-serif font-normal">স্টুডিও ভিডিও</span></>
            )}
          </h1>

          <p className="text-slate-700 text-sm sm:text-base font-normal max-w-2xl mx-auto">
            Watch real bridal transformations, client stories, and virtual office walkthroughs from our Facebook page.
          </p>
        </div>
      </div>

      <VideoReelsSection
        lang={lang}
        openOfficeTourModal={openOfficeTourModal}
      />
    </div>
  );
}
