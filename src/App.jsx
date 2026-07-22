import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import ScrollToTop from './components/ScrollToTop';
import TopAnnouncementBar from './components/TopAnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OfficeTourModal from './components/OfficeTourModal';
import SearchModal from './components/SearchModal';
import AuthModal from './components/AuthModal';
import FloatingSpeedDial from './components/FloatingSpeedDial';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/motion/CustomCursor';
import { ToastProvider } from './components/motion/ToastManager';
import { PageTransition } from './components/motion/MotionWrapper';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ReelsPage from './pages/ReelsPage';
import GalleryPage from './pages/GalleryPage';
import ReviewsPage from './pages/ReviewsPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import BookingPage from './pages/BookingPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import AccountPage from './pages/AccountPage';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isOfficeTourOpen, setIsOfficeTourOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const stored = localStorage.getItem('jojo_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#FAF9F6] text-slate-900 selection:bg-amber-500/30 selection:text-amber-950 font-sans flex flex-col justify-between relative overflow-x-hidden">
        
        {/* Ambient Gold Cursor Spotlight */}
        <CustomCursor />

        {/* Scroll to Top on Route Navigation & Top Scroll Progress Bar */}
        <ScrollToTop />
        <ScrollProgress />

        {/* Combined Unified Sticky Header Wrapper */}
        <header className="sticky top-0 z-40 w-full">
          <TopAnnouncementBar lang={lang} />
          <Navbar
            lang={lang}
            setLang={setLang}
            openSearch={() => setIsSearchOpen(true)}
            openAuthModal={() => setIsAuthOpen(true)}
            user={user}
          />
        </header>

        {/* Multi-Page Routes with AnimatePresence Page Transitions */}
        <main className="grow">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><HomePage lang={lang} openOfficeTourModal={() => setIsOfficeTourOpen(true)} /></PageTransition>} />
              <Route path="/about" element={<PageTransition><AboutPage lang={lang} /></PageTransition>} />
              <Route path="/services" element={<PageTransition><ServicesPage lang={lang} /></PageTransition>} />
              <Route path="/services/:serviceId" element={<PageTransition><ServiceDetailPage lang={lang} /></PageTransition>} />
              <Route path="/reels" element={<PageTransition><ReelsPage lang={lang} openOfficeTourModal={() => setIsOfficeTourOpen(true)} /></PageTransition>} />
              <Route path="/gallery" element={<PageTransition><GalleryPage lang={lang} /></PageTransition>} />
              <Route path="/reviews" element={<PageTransition><ReviewsPage lang={lang} /></PageTransition>} />
              <Route path="/faq" element={<PageTransition><FaqPage lang={lang} /></PageTransition>} />
              <Route path="/contact" element={<PageTransition><ContactPage lang={lang} /></PageTransition>} />
              <Route path="/privacy-policy" element={<PageTransition><PrivacyPolicyPage lang={lang} /></PageTransition>} />
              <Route path="/terms-and-conditions" element={<PageTransition><TermsConditionsPage lang={lang} /></PageTransition>} />
              <Route path="/booking" element={<PageTransition><BookingPage lang={lang} /></PageTransition>} />
              <Route path="/booking-confirmation" element={<PageTransition><BookingConfirmationPage lang={lang} /></PageTransition>} />
              <Route path="/account" element={<PageTransition><AccountPage user={user} onLogout={() => setUser(null)} lang={lang} /></PageTransition>} />
              <Route path="*" element={<PageTransition><HomePage lang={lang} openOfficeTourModal={() => setIsOfficeTourOpen(true)} /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </main>

        {/* Luxury Footer */}
        <Footer lang={lang} />

        {/* High-Fashion Expanding Contact Speed-Dial Widget */}
        <FloatingSpeedDial lang={lang} />

        {/* Modals */}
        <OfficeTourModal
          isOpen={isOfficeTourOpen}
          onClose={() => setIsOfficeTourOpen(false)}
          lang={lang}
        />

        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          lang={lang}
        />

        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onLoginSuccess={(userData) => setUser(userData)}
          lang={lang}
        />

      </div>
    </ToastProvider>
  );
}

