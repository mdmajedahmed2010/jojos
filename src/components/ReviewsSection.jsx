import React from 'react';
import { motion } from 'framer-motion';
import { REVIEWS, SALON_INFO } from '../data/salonData';
import { Star, MessageSquareQuote, CheckCircle2, ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn, StaggerContainer, StaggerItem, TiltCard, MagneticButton } from './motion/MotionWrapper';

export default function ReviewsSection({ lang, limit = 4, showViewAllBtn = true }) {
  const displayedReviews = limit ? REVIEWS.slice(0, limit) : REVIEWS;

  return (
    <section id="reviews" className="py-16 sm:py-28 relative z-10 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 bg-white shadow-sm">
              <MessageSquareQuote className="w-3.5 h-3.5 text-amber-600" />
              <span>{lang === 'en' ? 'Verified Client Testimonials' : 'কাস্টমারদের প্রতিক্রিয়া ও অভিজ্ঞতা'}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 sm:mb-6">
              {lang === 'en' ? (
                <>Loved by <span className="gold-gradient-text italic">Hundreds of Brides</span></>
              ) : (
                <>আমাদের সন্তুষ্ট কনে ও <span className="gold-gradient-text italic font-normal">কাস্টমারদের মতামত</span></>
              )}
            </h2>

            <p className="text-slate-700 text-xs sm:text-base font-normal">
              {lang === 'en'
                ? 'Read authentic reviews from brides and clients who trusted JoJo\'s Makeover Studio for their special occasions.'
                : 'আগ্রাবাদের আমাদের স্টুডিওতে সার্ভিস নেওয়া কাস্টমারদের শতভাগ জেনুইন ফিডব্যাক।'}
            </p>

            {/* Rating Summary Pill */}
            <div className="mt-6 sm:mt-8 inline-flex items-center gap-3 sm:gap-4 p-3 sm:p-3.5 px-4 sm:px-6 rounded-2xl glass-panel border border-amber-500/30 bg-white shadow-md">
              <div className="flex items-center text-amber-500 shrink-0">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 sm:w-5 h-3.5 sm:h-5 fill-amber-500" />
                ))}
              </div>
              <div className="text-left">
                <span className="font-cinzel font-bold text-base sm:text-lg text-slate-900 block leading-none">
                  {SALON_INFO.googleRating} / 5.0
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase text-slate-600 tracking-wider font-bold">
                  Google Maps & Facebook Rating
                </span>
              </div>
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 sm:ml-2 text-[11px] sm:text-xs text-amber-900 font-bold hover:text-amber-700 underline flex items-center gap-1 shrink-0"
              >
                <span className="hidden sm:inline">View on Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Reviews Grid */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6">
          {displayedReviews.map((rev) => (
            <StaggerItem key={rev.id}>
              <TiltCard maxTilt={6} className="h-full glass-panel rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 border border-amber-500/20 bg-white relative flex flex-col justify-between shadow-sm hover:shadow-xl">
                <div>
                  {/* Rating Stars & Date */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2 sm:mb-4 gap-1">
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 sm:w-4 h-3 sm:h-4 fill-amber-500" />
                      ))}
                    </div>
                    <span className="text-[9px] sm:text-[11px] text-slate-500 font-medium">{rev.date}</span>
                  </div>

                  {/* Quote */}
                  <p className="text-slate-800 text-[11px] sm:text-sm font-normal italic leading-snug sm:leading-relaxed mb-4 sm:mb-6 line-clamp-4">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Author Footer */}
                <div className="flex items-center gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-slate-100">
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-700/30 border border-amber-500/40 flex items-center justify-center font-cinzel font-bold text-amber-900 text-xs sm:text-base shrink-0">
                    {rev.name[0]}
                  </div>
                  <div className="truncate">
                    <h4 className="font-serif text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1 truncate">
                      <span className="truncate">{rev.name}</span>
                      <CheckCircle2 className="w-3 h-3 text-amber-600 shrink-0" title="Verified Client" />
                    </h4>
                    <span className="text-[9px] sm:text-[11px] text-slate-500 font-medium block truncate">{rev.role}</span>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* View All Reviews Button */}
        {showViewAllBtn && (
          <FadeIn direction="up" delay={0.2} className="mt-10 sm:mt-16 text-center">
            <MagneticButton strength={0.3}>
              <Link
                to="/reviews"
                className="gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-full inline-flex items-center gap-2 shadow-xl block"
              >
                <span>{lang === 'en' ? 'Read All Client Testimonials' : 'সকল ক্লায়েন্ট রিভিউ পড়ুন'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>
          </FadeIn>
        )}

      </div>
    </section>
  );
}
