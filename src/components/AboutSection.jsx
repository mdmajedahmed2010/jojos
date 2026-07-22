import React from 'react';
import { motion } from 'framer-motion';
import { SALON_INFO } from '../data/salonData';
import { ShieldCheck, Award, Sparkles, HeartHandshake, MapPin, CheckCircle2 } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem, TiltCard, MagneticButton } from './motion/MotionWrapper';

export default function AboutSection({ lang, openBooking }) {
  const highlights = [
    {
      icon: ShieldCheck,
      title: { en: "100% Authentic Luxury Products", bn: "১০০% প্রামাণ্য লাক্সারি কসমেটিকস" },
      desc: { en: "Only imported premium makeup lines (Charlotte Tilbury, MAC, NARS, Huda Beauty).", bn: "শার্লট টিলবারি, ম্যাক, নার্স এবং হুদা বিউটির মতো সেরা আন্তর্জাতিক ব্র্যান্ড।" }
    },
    {
      icon: Award,
      title: { en: "Private VIP Bridal Suites", bn: "প্রাইভেট ভিআইপি ব্রাইডাল সুইট" },
      desc: { en: "Dedicated private rooms for brides with air conditioning and tea service.", bn: "কনেদের সর্বোচ্চ স্বাচ্ছন্দ্যের জন্য আলাদা এয়ারকন্ডিশন্ড ভিআইপি রুম।" }
    },
    {
      icon: HeartHandshake,
      title: { en: "Hygienic Clinical Standards", bn: "শতভাগ জীবাণুমুক্ত স্টুডিও পরিবেশ" },
      desc: { en: "Sanitized brushes, disposable sponges, and clinical cleanliness.", bn: "প্রতিটি ক্লায়েন্টের জন্য জীবাণুমুক্ত কিট ও স্বাস্থ্যসম্মত সামগ্রী।" }
    },
    {
      icon: MapPin,
      title: { en: "Prime Agrabad Location", bn: "সহজ যাতায়াত ও নিরাপদ লোকেশন" },
      desc: { en: "H & M Tower 4th Floor, SK Mujib Road with lift access and parking.", bn: "আগ্রাবাদের কেন্দ্রস্থলে এইচ অ্যান্ড এম টাওয়ারের ৪র্থ তলায় লিফট ও পার্কিং ব্যবস্থা।" }
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10 bg-[#F5F3ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Stack */}
          <div className="lg:col-span-5 relative">
            <FadeIn direction="right">
              <TiltCard maxTilt={8} className="glass-panel p-2 shadow-2xl bg-white">
                <img
                  src="/assets/gallery-15.jpg"
                  alt="JoJo's Studio Ambiance"
                  className="w-full h-[450px] object-cover rounded-2xl"
                />
              </TiltCard>
            </FadeIn>

            {/* Overlapping Secondary Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -bottom-8 -right-4 sm:-right-8 z-20 glass-panel p-5 rounded-2xl border border-amber-500/40 shadow-2xl max-w-xs bg-white"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-cinzel font-bold text-amber-900 text-xl">
                  5+
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-slate-900">Years of Legacy</h4>
                  <p className="text-[11px] text-slate-600 font-medium">Transforming 1,200+ Brides in Chattogram</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Story Text */}
          <div className="lg:col-span-7">
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>{lang === 'en' ? 'Our Philosophy & Story' : 'আমাদের ব্র্যান্ডের গল্প'}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                {lang === 'en' ? (
                  <>Crafting <span className="gold-gradient-text italic">Timeless Beauty</span> with Modern Precision</>
                ) : (
                  <>আন্তর্জাতিক মানের মেকআপ ও <span className="gold-gradient-text italic font-normal">আস্থাশীল ব্রাইডাল কেয়ার</span></>
                )}
              </h2>

              <p className="text-slate-700 text-sm sm:text-base font-normal leading-relaxed mb-8">
                {SALON_INFO.aboutStory[lang]}
              </p>
            </FadeIn>

            {/* Highlights 2x2 Grid */}
            <StaggerContainer className="grid sm:grid-cols-2 gap-6 mb-10">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={idx}>
                    <TiltCard maxTilt={5} className="glass-panel p-5 rounded-2xl border border-amber-500/20 flex items-start gap-4 bg-white shadow-sm">
                      <div className="p-3 rounded-xl bg-amber-500/10 text-amber-700 shrink-0 border border-amber-500/30">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-serif text-sm font-bold text-slate-900 mb-1">
                          {item.title[lang]}
                        </h4>
                        <p className="text-slate-600 text-xs font-normal leading-relaxed">
                          {item.desc[lang]}
                        </p>
                      </div>
                    </TiltCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* CTA */}
            <FadeIn direction="up" delay={0.2}>
              <MagneticButton strength={0.3} onClick={openBooking}>
                <button
                  className="gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-lg block"
                >
                  {lang === 'en' ? 'Schedule Your Private Consultation' : 'কন্সাল্টেশনের জন্য যোগাযোগ করুন'}
                </button>
              </MagneticButton>
            </FadeIn>

          </div>

        </div>

      </div>
    </section>
  );
}
