import React from 'react';
import AboutSection from '../components/AboutSection';
import { SALON_INFO } from '../data/salonData';
import { ShieldCheck, Award, Sparkles, HeartHandshake, MapPin, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AboutPage({ lang }) {
  const navigate = useNavigate();

  return (
    <div className="py-6 sm:py-10 pb-20">
      
      {/* Page Header Banner */}
      <div className="relative py-16 bg-gradient-to-b from-[#FFFBF0] via-[#FAF9F5] to-[#FAF9F5] border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>{lang === 'en' ? 'Our Heritage & Philosophy' : 'আমাদের পরিচিতি ও দৃষ্টিভঙ্গি'}</span>
          </div>

          <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            {lang === 'en' ? (
              <>About <span className="gold-gradient-text italic font-serif font-normal">JoJo's Makeover Studio</span></>
            ) : (
              <>জোজো'স মেকওভার <span className="gold-gradient-text italic font-serif font-normal">স্টুডিও এন্ড সেলুন</span></>
            )}
          </h1>

          <p className="text-slate-700 text-sm sm:text-base font-normal max-w-2xl mx-auto">
            {SALON_INFO.shortAddress} • {SALON_INFO.displayPhone}
          </p>
        </div>
      </div>

      {/* Main About Component */}
      <AboutSection
        lang={lang}
        openBooking={() => navigate('/booking')}
      />

      {/* Extended Features & Values Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-amber-500/30 bg-white shadow-xl">
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-slate-900 mb-6 text-center">
            {lang === 'en' ? 'Why Brides & Clients Choose JoJo\'s' : 'কনে ও কাস্টমারদের বিশ্বস্ততার মূল কারণ'}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-900 border border-amber-500/30 flex items-center justify-center font-bold text-xl mb-4 font-cinzel">
                01
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-900 mb-2">100% Authentic Brands</h3>
              <p className="text-slate-700 text-xs leading-relaxed font-normal">
                We import luxury makeup ranges directly from authorized global distributors. Charlotte Tilbury, MAC, NARS, and Huda Beauty are applied for long-lasting perfection.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-900 border border-amber-500/30 flex items-center justify-center font-bold text-xl mb-4 font-cinzel">
                02
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-900 mb-2">VIP Private Suite Privacy</h3>
              <p className="text-slate-700 text-xs leading-relaxed font-normal">
                Brides get dedicated private rooms with individual AC control, refreshments, and family seating for a calm stress-free experience.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-900 border border-amber-500/30 flex items-center justify-center font-bold text-xl mb-4 font-cinzel">
                03
              </div>
              <h3 className="font-serif text-lg font-bold text-slate-900 mb-2">Sanitized Clinical Care</h3>
              <p className="text-slate-700 text-xs leading-relaxed font-normal">
                Every brush set, sponge, and skin tool is UV sanitized and disinfected between clients to guarantee skin health and safety.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
