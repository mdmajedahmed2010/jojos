import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { SERVICES, SALON_INFO } from '../data/salonData';
import { Sparkles, Clock, CheckCircle2, ArrowLeft, MessageCircle, ShieldCheck, MapPin } from 'lucide-react';

export default function ServiceDetailPage({ lang }) {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const service = SERVICES.find(s => s.id === serviceId) || SERVICES[0];

  return (
    <div className="py-6 sm:py-10 pb-20">
      
      {/* Top Navigation Back Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs text-amber-900 hover:text-amber-700 uppercase tracking-wider font-bold bg-white px-4 py-2 rounded-full border border-amber-500/30 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>
      </div>

      {/* Main Service Specs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Visual & Package Features */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-amber-500/30 bg-white shadow-xl">
              
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-widest mb-3">
                <Sparkles className="w-4 h-4 fill-amber-600 text-amber-600" />
                <span>{service.category} Package</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                {service.title[lang]}
              </h1>

              <div className="flex items-center gap-6 pb-6 border-b border-slate-100 text-xs text-slate-700 font-medium">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Estimated Price</span>
                  <span className="font-serif font-bold text-amber-900 text-lg">{service.price}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Duration</span>
                  <span className="font-semibold text-slate-900 text-sm">{service.duration}</span>
                </div>
              </div>

              <div className="py-6">
                <h3 className="font-serif text-lg font-bold text-slate-900 mb-3">
                  Service Description
                </h3>
                <p className="text-slate-700 text-sm leading-relaxed font-normal mb-6">
                  {service.description[lang]}
                </p>

                <h3 className="font-serif text-lg font-bold text-slate-900 mb-3">
                  What's Included in this Package:
                </h3>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-800 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* Right Column: Instant Booking Card */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="glass-panel p-8 rounded-3xl border border-amber-500/40 bg-white shadow-xl space-y-6">
              
              <div className="text-center pb-4 border-b border-slate-100">
                <span className="text-xs uppercase tracking-widest text-slate-500 font-bold block mb-1">Book This Treatment</span>
                <h3 className="font-cinzel text-2xl font-bold gold-gradient-text">
                  {service.price}
                </h3>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => navigate('/booking', { state: { selectedService: service } })}
                  className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-all"
                >
                  <Sparkles className="w-4 h-4 fill-white" />
                  <span>Reserve Date & Time</span>
                </button>

                <a
                  href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hello%20JoJo's%20Makeover%20Studio!%20I%20want%20to%20inquire%20about%20the%20${encodeURIComponent(service.title.en)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2 text-[11px] text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  <span>100% Authentic Imported Cosmetics</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  <span>H & M Tower 4th Floor, SK Mujib Rd, Agrabad</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
