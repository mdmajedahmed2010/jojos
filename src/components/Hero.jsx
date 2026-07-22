import React from 'react';
import { motion } from 'framer-motion';
import { SALON_INFO } from '../data/salonData';
import { Star, Sparkles, Video, ShieldCheck, MapPin, ArrowRight, Phone } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem, MagneticButton, TiltCard, AnimatedNumber } from './motion/MotionWrapper';

export default function Hero({ lang, openBooking, openOfficeTourModal }) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center py-12 sm:py-20 overflow-hidden bg-[#FAF9F6]">
      
      {/* Ambient Soft Glows with Gentle Pulse */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.16, 0.1] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] sm:w-[700px] h-[350px] sm:h-[700px] bg-amber-500/15 rounded-full blur-[100px] sm:blur-[150px] pointer-events-none"
      />
      
      {/* Mesh Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:32px_32px] opacity-[0.06] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <StaggerContainer className="lg:col-span-7 text-center lg:text-left">
            
            {/* Rating Badge */}
            <StaggerItem>
              <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass-panel border-amber-500/40 mb-4 sm:mb-6 shadow-sm bg-white max-w-full">
                <div className="flex items-center text-amber-500 shrink-0">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.05, type: 'spring' }}
                    >
                      <Star className="w-3 sm:w-3.5 h-3 sm:h-3.5 fill-amber-500" />
                    </motion.div>
                  ))}
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-slate-800 tracking-tight sm:tracking-wide truncate">
                  {SALON_INFO.googleRating} / 5.0 Rating on Google & Facebook ({SALON_INFO.totalReviews}+ Reviews)
                </span>
              </div>
            </StaggerItem>

            {/* Main Title */}
            <StaggerItem>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.18] sm:leading-[1.15] mb-4 sm:mb-6">
                {lang === 'en' ? (
                  <>
                    Redefining <span className="gold-gradient-text font-serif italic">Bridal Elegance</span> & Luxury Beauty
                  </>
                ) : (
                  <>
                    চট্টগ্রামে <span className="gold-gradient-text font-serif italic font-normal">ব্রাইডাল মেকওভার</span> ও লাক্সারি বিউটির ঠিকানা
                  </>
                )}
              </h1>
            </StaggerItem>

            {/* Subtitle */}
            <StaggerItem>
              <p className="text-slate-700 text-xs sm:text-base lg:text-lg font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8">
                {SALON_INFO.bilingualTagline[lang]}
              </p>
            </StaggerItem>

            {/* Location Pill */}
            <StaggerItem>
              <div className="flex items-center justify-center lg:justify-start gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold text-amber-950 mb-6 sm:mb-8 bg-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-amber-500/35 shadow-sm max-w-fit mx-auto lg:mx-0">
                <MapPin className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-amber-600 shrink-0" />
                <span>{SALON_INFO.shortAddress}</span>
              </div>
            </StaggerItem>

            {/* Action Buttons */}
            <StaggerItem>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-12">
                <MagneticButton strength={0.3} onClick={openBooking} className="w-full sm:w-auto">
                  <button
                    className="w-full sm:w-auto gold-gradient-btn text-white font-bold text-xs tracking-wider uppercase px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl flex items-center justify-center gap-2.5 shadow-xl shadow-amber-500/25 block"
                  >
                    <Sparkles className="w-4 sm:w-5 h-4 sm:h-5 fill-white shrink-0 inline" />
                    <span>{lang === 'en' ? 'Book VIP Appointment' : 'অ্যাপয়েন্টমেন্ট বুকিং দিন'}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 inline" />
                  </button>
                </MagneticButton>

                <MagneticButton strength={0.3} onClick={openOfficeTourModal} className="w-full sm:w-auto">
                  <button
                    className="w-full sm:w-auto glass-panel glass-panel-hover text-slate-900 font-bold text-xs uppercase px-5 sm:px-6 py-3.5 sm:py-4 rounded-2xl flex items-center justify-center gap-2.5 border border-amber-500/40 shadow-sm bg-white block"
                  >
                    <Video className="w-4 sm:w-5 h-4 sm:h-5 text-amber-600 animate-pulse shrink-0 inline" />
                    <span>{lang === 'en' ? 'Watch Studio Tour' : 'অফিস/স্টুডিও ট্যুর দেখুন'}</span>
                  </button>
                </MagneticButton>
              </div>
            </StaggerItem>

            {/* Quick Animated Stats */}
            <StaggerItem>
              <div className="grid grid-cols-3 gap-2 sm:gap-6 pt-4 sm:pt-6 border-t border-slate-200">
                <div className="text-center lg:text-left">
                  <div className="font-numeric text-2xl sm:text-4xl font-extrabold gold-gradient-text tracking-tight">
                    <AnimatedNumber value={1200} suffix="+" />
                  </div>
                  <div className="text-[9px] sm:text-[11px] uppercase tracking-wider text-slate-600 font-bold mt-0.5 sm:mt-1">
                    {lang === 'en' ? 'Happy Brides' : 'শুভাকাঙ্ক্ষী কনে'}
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="font-numeric text-2xl sm:text-4xl font-extrabold gold-gradient-text tracking-tight">
                    <AnimatedNumber value={5} suffix="+ Years" />
                  </div>
                  <div className="text-[9px] sm:text-[11px] uppercase tracking-wider text-slate-600 font-bold mt-0.5 sm:mt-1">
                    {lang === 'en' ? 'Artistry' : 'অভিজ্ঞতা'}
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="font-numeric text-2xl sm:text-4xl font-extrabold gold-gradient-text tracking-tight">
                    <AnimatedNumber value={100} suffix="%" />
                  </div>
                  <div className="text-[9px] sm:text-[11px] uppercase tracking-wider text-slate-600 font-bold mt-0.5 sm:mt-1">
                    {lang === 'en' ? 'Authentic' : 'অথেন্টিক'}
                  </div>
                </div>
              </div>
            </StaggerItem>

          </StaggerContainer>

          {/* Right Visual Showcase with 3D TiltCard & Floating Badges */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <FadeIn direction="left" delay={0.2}>
              <TiltCard maxTilt={8} className="glass-panel shadow-2xl bg-white p-1 sm:p-1.5">
                <img
                  src="/assets/work.jpg"
                  alt="JoJo's Makeover Studio Artistry"
                  className="w-full h-[320px] sm:h-[480px] object-cover rounded-2xl filter brightness-[0.98] contrast-[1.02]"
                />
                
                {/* Overlay Label Card */}
                <div className="absolute inset-x-2 sm:inset-x-3 bottom-2 sm:bottom-3 p-3 sm:p-4 rounded-xl bg-white/95 backdrop-blur-xl border border-amber-500/40 flex items-center justify-between shadow-xl">
                  <div>
                    <h3 className="font-serif text-xs sm:text-sm font-bold text-slate-900">
                      HD Airbrush Bridal Glam
                    </h3>
                    <p className="text-[10px] sm:text-[11px] text-slate-600 font-medium">
                      H & M Tower 4th Floor Studio
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={openOfficeTourModal}
                    className="p-2 sm:p-2.5 rounded-full bg-amber-500 text-white shadow-lg shadow-amber-500/40 shrink-0"
                    title="Play Studio Tour Video"
                  >
                    <Video className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-white" />
                  </motion.button>
                </div>
              </TiltCard>
            </FadeIn>

            {/* Floating Secondary Image Badge with Gentle Motion */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="hidden md:flex absolute -bottom-6 -left-6 z-20 items-center gap-3 p-3.5 rounded-2xl glass-panel border border-amber-500/40 shadow-2xl max-w-xs bg-white"
            >
              <img
                src="/assets/gallery-1.jpg"
                alt="Bridal Look"
                className="w-14 h-14 rounded-xl object-cover border border-amber-500/30"
              />
              <div>
                <span className="text-xs font-bold text-amber-950 block">Royal Bridal Suite</span>
                <span className="text-[10px] text-slate-600 block font-medium">Private VIP Air-Conditioned Rooms</span>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
