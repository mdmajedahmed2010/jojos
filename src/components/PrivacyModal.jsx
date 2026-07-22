import React from 'react';
import { X, ShieldCheck, Lock } from 'lucide-react';

export default function PrivacyModal({ isOpen, onClose, lang }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden border border-amber-500/40 shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-700 hover:text-amber-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 text-amber-900 text-xs font-bold uppercase tracking-widest mb-2">
          <ShieldCheck className="w-4 h-4 text-amber-700" />
          <span>{lang === 'en' ? 'Client Confidentiality & Privacy Policy' : 'প্রাইভেসি পলিসি ও ক্লায়েন্ট নিরাপত্তা'}</span>
        </div>

        <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6">
          {lang === 'en' ? 'Privacy Policy & Terms of Service' : 'গোপনীয়তা নীতিমালা ও শর্তাবলী'}
        </h3>

        <div className="space-y-4 text-slate-700 text-xs sm:text-sm font-normal leading-relaxed">
          <p>
            {lang === 'en'
              ? 'At JoJo\'s Makeover Studio & Salon, we prioritize client privacy, personal data security, and VIP confidentiality above all else. Your personal details, contact numbers, and makeover photos are handled with maximum care.'
              : 'জোজো\'স মেকওভার স্টুডিও এন্ড সেলুনে আমরা সকল ক্লায়েন্টের ব্যক্তিগত তথ্য, ফোন নম্বর এবং ফটোর সম্পূর্ণ গোপনীয়তা ও সুরক্ষা নিশ্চিত করি।'}
          </p>

          <h4 className="font-serif font-bold text-amber-900 text-sm pt-2">
            1. Client Photography & Social Media Consent
          </h4>
          <p>
            {lang === 'en'
              ? 'Photos and video reels are recorded only with explicit client consent. VIP bridal suite privacy is strictly guaranteed for clients who request confidential makeovers.'
              : 'মেকওভার ও ব্রাইডাল ফটো এবং ভিডিও কেবলমাত্র কনের অনুমতি সাপেক্ষে প্রচার করা হয়। প্রাইভেট ভিআইপি রুমের গোপনীয়তা শতভাগ সংরক্ষিত থাকে।'}
          </p>

          <h4 className="font-serif font-bold text-amber-900 text-sm pt-2">
            2. Advance Booking & Deposit Rules
          </h4>
          <p>
            {lang === 'en'
              ? 'Bridal date holds require a 40% non-refundable advance deposit. Date shifts are subject to studio room availability.'
              : 'ব্রাইডাল ডেট নিশ্চিত করতে ৪০% অ্যাডভান্স জমা আবশ্যক। নতুন ডেটে মেকওভার নেওয়ার ক্ষেত্রে স্টুডিও রুমের খালি থাকা সাপেক্ষে স্থানান্তরিত হতে পারে।'}
          </p>

          <h4 className="font-serif font-bold text-amber-900 text-sm pt-2">
            3. Hygiene & Sanitation Commitment
          </h4>
          <p>
            {lang === 'en'
              ? 'All brushes, sponges, hair equipment, and facial tools undergo clinical UV sterilization between every client session.'
              : 'আমাদের সকল মেকআপ ব্রাশ, স্পঞ্জ এবং স্কিন কেয়ার ইকুইপমেন্ট প্রতিবার ব্যবহারের পর ইউভি নির্বীজন করা হয়।'}
          </p>
        </div>

        <div className="mt-8 pt-4 border-t border-slate-100 text-right">
          <button
            onClick={onClose}
            className="gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-xl shadow-md"
          >
            {lang === 'en' ? 'I Understand & Agree' : 'ঠিক আছে'}
          </button>
        </div>

      </div>
    </div>
  );
}
