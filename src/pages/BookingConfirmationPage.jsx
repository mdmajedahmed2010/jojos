import React, { useRef } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { SALON_INFO } from '../data/salonData';
import { Sparkles, Printer, MessageCircle, CheckCircle2, Calendar, Clock, MapPin, Phone, User, ShieldCheck, ArrowLeft, Download, Award } from 'lucide-react';

export default function BookingConfirmationPage({ lang }) {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData || {
    invoiceNo: `INV-JOJO-${Math.floor(100000 + Math.random() * 900000)}`,
    serviceTitle: "Royal Bridal Makeover (HD/3D)",
    price: "BDT 15,000",
    date: new Date().toISOString().split('T')[0],
    time: "11:00 AM",
    name: "Valued Client",
    phone: "+880 1645-331535",
    notes: "VIP Suite Reservation Request",
    createdAt: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  };

  const handlePrint = () => {
    window.print();
  };

  const constructWhatsAppUrl = () => {
    const text = `👑 *JOJO'S MAKEOVER STUDIO & SALON*\n` +
      `🧾 *OFFICIAL BOOKING VOUCHER & INVOICE*\n` +
      `--------------------------------------\n` +
      `📄 *Invoice No*: ${bookingData.invoiceNo}\n` +
      `👤 *Client Name*: ${bookingData.name}\n` +
      `📞 *Phone*: ${bookingData.phone}\n\n` +
      `💅 *Service Reserved*: ${bookingData.serviceTitle}\n` +
      `📅 *Appointment Date*: ${bookingData.date}\n` +
      `⏰ *Time Slot*: ${bookingData.time}\n` +
      `👑 *Room Type*: VIP Private Air-Conditioned Suite\n` +
      `💵 *Estimated Amount*: ${bookingData.price}\n\n` +
      `📍 *Studio Location*: H & M Tower (4th Floor), SK Mujib Road, Agrabad, Chattogram.\n` +
      `--------------------------------------\n` +
      `Please confirm slot availability for my deposit!`;
    return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="py-8 sm:py-12 pb-24 bg-[#FAF9F6] min-h-screen">
      
      {/* Print Stylesheet overlay */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #printable-invoice, #printable-invoice * { visibility: visible; }
          #printable-invoice { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Top Breadcrumb & Action Controls */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 no-print flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/booking"
          className="inline-flex items-center gap-2 text-xs font-bold text-amber-950 uppercase tracking-wider bg-white px-4 py-2 rounded-full border border-amber-500/30 shadow-sm hover:bg-amber-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>New Reservation</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-full bg-white text-slate-800 border border-slate-300 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-sm hover:bg-slate-50 transition-colors"
          >
            <Printer className="w-4 h-4 text-amber-600" />
            <span>Print Invoice</span>
          </button>

          <a
            href={constructWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-full flex items-center gap-2 shadow-lg"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Send to WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Printable Luxury Invoice Document */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          id="printable-invoice"
          className="glass-panel p-6 sm:p-12 rounded-3xl border-2 border-amber-500/40 bg-white shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Watermark Branding */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03] select-none text-[120px] font-cinzel font-bold text-amber-900">
            JOJO'S
          </div>

          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 border-b-2 border-amber-500/30 gap-6">
            <div className="flex items-center gap-4">
              <img
                src="/assets/logo.jpg"
                alt="JoJo's Logo"
                className="w-16 h-16 rounded-full border-2 border-amber-500/50 object-cover shadow-md shrink-0"
              />
              <div>
                <span className="font-cinzel text-2xl sm:text-3xl font-extrabold gold-gradient-text block leading-none">
                  JOJO'S
                </span>
                <span className="text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-slate-500 font-bold block mt-1">
                  Makeover Studio & Salon
                </span>
                <span className="text-xs text-slate-600 font-medium block">
                  H & M Tower (4th Floor), SK Mujib Road, Agrabad, Chattogram
                </span>
              </div>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-950 font-bold text-xs uppercase tracking-wider border border-amber-300 mb-2">
                <Sparkles className="w-3.5 h-3.5 fill-amber-600 text-amber-600" />
                <span>VIP Reservation Voucher</span>
              </div>
              <h2 className="font-mono text-base font-bold text-slate-900 block">
                {bookingData.invoiceNo}
              </h2>
              <span className="text-xs text-slate-500 font-medium block">
                Issue Date: {bookingData.createdAt}
              </span>
            </div>
          </div>

          {/* Status Alert Banner */}
          <div className="my-6 p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-amber-100/60 to-amber-50 border border-amber-400/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300">
                <CheckCircle2 className="w-6 h-6 text-emerald-700" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-slate-900">
                  Reservation Created & Pending Advance Deposit
                </h4>
                <p className="text-slate-600 text-xs font-normal">
                  Your VIP slot request is recorded. Send this invoice to WhatsApp to complete 40% date hold.
                </p>
              </div>
            </div>

            <span className="px-3 py-1 bg-amber-600 text-white font-bold text-[10px] uppercase tracking-wider rounded-full shrink-0 shadow-sm">
              Status: Slot Pending
            </span>
          </div>

          {/* Client & Booking Metadata Grid */}
          <div className="grid sm:grid-cols-2 gap-6 my-8 p-6 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block mb-2">
                Client Information
              </span>
              <div className="space-y-1.5 text-xs text-slate-800 font-semibold">
                <p className="flex items-center gap-2 text-sm text-slate-900 font-bold">
                  <User className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{bookingData.name}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{bookingData.phone}</span>
                </p>
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block mb-2">
                Appointment Schedule
              </span>
              <div className="space-y-1.5 text-xs text-slate-800 font-semibold">
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{bookingData.date}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{bookingData.time} (VIP Private Suite)</span>
                </p>
              </div>
            </div>
          </div>

          {/* Itemized Charges Table */}
          <div className="my-8 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300 text-slate-500 uppercase tracking-wider font-bold text-[10px]">
                  <th className="py-3 px-2">Item Description</th>
                  <th className="py-3 px-2">Category</th>
                  <th className="py-3 px-2 text-center">Suite Access</th>
                  <th className="py-3 px-2 text-right">Amount (BDT)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="text-slate-900 font-semibold">
                  <td className="py-4 px-2">
                    <span className="font-serif font-bold text-sm block">{bookingData.serviceTitle}</span>
                    <span className="text-[11px] text-slate-500 font-normal">Includes HD Airbrush Base, Lash Application, Hair Styling & Saree Draping</span>
                  </td>
                  <td className="py-4 px-2 text-slate-600 font-medium">Beauty Package</td>
                  <td className="py-4 px-2 text-center">
                    <span className="bg-amber-100 text-amber-950 px-2.5 py-0.5 rounded-full text-[10px] font-bold border border-amber-300">
                      Private AC Suite
                    </span>
                  </td>
                  <td className="py-4 px-2 text-right font-serif font-bold text-amber-950 text-base">
                    {bookingData.price}
                  </td>
                </tr>
                <tr className="text-slate-700">
                  <td className="py-3 px-2">Sanitized Clinical Makeup Tool Kit</td>
                  <td className="py-3 px-2 text-slate-500">Hygiene Standard</td>
                  <td className="py-3 px-2 text-center text-emerald-700 font-bold">INCLUDED</td>
                  <td className="py-3 px-2 text-right text-slate-500">BDT 0</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pricing Totals & Deposit Rules */}
          <div className="grid sm:grid-cols-12 gap-6 pt-6 border-t-2 border-slate-200">
            <div className="sm:col-span-7 space-y-3">
              <h4 className="font-serif text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                <span>Advance Deposit & Payment Instructions</span>
              </h4>
              <p className="text-slate-600 text-xs font-normal leading-relaxed">
                A 40% advance deposit is required to lock your appointment date in our master schedule.
              </p>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 space-y-1">
                <p><strong>bKash / Nagad Personal:</strong> 01645-331535</p>
                <p><strong>Studio Contact:</strong> +880 1645-331535 (JoJo's Agrabad)</p>
              </div>
            </div>

            <div className="sm:col-span-5 flex flex-col justify-end space-y-2 text-right">
              <div className="flex justify-between text-xs text-slate-600 font-medium">
                <span>Total Package Price:</span>
                <span>{bookingData.price}</span>
              </div>
              <div className="flex justify-between text-xs text-amber-900 font-bold">
                <span>Required 40% Deposit:</span>
                <span>BDT {(parseInt(bookingData.price.replace(/[^0-9]/g, '')) * 0.4 || 6000).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-base font-serif font-bold text-slate-900 pt-2 border-t border-slate-200">
                <span>Grand Total:</span>
                <span className="gold-gradient-text text-xl">{bookingData.price}</span>
              </div>
            </div>
          </div>

          {/* Authorized Seal Footer */}
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
              <span>H & M Tower (4th Floor), SK Mujib Road, Agrabad, Chattogram</span>
            </div>

            <div className="text-center sm:text-right">
              <div className="w-32 h-10 border-b border-amber-600/50 mx-auto sm:ml-auto mb-1 flex items-center justify-center font-serif italic text-amber-900 text-sm">
                JoJo's Studio
              </div>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">
                Authorized Studio Seal
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom CTA Bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-center no-print space-y-4">
        <a
          href={constructWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-full inline-flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-all w-full sm:w-auto"
        >
          <MessageCircle className="w-5 h-5 fill-white" />
          <span>Confirm Booking on WhatsApp Now</span>
        </a>

        <div>
          <Link to="/" className="text-xs text-amber-900 font-bold hover:underline">
            Return to Homepage
          </Link>
        </div>
      </div>

    </div>
  );
}
