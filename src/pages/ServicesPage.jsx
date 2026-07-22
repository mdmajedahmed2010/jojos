import React, { useState } from 'react';
import { SERVICES } from '../data/salonData';
import PackageBuilder from '../components/PackageBuilder';
import { Sparkles, Clock, CheckCircle2, ArrowRight, Flame, Calculator, ArrowUpRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function ServicesPage({ lang }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showCalculator, setShowCalculator] = useState(false);
  const navigate = useNavigate();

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

  return (
    <div className="py-6 sm:py-10 pb-20">
      
      {/* Page Header Banner */}
      <div className="relative py-14 sm:py-16 bg-gradient-to-b from-[#FFFBF0] via-[#FAF9F6] to-[#FAF9F6] border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>{lang === 'en' ? 'Bespoke Treatments & Menu' : 'আমাদের প্রিমিয়াম সার্ভিসসমূহ'}</span>
          </div>

          <h1 className="font-cinzel text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            {lang === 'en' ? (
              <>Services & <span className="gold-gradient-text italic font-serif font-normal">Pricing Menu</span></>
            ) : (
              <>আমাদের সার্ভিস ও <span className="gold-gradient-text italic font-serif font-normal">মূল্য তালিকা</span></>
            )}
          </h1>

          <p className="text-slate-700 text-xs sm:text-base font-normal max-w-2xl mx-auto mb-6">
            Transparent pricing for HD Airbrush Bridal Makeovers, Brazilian Keratin hair care, HydraFacial glow, and luxury nail extensions in Agrabad, Chattogram.
          </p>

          <button
            onClick={() => setShowCalculator(!showCalculator)}
            className="gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full inline-flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
          >
            <Calculator className="w-4 h-4 fill-white" />
            <span>{showCalculator ? (lang === 'en' ? 'Hide Package Calculator' : 'ক্যালকুলেটর বন্ধ করুন') : (lang === 'en' ? 'Build Custom Package' : 'কাস্টম প্যাকেজ ক্যালকুলেটর')}</span>
          </button>
        </div>
      </div>

      {/* Optional Interactive Package Builder Component */}
      {showCalculator && (
        <div className="my-8">
          <PackageBuilder lang={lang} />
        </div>
      )}

      {/* Main Services Catalog Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Category Filters Bar */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 sm:mb-14 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
                activeCategory === cat.id
                  ? 'gold-gradient-btn text-white shadow-lg scale-105 border-transparent'
                  : 'bg-white text-slate-700 hover:text-amber-900 border border-slate-200 shadow-sm'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        {/* Services Grid (Spacious Luxury Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between relative group border border-amber-500/30 bg-white shadow-xl"
            >
              {/* Service Cover Image Header */}
              <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-900">
                <img
                  src={service.image || "/assets/work.jpg"}
                  alt={service.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.95]"
                />
                
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>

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
                  <h3 className="font-serif text-2xl font-bold text-slate-900 mb-3 group-hover:text-amber-900 transition-colors">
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

                {/* Bottom Price & Full-Width Action Buttons (100% Non-overlapping stacked layout) */}
                <div className="pt-4 border-t border-slate-100 mt-auto flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-slate-500 font-extrabold block">
                        Estimated Price
                      </span>
                      <span className="font-numeric font-extrabold text-amber-950 text-base sm:text-lg whitespace-nowrap block tracking-tight">
                        {service.price}
                      </span>
                    </div>

                    <Link
                      to={`/services/${service.id}`}
                      className="text-[11px] font-bold text-slate-700 hover:text-amber-900 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 shadow-sm flex items-center gap-1 shrink-0"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <button
                    onClick={() => navigate('/booking', { state: { selectedService: service } })}
                    className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all"
                  >
                    <span>Book VIP Suite</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
