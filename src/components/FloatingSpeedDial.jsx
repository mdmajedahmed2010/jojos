import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SALON_INFO } from '../data/salonData';
import { Sparkles, X } from 'lucide-react';
import { MagneticButton } from './motion/MotionWrapper';

export default function FloatingSpeedDial({ lang }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDial = () => setIsOpen(!isOpen);

  const options = [
    {
      id: 'facebook',
      label: 'Facebook Messenger',
      href: SALON_INFO.facebookPage,
      isExternal: true,
      color: 'bg-gradient-to-tr from-[#0066FF] to-[#00C6FF] border-blue-400',
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
          <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.45 5.513 3.72 7.234V22l3.39-1.862c.92.254 1.89.39 2.89.39 5.523 0 10-4.145 10-9.258S17.523 2 12 2zm1.06 12.355-2.55-2.72-4.98 2.72 5.48-5.815 2.61 2.72 4.92-2.72-5.48 5.815z" />
        </svg>
      ),
    },
    {
      id: 'call',
      label: `Call ${SALON_INFO.displayPhone}`,
      href: `tel:${SALON_INFO.phone}`,
      isExternal: false,
      color: 'bg-emerald-600 border-emerald-400',
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
      ),
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp Concierge',
      href: `https://wa.me/${SALON_INFO.whatsappNumber}?text=Hello%20JoJo's%20Makeover%20Studio!%20I%20want%20to%20inquire%20about%20your%20services.`,
      isExternal: true,
      color: 'bg-[#25D366] border-emerald-300',
      icon: (
        <div className="relative">
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
            <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.76.459 3.474 1.333 4.988l-1.417 5.176 5.297-1.389c1.455.794 3.096 1.213 4.773 1.214h.004c5.505 0 9.988-4.478 9.989-9.984 0-2.669-1.038-5.176-2.925-7.062a9.925 9.925 0 0 0-7.057-2.927zm5.952 14.284c-.25.702-1.448 1.34-2.008 1.424-.515.077-1.189.109-1.921-.125-.445-.141-1.018-.328-1.758-.648-3.1-1.341-5.116-4.48-5.271-4.688-.155-.208-1.268-1.688-1.268-3.218 0-1.53.8-2.285 1.085-2.597.284-.312.622-.39.83-.39.208 0 .415.002.597.01.196.009.46-.074.721.552.27.65.918 2.246.998 2.408.08.162.133.352.026.562-.106.21-.16.34-.315.524-.155.184-.327.412-.468.553-.155.155-.317.324-.136.634.18.31.802 1.325 1.724 2.146 1.185 1.055 2.184 1.382 2.494 1.537.31.155.492.13.673-.078.181-.208.777-.905.984-1.216.208-.311.415-.26.699-.155.284.104 1.81.854 2.12 1.009.31.155.518.234.596.364.078.13.078.753-.172 1.455z" />
          </svg>
          <span className="absolute top-0 right-0 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
        </div>
      ),
    },
    {
      id: 'booking',
      label: 'Book VIP Suite',
      onClick: () => {
        setIsOpen(false);
        navigate('/booking');
      },
      color: 'gold-gradient-btn border-amber-300',
      icon: <Sparkles className="w-5 h-5 fill-white" />,
    },
  ];

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      
      {/* Expanded Speed-Dial Options */}
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col items-end gap-3">
            {options.map((opt, index) => (
              <motion.div
                key={opt.id}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.8 }}
                transition={{
                  type: 'spring',
                  stiffness: 350,
                  damping: 24,
                  delay: (options.length - 1 - index) * 0.05,
                }}
              >
                {opt.onClick ? (
                  <button
                    onClick={opt.onClick}
                    className="group flex items-center gap-3 active:scale-95 transition-transform"
                    title={opt.label}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-500/30 shadow-lg">
                      {opt.label}
                    </span>
                    <div className={`w-12 h-12 rounded-full ${opt.color} text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform border`}>
                      {opt.icon}
                    </div>
                  </button>
                ) : (
                  <a
                    href={opt.href}
                    target={opt.isExternal ? '_blank' : '_self'}
                    rel={opt.isExternal ? 'noopener noreferrer' : ''}
                    className="group flex items-center gap-3 active:scale-95 transition-transform"
                    title={opt.label}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-500/30 shadow-lg">
                      {opt.label}
                    </span>
                    <div className={`w-12 h-12 rounded-full ${opt.color} text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform border`}>
                      {opt.icon}
                    </div>
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Speed-Dial Trigger Button */}
      <MagneticButton strength={0.3} onClick={toggleDial}>
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className={`group flex items-center gap-2.5 px-4 py-3 rounded-full transition-all duration-300 shadow-2xl ${
            isOpen
              ? 'bg-slate-900 text-white border border-slate-700 hover:bg-slate-800'
              : 'gold-gradient-btn text-white border border-amber-300/60 animate-pulse-glow'
          }`}
          aria-label="Contact Speed Dial Menu"
        >
          {isOpen ? (
            <motion.div initial={{ rotate: -90 }} animate={{ rotate: 0 }} transition={{ duration: 0.25 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <div className="relative flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.76.459 3.474 1.333 4.988l-1.417 5.176 5.297-1.389c1.455.794 3.096 1.213 4.773 1.214h.004c5.505 0 9.988-4.478 9.989-9.984 0-2.669-1.038-5.176-2.925-7.062a9.925 9.925 0 0 0-7.057-2.927zm5.952 14.284c-.25.702-1.448 1.34-2.008 1.424-.515.077-1.189.109-1.921-.125-.445-.141-1.018-.328-1.758-.648-3.1-1.341-5.116-4.48-5.271-4.688-.155-.208-1.268-1.688-1.268-3.218 0-1.53.8-2.285 1.085-2.597.284-.312.622-.39.83-.39.208 0 .415.002.597.01.196.009.46-.074.721.552.27.65.918 2.246.998 2.408.08.162.133.352.026.562-.106.21-.16.34-.315.524-.155.184-.327.412-.468.553-.155.155-.317.324-.136.634.18.31.802 1.325 1.724 2.146 1.185 1.055 2.184 1.382 2.494 1.537.31.155.492.13.673-.078.181-.208.777-.905.984-1.216.208-.311.415-.26.699-.155.284.104 1.81.854 2.12 1.009.31.155.518.234.596.364.078.13.078.753-.172 1.455z" />
              </svg>
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
              </span>
            </div>
          )}

          <span className="text-xs font-bold uppercase tracking-wider">
            {isOpen ? (lang === 'en' ? 'Close' : 'বন্ধ করুন') : (lang === 'en' ? 'Contact Concierge' : 'যোগাযোগ')}
          </span>
        </motion.button>
      </MagneticButton>

    </div>
  );
}
