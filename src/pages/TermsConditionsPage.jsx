import React from 'react';
import { FileText } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function TermsConditionsPage({ lang }) {
  return (
    <div className="py-6 sm:py-10 pb-20">
      
      {/* Header */}
      <div className="relative py-16 bg-gradient-to-b from-[#FFFBF0] via-[#FAF9F5] to-[#FAF9F5] border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
            <FileText className="w-3.5 h-3.5 text-amber-600" />
            <span>{lang === 'en' ? 'Studio Guidelines & Rules' : 'শর্তাবলী ও নীতিমালা'}</span>
          </div>

          <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            {lang === 'en' ? (
              <>Terms & <span className="gold-gradient-text italic font-serif font-normal">Conditions</span></>
            ) : (
              <>ব্যবহারের <span className="gold-gradient-text italic font-serif font-normal">শর্তাবলী</span></>
            )}
          </h1>

          <p className="text-slate-700 text-sm font-normal max-w-xl mx-auto">
            Rules and guidelines governing reservations, deposits, cancellations, and studio visits at {SALON_INFO.name}.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-amber-500/30 bg-white shadow-xl space-y-8 text-slate-700 text-xs sm:text-sm font-normal leading-relaxed">
          
          <section>
            <h2 className="font-serif text-xl font-bold text-amber-900 mb-3">
              1. Appointment Booking & Advance Deposit
            </h2>
            <p>
              To confirm dates for HD Bridal Makeover packages, a <strong>40% non-refundable advance deposit</strong> is required. Dates are locked strictly on a first-come, first-served basis upon receipt of deposit.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-amber-900 mb-3">
              2. Rescheduling & Cancellation Policy
            </h2>
            <p>
              If a client needs to reschedule a bridal date due to unforeseen circumstances, notice must be provided at least 7 days in advance. Rescheduling is subject to room and artist availability on the requested new date.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-amber-900 mb-3">
              3. Arrival Time & Studio Etiquette
            </h2>
            <p>
              Clients are kindly requested to arrive 15 minutes prior to their scheduled appointment time at H & M Tower (4th Floor), SK Mujib Road, Agrabad. Delays of more than 30 minutes may require adjusting the hair or styling schedule to accommodate subsequent appointments.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-amber-900 mb-3">
              4. Product Authenticity Guarantee
            </h2>
            <p>
              We guarantee that all cosmetics, hair care treatments (Keratin, Rebonding, Botox), and skin serums applied in our studio are 100% authentic imported products from verified international manufacturers.
            </p>
          </section>

        </div>
      </div>

    </div>
  );
}
