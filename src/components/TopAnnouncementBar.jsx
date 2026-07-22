import React from 'react';
import { motion } from 'framer-motion';
import { SALON_INFO } from '../data/salonData';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';

export default function TopAnnouncementBar({ lang }) {
  return (
    <div className="bg-gradient-to-r from-[#FFFDF5] via-[#FFF8E6] to-[#FFFDF5] border-b border-amber-400/40 py-1.5 px-3 sm:px-4 text-slate-800 text-[10px] sm:text-[11px] font-semibold tracking-wide relative z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-2 text-center sm:text-left">
        
        {/* Ticker Notice with Pulse & Sparkle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
          </span>
          
          <motion.span
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="gold-gradient-text font-bold uppercase tracking-wider flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 text-amber-500 shrink-0 inline" />
            <span>{lang === 'en' ? '2026 VIP Bridal Suite Bookings Open' : '২০২৬ ব্রাইডাল সিজন বুকিং চলছে'}</span>
          </motion.span>

          <span className="hidden md:inline text-amber-400">•</span>
          
          <span className="hidden md:inline text-slate-700 font-medium truncate">
            H & M Tower 4th Floor, SK Mujib Road, Agrabad
          </span>
        </div>

        {/* Quick Phone & WhatsApp Links */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 font-bold text-[10px] sm:text-[11px]">
          <motion.a
            whileHover={{ scale: 1.05, y: -1 }}
            href={`tel:${SALON_INFO.phone}`}
            className="flex items-center gap-1 text-amber-950 hover:text-amber-700 transition-colors"
          >
            <Phone className="w-3 h-3 text-amber-700 shrink-0" />
            <span>{SALON_INFO.displayPhone}</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, y: -1 }}
            href={`https://wa.me/${SALON_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-emerald-900 hover:text-emerald-700 transition-colors"
          >
            <MessageCircle className="w-3 h-3 text-emerald-700 shrink-0" />
            <span>WhatsApp Direct</span>
          </motion.a>
        </div>

      </div>
    </div>
  );
}
