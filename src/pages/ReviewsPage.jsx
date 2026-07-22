import React, { useState } from 'react';
import ReviewsSection from '../components/ReviewsSection';
import ReviewSubmitModal from '../components/ReviewSubmitModal';
import { MessageSquareQuote, PlusCircle, Star } from 'lucide-react';
import { REVIEWS } from '../data/salonData';

export default function ReviewsPage({ lang }) {
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  const handleAddReview = (newReview) => {
    setReviewsList([newReview, ...reviewsList]);
  };

  return (
    <div className="py-6 sm:py-10 pb-20">
      
      {/* Header Banner */}
      <div className="relative py-16 bg-gradient-to-b from-[#FFFBF0] via-[#FAF9F6] to-[#FAF9F6] border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
            <MessageSquareQuote className="w-3.5 h-3.5 text-amber-600" />
            <span>{lang === 'en' ? 'Client Feedback & Ratings' : 'কাস্টমারদের অভিজ্ঞতা ও মতামত'}</span>
          </div>

          <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            {lang === 'en' ? (
              <>Client <span className="gold-gradient-text italic font-serif font-normal">Testimonials & Reviews</span></>
            ) : (
              <>আমাদের কাস্টমারদের <span className="gold-gradient-text italic font-serif font-normal">রিভিউসমূহ</span></>
            )}
          </h1>

          <p className="text-slate-700 text-sm sm:text-base font-normal max-w-xl mx-auto mb-6">
            4.4 / 5.0 rating on Google Maps & Facebook based on 180+ verified reviews in Chattogram.
          </p>

          <button
            onClick={() => setIsSubmitModalOpen(true)}
            className="gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full inline-flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
          >
            <PlusCircle className="w-4 h-4 fill-white" />
            <span>{lang === 'en' ? 'Submit Your Experience' : 'আপনার মতামত লিখুন'}</span>
          </button>
        </div>
      </div>

      <ReviewsSection
        lang={lang}
      />

      <ReviewSubmitModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        lang={lang}
        onAddReview={handleAddReview}
      />

    </div>
  );
}
