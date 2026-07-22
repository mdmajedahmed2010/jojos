import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES } from '../data/salonData';
import { Sparkles, Clock, CheckCircle2, ArrowUpRight, Flame, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn, TiltCard, MagneticButton } from './motion/MotionWrapper';

export default function ServicesSection({ lang, openBookingWithService, limit = 4, showViewAllBtn = true }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { id: 'All', label: { en: 'All Services', bn: 'সকল সার্ভিস' } },
    { id: 'Bridal', label: { en: 'Bridal Makeovers', bn: 'ব্রাইডাল মেকওভার' } },
    { id: 'Party Makeover', label: { en: 'Party Glam', bn: 'পার্টি মেকওভার' } },
    { id: 'Hair Care', label: { en: 'Hair Keratin & Care', bn: 'হেয়ার সার্ভিস' } },
    { id: 'Skin Spa', label: { en: 'Skin & Facial Therapies', bn: 'স্কিন ও ফেসিয়াল' } },
    { id: 'Nail Care', label: { en: 'Nails & Spa', bn: 'নেইল সার্ভিস' } },
  ];

  const filteredServices = activeCategory === 'All'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  return (
    <section id="services" className="py-20 sm:py-28 relative z-10 bg-[#FAF9F6]">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-600 fill-amber-600" />
              <span>{lang === 'en' ? 'Bespoke Treatments & Pricing' : 'আমাদের প্রিমিয়াম সার্ভিসসমূহ'}</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
              {lang === 'en' ? (
                <>Curated <span className="gold-gradient-text italic">Luxury Experiences</span></>
              ) : (
                <>বিশ্বমানের মেকওভার ও <span className="gold-gradient-text italic font-normal">বিউটি সল্যুশন</span></>
              )}
            </h2>

            <p className="text-slate-700 text-sm sm:text-base font-normal leading-relaxed">
              {lang === 'en'
                ? 'Every service is executed by senior certified artists using 100% authentic imported cosmetics (Charlotte Tilbury, MAC, NARS, Huda Beauty) in our sanitized VIP suites.'
                : 'আমাদের সকল সার্ভিস আন্তর্জাতিক মানের অথেন্টিক কসমেটিকস ও অভিজ্ঞ মেকআপ আর্টিস্ট দ্বারা শতভাগ নিরাপদ পরিবেশে প্রদান করা হয়।'}
            </p>
          </div>
        </FadeIn>

        {/* Category Filters Bar with Framer Motion layoutId Morphing Indicator */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 sm:mb-14 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="relative px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-all border border-amber-500/25 bg-white shadow-sm"
            >
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="activeCategoryBg"
                  className="absolute inset-0 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 rounded-full shadow-md shadow-amber-900/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
              <span className={`relative z-10 ${activeCategory === cat.id ? 'text-white font-extrabold drop-shadow-sm' : 'text-slate-800 hover:text-amber-900'}`}>
                {cat.label[lang]}
              </span>
            </button>
          ))}
        </div>

        {/* Ultra-Luxury Services Grid with AnimatePresence & Layout Morphing */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          <AnimatePresence mode="popLayout">
            {displayedServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard maxTilt={8} className="h-full flex flex-col justify-between border border-amber-500/30 bg-white shadow-xl glass-panel">
                  <div>
                    {/* Service Cover Image Header */}
                    <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-900">
                      <motion.img
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.6 }}
                        src={service.image || "/assets/work.jpg"}
                        alt={service.title[lang]}
                        className="w-full h-full object-cover filter brightness-[0.95]"
                      />
                      
                      {/* Image Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                      {/* Popular Ribbon Tag */}
                      {service.popular && (
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-[10px] uppercase tracking-widest px-3.5 py-1 rounded-full flex items-center gap-1 shadow-lg z-10 border border-amber-300/40">
                          <Flame className="w-3.5 h-3.5 fill-white" />
                          <span>Popular Choice</span>
                        </div>
                      )}

                      {/* Category & Duration Floating Badges */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                        <span className="text-[11px] font-bold uppercase tracking-wider bg-white/90 backdrop-blur-md text-amber-950 px-3 py-1 rounded-full border border-amber-400/50 shadow-md">
                          {service.category}
                        </span>
                        
                        <div className="flex items-center gap-1 text-[11px] font-bold text-white bg-slate-950/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                          <Clock className="w-3.5 h-3.5 text-amber-400" />
                          <span>{service.duration}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Body Content */}
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Title */}
                        <h3 className="font-serif text-2xl font-bold text-slate-900 mb-3 hover:text-amber-900 transition-colors">
                          {service.title[lang]}
                        </h3>

                        {/* Description */}
                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                          {service.description[lang]}
                        </p>

                        {/* Features List */}
                        <div className="space-y-2.5 mb-8 border-t border-slate-100 pt-4">
                          {service.features.map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-800 font-medium">
                              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Price & Action Button */}
                  <div className="p-6 sm:p-8 pt-0 border-t border-slate-100 mt-auto flex flex-col gap-3">
                    <div className="flex items-center justify-between pt-4">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-slate-500 font-extrabold block">
                          Estimated Price
                        </span>
                        <span className="font-numeric font-extrabold text-amber-950 text-base sm:text-lg whitespace-nowrap block tracking-tight">
                          {service.price}
                        </span>
                      </div>
                      
                      <span className="text-[10px] font-bold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200/80 shrink-0">
                        {service.duration}
                      </span>
                    </div>

                    <MagneticButton strength={0.2} onClick={() => openBookingWithService(service)} className="w-full">
                      <button
                        className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl flex items-center justify-center gap-2 shadow-md block"
                      >
                        <span>Book VIP Suite</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 inline" />
                      </button>
                    </MagneticButton>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Services Button */}
        {showViewAllBtn && (
          <FadeIn direction="up" delay={0.2} className="mt-14 sm:mt-16 text-center">
            <MagneticButton strength={0.3}>
              <Link
                to="/services"
                className="gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-full inline-flex items-center gap-2.5 shadow-xl block"
              >
                <span>{lang === 'en' ? 'Explore Full Treatment Menu & Calculator' : 'সকল সার্ভিস ও মূল্য তালিকা দেখুন'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>
          </FadeIn>
        )}

      </div>
    </section>
  );
}
