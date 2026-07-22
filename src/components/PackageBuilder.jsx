import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SALON_INFO } from '../data/salonData';
import { Calculator, Sparkles, Check, Plus, Minus, MessageCircle, ShieldCheck, Clock, Award } from 'lucide-react';
import { FadeIn, AnimatedNumber, MagneticButton } from './motion/MotionWrapper';

export default function PackageBuilder({ lang }) {
  const [selectedItems, setSelectedItems] = useState(['royal-bridal']);

  const packageOptions = [
    { id: 'royal-bridal', title: { en: 'Royal HD/3D Bridal Makeover', bn: 'রয়েল এইচডি ব্রাইডাল মেকওভার' }, price: 15000, duration: '4 Hours', category: 'Bridal' },
    { id: 'mehendi-glam', title: { en: 'Engagement / Mehendi Glam', bn: 'এঙ্গেজমেন্ট / মেহেদী গ্ল্যাম' }, price: 8500, duration: '2.5 Hours', category: 'Bridal' },
    { id: 'signature-party', title: { en: 'Signature Evening Party Makeover', bn: 'সিগনেচার ইভনিং পার্টি মেকওভার' }, price: 4500, duration: '1.5 Hours', category: 'Party' },
    { id: 'keratin', title: { en: 'Brazilian Keratin Hair Treatment', bn: 'ব্রাজিলিয়ান কেরাটিন ট্রিটমেন্ট' }, price: 8000, duration: '3 Hours', category: 'Hair Care' },
    { id: 'rebonding', title: { en: 'Permanent Hair Rebonding', bn: 'পারমানেন্ট হেয়ার রিবন্ডিং' }, price: 7000, duration: '3.5 Hours', category: 'Hair Care' },
    { id: 'hydrafacial', title: { en: 'HydraFacial MD Glow Therapy', bn: 'হাইড্রাফেসিয়াল এমডি গ্লো থেরাপি' }, price: 4500, duration: '60 Mins', category: 'Skin Care' },
    { id: 'pre-bridal-glow', title: { en: '3-Day Pre-Bridal Skin Brightening', bn: '৩ দিনের প্রি-ব্রাইডাল স্কিন গ্লো' }, price: 6500, duration: '3 Days', category: 'Skin Care' },
    { id: 'acrylic-nails', title: { en: 'Luxury Acrylic Extensions & Nail Art', bn: 'এক্রিলিক নেইল এক্সটেনশন ও আর্ট' }, price: 3500, duration: '90 Mins', category: 'Nails' },
    { id: 'mani-pedi', title: { en: 'Herbal Spa Manicure & Pedicure', bn: 'হার্বাল স্পা ম্যানিকিউর ও পেডিকিউর' }, price: 2500, duration: '60 Mins', category: 'Nails' },
  ];

  const toggleItem = (id) => {
    if (selectedItems.includes(id)) {
      if (selectedItems.length > 1) {
        setSelectedItems(selectedItems.filter(i => i !== id));
      }
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const selectedObjects = packageOptions.filter(item => selectedItems.includes(item.id));
  const rawSubtotal = selectedObjects.reduce((sum, item) => sum + item.price, 0);

  // Discount rule: 10% off if 3 or more treatments chosen
  const isDiscountApplied = selectedObjects.length >= 3;
  const discountAmount = isDiscountApplied ? Math.round(rawSubtotal * 0.10) : 0;
  const finalTotal = rawSubtotal - discountAmount;

  // VIP Suite Upgrade if total >= 15000
  const isVipSuiteUnlocked = finalTotal >= 15000;

  const constructWhatsAppPackageUrl = () => {
    const itemTitles = selectedObjects.map(o => `• ${o.title.en} (BDT ${o.price.toLocaleString()})`).join('\n');
    const text = `Hello JoJo's Makeovers! I created a customized beauty package on your website.\n\n` +
      `📦 *Customized Treatments*:\n${itemTitles}\n\n` +
      `💰 *Estimated Subtotal*: BDT ${rawSubtotal.toLocaleString()}\n` +
      (isDiscountApplied ? `🎉 *Combo Savings (10% OFF)*: -BDT ${discountAmount.toLocaleString()}\n` : '') +
      `💵 *Final Estimated Total*: BDT ${finalTotal.toLocaleString()}\n` +
      (isVipSuiteUnlocked ? `👑 *VIP Private Suite Access*: INCLUDED\n` : '') +
      `\nPlease check available date slots for my booking!`;

    return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="py-24 relative z-10 bg-gradient-to-b from-[#FAF9F6] via-[#F4F1EA] to-[#FAF9F6] border-y border-amber-500/20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
              <Calculator className="w-4 h-4 text-amber-600" />
              <span>{lang === 'en' ? 'Interactive Package Calculator' : 'ইন্টারেক্টিভ প্যাকেজ বিল্ডার'}</span>
            </div>

            <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              {lang === 'en' ? (
                <>Build Your Own <span className="gold-gradient-text italic font-serif font-normal">Bespoke Beauty Suite</span></>
              ) : (
                <>আপনার পছন্দের কাস্টম <span className="gold-gradient-text italic font-serif font-normal">মেকওভার প্যাকেজ তৈরি করুন</span></>
              )}
            </h2>

            <p className="text-slate-700 text-sm sm:text-base font-normal leading-relaxed">
              {lang === 'en'
                ? 'Select multiple treatments to unlock exclusive combo discounts and complimentary VIP bridal suite access.'
                : 'একাধিক সার্ভিস একসাথে সিলেক্ট করে স্পেশাল ডিসকাউন্ট ও ভিআইপি ব্রাইডাল সুইটের সুবিধা আনলক করুন।'}
            </p>
          </div>
        </FadeIn>

        {/* Interactive Builder Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Selectable Items Grid */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-900 mb-2 flex items-center justify-between">
              <span>{lang === 'en' ? 'Choose Treatments:' : 'সার্ভিসসমূহ সিলেক্ট করুন:'}</span>
              <span className="text-xs text-amber-950 font-bold bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                {selectedItems.length} {lang === 'en' ? 'Selected' : 'টি সিলেক্টেড'}
              </span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {packageOptions.map((item) => {
                const isSelected = selectedItems.includes(item.id);
                return (
                  <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => toggleItem(item.id)}
                    className={`p-5 rounded-2xl cursor-pointer transition-all border flex flex-col justify-between ${
                      isSelected
                        ? 'glass-panel border-amber-500/80 bg-amber-500/10 shadow-lg'
                        : 'bg-white border-slate-200 hover:border-amber-500/40 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-950 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                        {item.category}
                      </span>

                      <motion.div
                        animate={{ scale: isSelected ? 1.1 : 1 }}
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                          isSelected ? 'bg-amber-600 text-white border-amber-600' : 'border-slate-300 text-transparent border'
                        }`}
                      >
                        ✓
                      </motion.div>
                    </div>

                    <h4 className="font-serif text-base font-bold text-slate-900 mb-1">
                      {item.title[lang]}
                    </h4>

                    <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100">
                      <span className="font-serif font-bold text-amber-950">BDT {item.price.toLocaleString()}</span>
                      <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{item.duration}</span>
                      </span>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Live Summary & WhatsApp Export Card */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/40 bg-white shadow-xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-600 fill-amber-600" />
                  <span>Package Estimate</span>
                </h3>
                <span className="text-xs text-amber-950 font-bold bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                  {selectedObjects.length} Services
                </span>
              </div>

              {/* Selected Items List */}
              <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                <AnimatePresence>
                  {selectedObjects.map((obj) => (
                    <motion.div
                      key={obj.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="flex items-center justify-between text-xs text-slate-800 py-1.5 border-b border-slate-100 font-medium"
                    >
                      <span className="truncate max-w-[200px]">{obj.title[lang]}</span>
                      <span className="font-serif font-bold text-amber-950">BDT {obj.price.toLocaleString()}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* VIP Suite Badge Unlocked */}
              <AnimatePresence>
                {isVipSuiteUnlocked && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 border border-amber-400/60 flex items-center gap-3 shadow-sm"
                  >
                    <Award className="w-6 h-6 text-amber-700 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-amber-950 block">Complimentary VIP Suite Access</span>
                      <span className="text-[10px] text-slate-700 font-medium">Includes private room & tea service</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Discount Notice */}
              <AnimatePresence>
                {isDiscountApplied && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs flex items-center justify-between font-bold shadow-sm"
                  >
                    <span>Combo Discount (10% OFF)</span>
                    <span>-BDT {discountAmount.toLocaleString()}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Price Calculations */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="flex justify-between text-xs text-slate-500 font-medium">
                  <span>Subtotal</span>
                  <span>BDT {rawSubtotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between text-base font-serif font-bold text-slate-900 pt-2 border-t border-slate-100">
                  <span>Estimated Total</span>
                  <span className="gold-gradient-text text-xl font-numeric">
                    <AnimatedNumber value={finalTotal} prefix="BDT " />
                  </span>
                </div>
              </div>

              {/* Export CTA */}
              <MagneticButton strength={0.25} className="w-full">
                <a
                  href={constructWhatsAppPackageUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl block"
                >
                  <MessageCircle className="w-5 h-5 fill-white shrink-0 inline" />
                  <span>{lang === 'en' ? 'Send Custom Package to WhatsApp' : 'হোয়াটসঅ্যাপে প্যাকেজ কনফার্ম করুন'}</span>
                </a>
              </MagneticButton>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
