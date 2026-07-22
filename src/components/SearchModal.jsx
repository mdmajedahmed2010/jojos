import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES, FAQS, SALON_INFO } from '../data/salonData';
import { Search, X, Sparkles, ArrowRight, MapPin, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SearchModal({ isOpen, onClose, lang }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredServices = SERVICES.filter(s =>
    s.title.en.toLowerCase().includes(query.toLowerCase()) ||
    s.title.bn.toLowerCase().includes(query.toLowerCase()) ||
    s.category.toLowerCase().includes(query.toLowerCase()) ||
    s.features.some(f => f.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
          
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-2xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="relative z-10 max-w-2xl w-full bg-white rounded-3xl border border-amber-500/40 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
          >
            {/* Search Input Header */}
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center gap-3">
              <Search className="w-5 h-5 text-amber-600 shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder={lang === 'en' ? 'Search bridal, hair keratin, hydrafacial, prices...' : 'সার্ভিস, প্রাইস বা লোকেশন সার্চ করুন...'}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent text-slate-900 text-sm font-semibold focus:outline-none placeholder-slate-400"
              />
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-1.5 rounded-full bg-slate-100 text-slate-700 hover:text-amber-800"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Results Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Services Matches */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800 block mb-3">
                  Matched Treatments ({filteredServices.length})
                </span>

                {filteredServices.length > 0 ? (
                  <div className="space-y-2">
                    {filteredServices.map((s, idx) => (
                      <motion.div
                        key={s.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        onClick={() => { onClose(); navigate(`/services/${s.id}`); }}
                        className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-500/50 cursor-pointer flex items-center justify-between group transition-all hover:bg-amber-50/50"
                      >
                        <div>
                          <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider block">{s.category}</span>
                          <h4 className="font-serif text-sm font-bold text-slate-900 group-hover:text-amber-800">
                            {s.title[lang]}
                          </h4>
                        </div>

                        <div className="flex items-center gap-3 text-xs">
                          <span className="font-serif font-bold text-amber-900">{s.price}</span>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700 group-hover:translate-x-1 transition-all" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">No matching treatments found.</p>
                )}
              </div>

              {/* Quick Shortcuts */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>H & M Tower Agrabad</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-600" />
                  <span>{SALON_INFO.displayPhone}</span>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
