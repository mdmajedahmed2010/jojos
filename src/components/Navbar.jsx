import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SALON_INFO } from '../data/salonData';
import { Phone, MessageCircle, Globe, Menu, X, Sparkles, Search, User } from 'lucide-react';
import { MagneticButton } from './motion/MotionWrapper';

export default function Navbar({ lang, setLang, openSearch, openAuthModal, user }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: { en: "Home", bn: "হোম" } },
    { to: "/about", label: { en: "About", bn: "আমাদের গল্প" } },
    { to: "/services", label: { en: "Services & Pricing", bn: "সার্ভিস ও প্রাইস" } },
    { to: "/reels", label: { en: "Reels & Tour", bn: "ভিডিও রিলস" } },
    { to: "/gallery", label: { en: "Gallery", bn: "গ্যালারি" } },
    { to: "/reviews", label: { en: "Reviews", bn: "রিভিউসমূহ" } },
    { to: "/faq", label: { en: "FAQ", bn: "প্রশ্নোত্তর" } },
    { to: "/contact", label: { en: "Contact", bn: "যোগাযোগ" } },
  ];

  const handleAccountClick = () => {
    const stored = localStorage.getItem('jojo_user');
    if (stored || user) {
      navigate('/account');
    } else {
      if (openAuthModal) openAuthModal();
      else navigate('/account');
    }
  };

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`transition-all duration-300 w-full relative z-40 ${
        isScrolled ? 'glass-nav py-2 shadow-lg shadow-amber-950/5' : 'bg-[#FAF9F6]/95 backdrop-blur-md py-2.5 sm:py-3.5 border-b border-amber-500/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Brand Logo & Name with Motion Glow */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-fit">
            <motion.div
              whileHover={{ scale: 1.08, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden p-0.5 border border-amber-500/50 shadow-md shrink-0"
            >
              <img 
                src="/assets/logo.jpg" 
                alt="JoJo's Makeovers Logo" 
                className="w-full h-full object-cover rounded-full"
                onError={(e) => { e.target.style.display='none'; }}
              />
              <div className="w-full h-full bg-gradient-to-tr from-amber-600 to-amber-300 rounded-full flex items-center justify-center font-cinzel font-bold text-white text-lg sm:text-xl">
                J
              </div>
            </motion.div>
            <div className="shrink-0">
              <span className="font-cinzel text-base sm:text-xl lg:text-2xl font-bold tracking-wider gold-gradient-text block leading-none">
                JOJO'S
              </span>
              <span className="text-[7px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.28em] uppercase text-slate-500 font-bold block">
                Makeover Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links with Framer Motion Active Layout Pill */}
          <nav className="hidden xl:flex items-center gap-1 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-500/25 shadow-sm">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className="relative text-[11px] uppercase tracking-wider font-bold px-3 py-1 rounded-full whitespace-nowrap transition-colors"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavPillDesktop"
                        className="absolute inset-0 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 rounded-full shadow-sm"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className={`relative z-10 ${isActive ? 'text-white font-extrabold' : 'text-slate-800 hover:text-amber-900'}`}>
                      {link.label[lang]}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Compact Navigation Links for Large Screens (1024px to 1280px) */}
          <nav className="hidden lg:flex xl:hidden items-center gap-0.5 bg-white/95 backdrop-blur-md px-2 py-1 rounded-full border border-amber-500/25 shadow-sm">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className="relative text-[10px] uppercase tracking-tight font-bold px-2 py-0.5 rounded-full whitespace-nowrap transition-colors"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavPillLaptop"
                        className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-800 rounded-full"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className={`relative z-10 ${isActive ? 'text-white font-extrabold' : 'text-slate-800 hover:text-amber-900'}`}>
                      {link.label[lang]}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop & Laptop Actions with Magnetic Pull */}
          <div className="hidden lg:flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-fit">
            
            {/* Search Button */}
            <MagneticButton strength={0.25} onClick={openSearch}>
              <button
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-amber-500/30 text-slate-700 hover:text-amber-900 text-xs shadow-sm hover:border-amber-500 transition-colors"
                title="Search Services (Ctrl+K)"
              >
                <Search className="w-3.5 h-3.5 text-amber-600" />
                <span className="text-[10px] font-bold uppercase tracking-wider hidden xl:inline">
                  {lang === 'en' ? 'Search' : 'খুঁজুন'}
                </span>
              </button>
            </MagneticButton>

            {/* Language Switcher */}
            <MagneticButton strength={0.25} onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}>
              <button
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-amber-500/30 text-slate-700 hover:text-amber-900 text-xs font-bold shadow-sm hover:border-amber-500 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-amber-600" />
                <span className="text-[10px] uppercase font-bold">
                  {lang === 'en' ? 'বাংলা' : 'EN'}
                </span>
              </button>
            </MagneticButton>

            {/* VIP Account Button */}
            <MagneticButton strength={0.25} onClick={handleAccountClick}>
              <button
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-400/40 text-amber-950 hover:bg-amber-100 text-xs font-bold shadow-sm transition-colors"
                title="VIP Customer Account"
              >
                <User className="w-3.5 h-3.5 text-amber-600" />
                <span className="text-[10px] uppercase font-bold hidden xl:inline">
                  {user ? user.name.split(' ')[0] : (lang === 'en' ? 'Account' : 'প্রোফাইল')}
                </span>
              </button>
            </MagneticButton>

            {/* VIP Booking Button with Magnetic Effect */}
            <MagneticButton strength={0.35}>
              <Link
                to="/booking"
                className="gold-gradient-btn text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full flex items-center justify-center gap-1.5 shadow-md hover:shadow-amber-500/20 whitespace-nowrap shrink-0 block"
              >
                <Sparkles className="w-3.5 h-3.5 fill-white shrink-0 inline" />
                <span className="whitespace-nowrap">{lang === 'en' ? 'VIP Booking' : 'বুকিং'}</span>
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile Right Quick Action Icons */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleAccountClick}
              className="p-2 rounded-full bg-white border border-amber-500/30 text-slate-800 shadow-sm"
              title="Account"
            >
              <User className="w-4 h-4 text-amber-700" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={openSearch}
              className="p-2 rounded-full bg-white border border-amber-500/30 text-slate-800 shadow-sm"
              title="Search"
            >
              <Search className="w-4 h-4 text-amber-700" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="px-2 py-1.5 rounded-full bg-white border border-amber-500/30 text-[10px] font-bold text-slate-800 shadow-sm"
            >
              {lang === 'en' ? 'BN' : 'EN'}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-slate-900 text-white shadow-md"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>

        </div>
      </div>

      {/* Mobile Animated Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white/98 backdrop-blur-2xl border-t border-amber-500/20 py-4 px-4 shadow-2xl overflow-hidden relative z-50"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.3 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-colors ${
                        isActive
                          ? 'bg-amber-500 text-white shadow-sm font-extrabold'
                          : 'text-slate-800 hover:bg-amber-50'
                      }`
                    }
                  >
                    <span>{link.label[lang]}</span>
                    <span className="text-amber-400 font-serif">→</span>
                  </NavLink>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.04, duration: 0.3 }}
                className="pt-3 border-t border-slate-100 flex flex-col gap-2 mt-1"
              >
                <Link
                  to="/booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg"
                >
                  <Sparkles className="w-4 h-4 fill-white" />
                  <span>{lang === 'en' ? 'Book VIP Suite' : 'অ্যাপয়েন্টমেন্ট বুকিং দিন'}</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
