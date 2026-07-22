import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MoveHorizontal } from 'lucide-react';
import { FadeIn } from './motion/MotionWrapper';

export default function TransformationSlider({ lang }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeTab, setActiveTab] = useState(0);

  const transformations = [
    {
      id: 1,
      title: { en: 'HD Bridal Airbrush Transformation', bn: 'এইচডি ব্রাইডাল মেকওভার ট্রান্সফরমেশন' },
      category: 'Bridal HD',
      beforeImg: '/assets/bridal_before.jpg',
      afterImg: '/assets/bridal_after.jpg',
      subtitle: { en: 'Before: Natural Bare Face • After: Royal 3D Airbrush Bridal Glam', bn: 'পূর্বে: ন্যাচারাল নো-মেকআপ স্কিন • পরে: রয়েল ৩ডি এয়ারব্রাশ মেকআপ' }
    },
    {
      id: 2,
      title: { en: 'Brazilian Keratin Hair Smooth & Gloss', bn: 'ব্রাজিলিয়ান কেরাটিন হেয়ার স্মুথ ট্রিটমেন্ট' },
      category: 'Hair Care',
      beforeImg: '/assets/hair_before.jpg',
      afterImg: '/assets/hair_after.jpg',
      subtitle: { en: 'Before: Dry Frizzy Texture • After: Silk Straight Mirror Gloss', bn: 'পূর্বে: শুষ্ক কোঁকড়ানো ভাব • পরে: রেশমি উজ্জ্বল ফিনিশ' }
    },
    {
      id: 3,
      title: { en: 'HydraFacial Skin Glow Therapy', bn: 'হাইড্রাফেসিয়াল স্কিন গ্লো থেরাপি' },
      category: 'Skin Spa',
      beforeImg: '/assets/skin_before.jpg',
      afterImg: '/assets/skin_after.jpg',
      subtitle: { en: 'Before: Natural Bare Texture • After: Deep Hydrated Glass Radiance', bn: 'পূর্বে: অনুল্লেখ্য স্কিন • পরে: হাইড্রেটেড গ্লাস গ্লো' }
    }
  ];

  const current = transformations[activeTab];

  const handleMove = (clientX, rect) => {
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  };

  const handleMouseMove = (e) => {
    handleMove(e.clientX, e.currentTarget.getBoundingClientRect());
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX, e.currentTarget.getBoundingClientRect());
    }
  };

  return (
    <section className="py-20 sm:py-28 relative z-10 bg-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-600 fill-amber-600" />
              <span>{lang === 'en' ? 'Interactive Transformation Showcase' : 'বিফোর ও আফটার ট্রান্সফরমেশন'}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
              {lang === 'en' ? (
                <>Drag & Compare <span className="gold-gradient-text italic">Real Transformations</span></>
              ) : (
                <>সোয়াইপ করে দেখুন <span className="gold-gradient-text italic font-normal">আসল পরিবর্তন</span></>
              )}
            </h2>

            <p className="text-slate-700 text-xs sm:text-base font-normal">
              {lang === 'en'
                ? 'Drag the interactive split bar left and right to witness the perfection of our HD airbrush makeovers, keratin treatments, and HydraFacial glow.'
                : 'স্লাইডারটি ডানে-বামে টেনে আমাদের ব্রাইডাল মেকআপ ও কেরাটিন ট্রিটমেন্টের আসল পরিবর্তন দেখুন।'}
            </p>
          </div>
        </FadeIn>

        {/* Tab Selection Buttons with layoutId Pill */}
        <div className="flex items-center justify-start sm:justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 overflow-x-auto pb-2 scrollbar-none">
          {transformations.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => { setActiveTab(idx); setSliderPos(50); }}
              className="relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border border-amber-500/25 bg-white shadow-sm"
            >
              {activeTab === idx && (
                <motion.div
                  layoutId="activeTransformTab"
                  className="absolute inset-0 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 rounded-full shadow-md shadow-amber-900/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
              <span className={`relative z-10 ${activeTab === idx ? 'text-white font-extrabold drop-shadow-sm' : 'text-slate-800 hover:text-amber-900'}`}>
                {t.category}
              </span>
            </button>
          ))}
        </div>

        {/* Interactive Image Split Container */}
        <FadeIn direction="scale" delay={0.2} className="max-w-4xl mx-auto glass-panel p-2.5 sm:p-6 rounded-3xl border border-amber-500/30 bg-white shadow-xl">
          
          <div
            className="relative h-[320px] sm:h-[520px] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-amber-500/20 touch-none"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* After Image (Background) */}
            <AnimatePresence mode="wait">
              <motion.img
                key={current.afterImg}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                src={current.afterImg}
                alt="After Transformation"
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.98]"
              />
            </AnimatePresence>

            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-amber-500 text-white font-bold text-[9px] sm:text-xs uppercase tracking-widest px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full shadow-lg border border-amber-400">
              AFTER (পরে)
            </span>

            {/* Before Image (Clipped Overlay) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={current.beforeImg}
                alt="Before Transformation"
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.92]"
                style={{ width: '100%', maxWidth: 'none' }}
              />
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 bg-slate-900/90 text-white font-bold text-[9px] sm:text-xs uppercase tracking-widest px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-slate-700 shadow-lg">
                BEFORE (পূর্বে)
              </span>
            </div>

            {/* Divider Line & Touch Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-amber-500 z-20 pointer-events-none shadow-2xl"
              style={{ left: `${sliderPos}%` }}
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border-2 border-amber-500 text-amber-900 flex items-center justify-center shadow-2xl"
              >
                <MoveHorizontal className="w-4 sm:w-5 h-4 sm:h-5" />
              </motion.div>
            </div>

          </div>

          {/* Caption */}
          <div className="mt-3 sm:mt-4 text-center px-2">
            <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900">
              {current.title[lang]}
            </h3>
            <p className="text-[11px] sm:text-xs text-amber-900 font-bold mt-1">
              {current.subtitle[lang]}
            </p>
          </div>

        </FadeIn>

      </div>
    </section>
  );
}
