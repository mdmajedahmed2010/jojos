import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../data/salonData';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './motion/MotionWrapper';

export default function FaqSection({ lang }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 sm:py-24 relative z-10 bg-[#F5F3ED]">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center mb-8 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-3 bg-white shadow-sm">
              <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
              <span>{lang === 'en' ? 'Frequently Asked Questions' : 'সাধারণ জিজ্ঞাসাসমূহ'}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-2 sm:mb-4">
              {lang === 'en' ? (
                <>Got <span className="gold-gradient-text italic">Questions?</span> We Have Answers</>
              ) : (
                <>আপনার যাবতীয় <span className="gold-gradient-text italic font-normal">প্রশ্নের উত্তর</span></>
              )}
            </h2>

            <p className="text-slate-700 text-xs sm:text-base font-normal">
              {lang === 'en'
                ? 'Everything you need to know about booking, studio location in Agrabad, deposit policies, and skin safety.'
                : 'আগ্রাবাদের স্টুডিও লোকেশন, বুকিং অ্যাডভান্স ও প্রোডাক্টের তথ্য সম্পর্কে বিস্তারিত জানুন।'}
            </p>
          </div>
        </FadeIn>

        {/* FAQ Accordion List with Compact Mobile Spacing */}
        <StaggerContainer className="space-y-2.5 sm:space-y-3.5">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <StaggerItem key={index}>
                <div
                  className="glass-panel rounded-xl sm:rounded-2xl border border-amber-500/20 bg-white overflow-hidden shadow-sm hover:border-amber-500/40 transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-3.5 sm:p-5 text-left flex items-center justify-between gap-3 text-xs sm:text-base font-bold text-slate-900 hover:text-amber-800 transition-colors leading-snug sm:leading-normal"
                  >
                    <span>{faq.question[lang]}</span>
                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0">
                      <ChevronDown className="w-4 sm:w-5 h-4 sm:h-5 text-amber-700" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-3.5 sm:px-5 pb-4 text-slate-700 text-[11px] sm:text-sm font-normal leading-relaxed border-t border-slate-100 pt-3">
                          {faq.answer[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
}
