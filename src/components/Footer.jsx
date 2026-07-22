import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SALON_INFO } from '../data/salonData';
import { MapPin, Phone, MessageCircle, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem, MagneticButton } from './motion/MotionWrapper';

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export default function Footer({ lang }) {
  return (
    <footer className="bg-[#0F172A] border-t border-amber-500/30 pt-12 sm:pt-16 pb-10 sm:pb-12 relative z-10 text-slate-300 text-xs font-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-slate-800">
          
          {/* Col 1 & 2: Brand Info */}
          <StaggerItem className="sm:col-span-2 space-y-3.5">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/assets/logo.jpg"
                alt="JoJo's Logo"
                className="w-10 h-10 rounded-full border border-amber-500/40 object-cover"
              />
              <div>
                <span className="font-cinzel text-xl font-bold gold-gradient-text block leading-none">
                  JOJO'S
                </span>
                <span className="text-[9px] uppercase tracking-widest text-slate-400 block font-bold">
                  Makeover Studio & Salon
                </span>
              </div>
            </Link>

            <p className="text-slate-300 leading-relaxed text-xs max-w-sm">
              {SALON_INFO.bilingualTagline[lang]}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <MagneticButton strength={0.3}>
                <a
                  href={SALON_INFO.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-slate-800 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 transition-colors block"
                  title="Facebook Page"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.3}>
                <a
                  href={`https://wa.me/${SALON_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-slate-800 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/20 transition-colors block"
                  title="WhatsApp Direct"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.3}>
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-slate-800 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 transition-colors block"
                  title="Google Maps"
                >
                  <MapPin className="w-4 h-4" />
                </a>
              </MagneticButton>
            </div>
          </StaggerItem>

          {/* Col 3: Quick Navigation */}
          <StaggerItem>
            <h4 className="font-cinzel text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 sm:mb-4 text-amber-300">
              Navigation
            </h4>
            <ul className="space-y-2 font-medium">
              <li><Link to="/" className="hover:text-amber-300 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-amber-300 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-amber-300 transition-colors">Services & Menu</Link></li>
              <li><Link to="/reels" className="hover:text-amber-300 transition-colors">Video Reels</Link></li>
              <li><Link to="/gallery" className="hover:text-amber-300 transition-colors">Gallery Portfolio</Link></li>
              <li><Link to="/reviews" className="hover:text-amber-300 transition-colors">Client Reviews</Link></li>
            </ul>
          </StaggerItem>

          {/* Col 4: Legal & Help */}
          <StaggerItem>
            <h4 className="font-cinzel text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 sm:mb-4 text-amber-300">
              Legal & Help
            </h4>
            <ul className="space-y-2 font-medium">
              <li><Link to="/faq" className="hover:text-amber-300 transition-colors">FAQ & Help</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-amber-300 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-amber-300 transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/contact" className="hover:text-amber-300 transition-colors">Contact & Map</Link></li>
              <li><Link to="/booking" className="hover:text-amber-300 transition-colors">VIP Booking</Link></li>
            </ul>
          </StaggerItem>

          {/* Col 5: Location & Contact */}
          <StaggerItem>
            <h4 className="font-cinzel text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 sm:mb-4 text-amber-300">
              Agrabad Studio
            </h4>
            <p className="text-xs text-slate-300 mb-2 sm:mb-3 leading-relaxed">
              H & M Tower (4th Floor), 23, C/A, SK Mujib Road, Chattogram 4100
            </p>
            <p className="text-amber-300 font-bold text-xs mb-3">
              📞 {SALON_INFO.displayPhone}
            </p>

            <MagneticButton strength={0.3} className="w-full">
              <Link
                to="/booking"
                className="gold-gradient-btn text-white font-bold text-[11px] uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-md block text-center"
              >
                Book Appointment
              </Link>
            </MagneticButton>
          </StaggerItem>

        </StaggerContainer>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] sm:text-[11px] text-slate-400 text-center sm:text-left">
          <p>© {new Date().getFullYear()} JoJo's Makeover Studio & Salon. All Rights Reserved.</p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 font-medium">
            <Link to="/privacy-policy" className="hover:text-amber-300 transition-colors flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacy Policy</span>
            </Link>

            <Link to="/terms-and-conditions" className="hover:text-amber-300 transition-colors">
              Terms & Conditions
            </Link>

            <Link to="/contact" className="hover:text-amber-300 transition-colors">
              Chattogram, Bangladesh
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
