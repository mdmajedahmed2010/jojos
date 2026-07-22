import React from 'react';
import { motion } from 'framer-motion';
import { SALON_INFO } from '../data/salonData';
import { MapPin, Phone, MessageCircle, Clock, Navigation, ExternalLink } from 'lucide-react';
import { FadeIn, TiltCard, MagneticButton } from './motion/MotionWrapper';

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export default function ContactMapSection({ lang, openBooking }) {
  return (
    <section id="contact" className="py-20 sm:py-28 relative z-10 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              <span>{lang === 'en' ? 'Visit Our Luxury Studio' : 'আমাদের স্টুডিও লোকেশন'}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
              {lang === 'en' ? (
                <>Find Us in <span className="gold-gradient-text italic">Agrabad, Chattogram</span></>
              ) : (
                <>এইচ অ্যান্ড এম টাওয়ার, <span className="gold-gradient-text italic font-normal">আগ্রাবাদ, চট্টগ্রাম</span></>
              )}
            </h2>

            <p className="text-slate-700 text-xs sm:text-sm font-normal">
              {lang === 'en'
                ? 'Conveniently located at H & M Tower (4th Floor), SK Mujib Road. Visit us or connect directly on WhatsApp.'
                : 'আগ্রাবাদ এসকে মুজিব রোডের এইচ অ্যান্ড এম টাওয়ারের ৪র্থ তলায় অবস্থিত। সরাসরি চলে আসুন অথবা হোয়াটসঅ্যাপে যোগাযোগ করুন।'}
            </p>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Contact Cards & Operating Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Address Card */}
            <FadeIn direction="right">
              <TiltCard maxTilt={5} className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/30 bg-white shadow-md">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 sm:p-3.5 rounded-2xl bg-amber-500/10 text-amber-800 border border-amber-500/30 shrink-0">
                    <MapPin className="w-5 sm:w-6 h-5 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 mb-1">
                      {lang === 'en' ? 'Studio Address' : 'স্টুডিওর ঠিকানা'}
                    </h3>
                    <p className="text-slate-700 text-xs sm:text-sm font-normal leading-relaxed">
                      {SALON_INFO.address}
                    </p>
                  </div>
                </div>

                <MagneticButton strength={0.2} className="w-full">
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-2 bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md block text-center"
                  >
                    <Navigation className="w-4 h-4 text-amber-400 shrink-0 inline" />
                    <span>{lang === 'en' ? 'Get Directions on Google Maps' : 'গুগল ম্যাপে ডিরেকশন পান'}</span>
                  </a>
                </MagneticButton>
              </TiltCard>
            </FadeIn>

            {/* Direct Connect Buttons */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <FadeIn direction="up" delay={0.1}>
                <TiltCard maxTilt={6} className="glass-panel p-4 sm:p-5 rounded-2xl border border-amber-500/30 text-center bg-white shadow-sm">
                  <a href={`tel:${SALON_INFO.phone}`} className="block">
                    <div className="w-9 sm:w-10 h-9 sm:h-10 mx-auto rounded-full bg-amber-500/10 text-amber-800 flex items-center justify-center mb-2">
                      <Phone className="w-4 sm:w-5 h-4 sm:h-5" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] uppercase text-slate-500 block font-bold">Call Us</span>
                    <span className="text-[11px] sm:text-xs font-bold text-amber-950 block">{SALON_INFO.displayPhone}</span>
                  </a>
                </TiltCard>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <TiltCard maxTilt={6} className="glass-panel p-4 sm:p-5 rounded-2xl border border-emerald-500/30 text-center bg-emerald-50 shadow-sm">
                  <a
                    href={`https://wa.me/${SALON_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="w-9 sm:w-10 h-9 sm:h-10 mx-auto rounded-full bg-emerald-500/10 text-emerald-700 flex items-center justify-center mb-2">
                      <MessageCircle className="w-4 sm:w-5 h-4 sm:h-5" />
                    </div>
                    <span className="text-[9px] sm:text-[10px] uppercase text-emerald-800 block font-bold">WhatsApp</span>
                    <span className="text-[11px] sm:text-xs font-bold text-emerald-950 block">Instant Chat</span>
                  </a>
                </TiltCard>
              </FadeIn>
            </div>

            {/* Operating Hours & Social */}
            <FadeIn direction="up" delay={0.3}>
              <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-amber-500/30 bg-white shadow-sm">
                <div className="flex items-center gap-2.5 text-amber-950 font-serif font-bold text-base mb-2">
                  <Clock className="w-4 sm:w-5 h-4 sm:h-5 text-amber-700" />
                  <span>{lang === 'en' ? 'Operating Hours' : 'স্টুডিও খোলার সময়সূচী'}</span>
                </div>
                <p className="text-slate-700 text-xs font-normal mb-4">
                  Monday – Sunday: 10:30 AM – 8:30 PM (7 Days Open)
                </p>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Official Social Media:</span>
                  <a
                    href={SALON_INFO.facebookPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-amber-950 font-bold hover:underline"
                  >
                    <FacebookIcon className="w-4 h-4 text-amber-700" />
                    <span>JoJosmakeovers</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </FadeIn>

          </div>

          {/* Right Column: Google Maps Live Embed */}
          <FadeIn direction="left" delay={0.2} className="lg:col-span-7 rounded-3xl overflow-hidden glass-panel border border-amber-500/30 shadow-2xl min-h-[320px] sm:min-h-[420px] relative bg-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.046830588636!2d91.81004841500366!3d22.326786185309355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30acd94fe1dabfcd%3A0x7ae10c575ee94dae!2sJojo%E2%80%99s%20Makeover%20Studio%20%26%20Salon!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="JoJo's Makeover Studio Location Map"
              className="w-full h-full"
            ></iframe>
          </FadeIn>

        </div>

      </div>
    </section>
  );
}
