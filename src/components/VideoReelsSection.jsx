import React from 'react';
import { motion } from 'framer-motion';
import { VIDEO_EMBEDS } from '../data/salonData';
import { Video, Film, Sparkles, ExternalLink, Play } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem, TiltCard, MagneticButton } from './motion/MotionWrapper';

export default function VideoReelsSection({ lang, openOfficeTourModal }) {
  return (
    <section id="reels" className="py-16 sm:py-28 relative z-10 bg-[#FAF9F6]">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 bg-white shadow-sm">
              <Film className="w-3.5 h-3.5 text-amber-600" />
              <span>{lang === 'en' ? 'Live Video Showcase & Reels' : 'ভিডিও ট্রান্সফরমেশন ও রিলস'}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 sm:mb-6">
              {lang === 'en' ? (
                <>Experience the <span className="gold-gradient-text italic">Magic in Motion</span></>
              ) : (
                <>আমাদের কাজ ও <span className="gold-gradient-text italic font-normal">স্টুডিও ভিআইপি ট্যুর</span></>
              )}
            </h2>

            <p className="text-slate-700 text-xs sm:text-base font-normal">
              {lang === 'en'
                ? 'Watch real transformations, office tour walkthroughs, and detailed service breakdowns direct from our Facebook reels.'
                : 'ফেসবুক রিলস ও অফিস ট্যুর ভিডিওর মাধ্যমে আমাদের বাস্তব ব্রাইডাল ট্রান্সফরমেশন ও স্টুডিও পরিবেশ প্রত্যক্ষ করুন।'}
            </p>
          </div>
        </FadeIn>

        {/* Video Reels Grid */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
          {VIDEO_EMBEDS.map((reel) => (
            <StaggerItem key={reel.id}>
              <TiltCard maxTilt={6} className="h-full glass-panel p-2 sm:p-4 flex flex-col justify-between items-center border border-amber-500/25 shadow-lg bg-white">
                <div className="w-full">
                  {/* Header Badge */}
                  <div className="w-full flex items-center justify-between mb-2 text-xs">
                    <span className="bg-amber-100 text-amber-950 font-bold px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] uppercase tracking-wider border border-amber-300 truncate max-w-[70%]">
                      {reel.category}
                    </span>
                    <a
                      href="https://www.facebook.com/JoJosmakeovers/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-amber-900 flex items-center gap-0.5 text-[9px] sm:text-[11px] font-semibold shrink-0"
                    >
                      <span className="hidden sm:inline">FB Page</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Embed Iframe Container */}
                  <div className="w-full h-[260px] sm:h-[460px] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center relative border border-slate-200">
                    <iframe
                      src={reel.src}
                      width={reel.width}
                      height={reel.height}
                      style={{ border: 'none', overflow: 'hidden' }}
                      scrolling="no"
                      frameBorder="0"
                      allowFullScreen={true}
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      className="max-w-full h-full rounded-lg sm:rounded-xl"
                      title={reel.title[lang]}
                    ></iframe>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="mt-2.5 sm:mt-3.5 text-center w-full">
                  <h3 className="font-serif text-xs sm:text-sm font-bold text-slate-900 hover:text-amber-900 transition-colors line-clamp-1">
                    {reel.title[lang]}
                  </h3>
                  <p className="text-[9px] sm:text-[11px] text-slate-600 font-normal mt-0.5 line-clamp-1">
                    {reel.subtitle[lang]}
                  </p>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Office Tour Callout Banner */}
        <FadeIn direction="up" delay={0.3} className="mt-10 sm:mt-16 glass-panel rounded-3xl p-5 sm:p-10 border border-amber-500/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden bg-white">
          <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-amber-100/60 to-transparent pointer-events-none" />

          <div className="relative z-10 text-center md:text-left">
            <h3 className="font-cinzel text-lg sm:text-3xl font-bold text-slate-900 mb-2">
              {lang === 'en' ? 'Take a Virtual Tour of H & M Tower Studio' : 'আমাদের আগ্রাবাদ স্টুডিও ভার্চুয়াল ট্যুর করুন'}
            </h3>
            <p className="text-slate-700 text-xs sm:text-sm font-normal max-w-xl">
              {lang === 'en'
                ? 'Explore our VIP private bridal suites, hair workstations, and hygienic setup in SK Mujib Road, Chattogram.'
                : 'আমাদের ভিআইপি ব্রাইডাল রুম, হেয়ার ট্রিটমেন্ট জোন এবং শতভাগ জীবাণুমুক্ত পরিবেশের ফুল ভিডিও ট্যুর দেখুন।'}
            </p>
          </div>

          <MagneticButton strength={0.3} onClick={openOfficeTourModal} className="relative z-10 shrink-0 w-full md:w-auto">
            <button
              className="w-full md:w-auto gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-xl block"
            >
              <Play className="w-4 h-4 fill-white shrink-0 inline" />
              <span>{lang === 'en' ? 'Open Fullscreen Video' : 'ফুলস্ক্রিন ভিডিও দেখুন'}</span>
            </button>
          </MagneticButton>
        </FadeIn>

      </div>
    </section>
  );
}
