import React from 'react';
import GallerySection from '../components/GallerySection';
import { Image as ImageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function GalleryPage({ lang }) {
  const navigate = useNavigate();

  return (
    <div className="py-6 sm:py-10 pb-20">
      <div className="relative py-16 bg-gradient-to-b from-[#FFFBF0] via-[#FAF9F5] to-[#FAF9F5] border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
            <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
            <span>{lang === 'en' ? 'Portfolio & Masterpieces' : 'পোর্টফোলিও ও গ্যালারি'}</span>
          </div>

          <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            {lang === 'en' ? (
              <>Visual <span className="gold-gradient-text italic font-serif font-normal">Gallery & Artistry</span></>
            ) : (
              <>আমাদের ব্রাইডাল ও <span className="gold-gradient-text italic font-serif font-normal">মেকওভার গ্যালারি</span></>
            )}
          </h1>

          <p className="text-slate-700 text-sm sm:text-base font-normal max-w-2xl mx-auto">
            Explore our complete portfolio featuring bridal makeup, hair keratin, hydrafacial glow, and nail extension transformations.
          </p>
        </div>
      </div>

      <GallerySection
        lang={lang}
        openBooking={() => navigate('/booking')}
      />
    </div>
  );
}
