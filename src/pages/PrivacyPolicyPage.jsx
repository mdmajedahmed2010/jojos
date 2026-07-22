import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function PrivacyPolicyPage({ lang }) {
  return (
    <div className="py-6 sm:py-10 pb-20">
      
      {/* Header */}
      <div className="relative py-16 bg-gradient-to-b from-[#FFFBF0] via-[#FAF9F5] to-[#FAF9F5] border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            <span>{lang === 'en' ? 'Client Protection & Safety' : 'গোপনীয়তা নীতিমালা'}</span>
          </div>

          <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            {lang === 'en' ? (
              <>Privacy <span className="gold-gradient-text italic font-serif font-normal">Policy</span></>
            ) : (
              <>গোপনীয়তা <span className="gold-gradient-text italic font-serif font-normal">নীতিমালা</span></>
            )}
          </h1>

          <p className="text-slate-700 text-sm font-normal max-w-xl mx-auto">
            Last Updated: July 2026 • Official Policy of {SALON_INFO.name}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-amber-500/30 bg-white shadow-xl space-y-8 text-slate-700 text-xs sm:text-sm font-normal leading-relaxed">
          
          <section>
            <h2 className="font-serif text-xl font-bold text-amber-900 mb-3 flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-700" />
              <span>1. Client Confidentiality & Data Protection</span>
            </h2>
            <p>
              At JoJo's Makeover Studio & Salon, we are deeply committed to protecting your personal information, contact details, booking records, and identity. Any information collected during appointment reservations (such as your name, phone number, and service preferences) is used strictly for scheduling purposes and will never be shared with third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-amber-900 mb-3">
              2. Photography & Social Media Consent
            </h2>
            <p>
              We take pride in showcasing our bridal and makeover artistry on our official Facebook page and website. However, client photography and video recording are conducted <strong>strictly with explicit client consent</strong>.
            </p>
            <p className="mt-2 text-slate-600">
              Brides who request absolute privacy in our private VIP suites will have complete confidentiality with no photography or public publication.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-amber-900 mb-3">
              3. VIP Room Privacy & Sanitation Safety
            </h2>
            <p>
              Our studio located at H & M Tower (4th Floor), SK Mujib Road, Agrabad, features private air-conditioned VIP suites reserved exclusively for brides. All makeup brushes, sponges, and cosmetic tools undergo clinical UV sterilization after every use.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-amber-900 mb-3">
              4. Contact for Privacy Concerns
            </h2>
            <p>
              If you have any questions or specific requests regarding your data or photo privacy, please contact our studio manager directly at <strong>{SALON_INFO.displayPhone}</strong> or via WhatsApp.
            </p>
          </section>

        </div>
      </div>

    </div>
  );
}
