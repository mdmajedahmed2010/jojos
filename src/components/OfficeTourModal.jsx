import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function OfficeTourModal({ isOpen, onClose, lang }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-2xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="relative z-10 max-w-2xl w-full bg-white rounded-3xl overflow-hidden border border-amber-500/40 shadow-2xl p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div>
                <div className="flex items-center gap-2 text-amber-900 text-xs font-bold uppercase tracking-widest">
                  <Sparkles className="w-4 h-4 text-amber-600 fill-amber-600" />
                  <span>{lang === 'en' ? 'Exclusive Studio Tour' : 'আমাদের অফিস ও স্টুডিও ট্যুর'}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 mt-1">
                  JoJo's VIP Salon Suite in Agrabad
                </h3>
              </div>

              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-full bg-slate-100 text-slate-700 hover:text-amber-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Video Embed Frame */}
            <div className="w-full h-[476px] rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center border border-slate-200">
              <iframe
                src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F905710315205280%2F&show_text=false&width=267&t=0"
                width="267"
                height="476"
                style={{ border: 'none', overflow: 'hidden' }}
                scrolling="no"
                frameBorder="0"
                allowFullScreen={true}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="JoJo's Office Tour Video"
                className="rounded-xl"
              ></iframe>
            </div>

            {/* Footer info */}
            <div className="mt-4 flex items-center justify-between text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-1.5 text-amber-900 font-bold">
                <MapPin className="w-4 h-4 text-amber-700" />
                <span>H & M Tower (4th Floor), SK Mujib Rd, Chattogram</span>
              </div>
              <button
                onClick={onClose}
                className="text-amber-800 hover:underline font-bold"
              >
                Close Video
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
