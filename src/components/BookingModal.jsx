import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SERVICES, SALON_INFO } from '../data/salonData';
import { X, Sparkles, Calendar, Clock, User, Phone, FileText, CheckCircle2, MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useToast } from './motion/ToastManager';
import { MagneticButton } from './motion/MotionWrapper';

export default function BookingModal({ isOpen, onClose, selectedService, lang }) {
  const [step, setStep] = useState(1);
  const [serviceObj, setServiceObj] = useState(SERVICES[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00 AM');
  const [notes, setNotes] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    if (selectedService) {
      setServiceObj(selectedService);
    }
  }, [selectedService]);

  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#d97706', '#b45309', '#f59e0b', '#fbbf24']
      });
    } catch (e) {
      console.log('Confetti burst');
    }
  };

  const handleFinalSubmit = (e) => {
    if (e) e.preventDefault();
    if (!agreeTerms) {
      showToast('Please agree to terms & conditions to proceed.', 'error');
      return;
    }

    fireConfetti();
    showToast('VIP Appointment request initiated! Opening WhatsApp Concierge...', 'success');

    onClose();

    // Direct WhatsApp message formatting
    const text = `👑 *JOJO'S MAKEOVER STUDIO & SALON*\n` +
      `📅 *APPOINTMENT RESERVATION REQUEST*\n` +
      `--------------------------------------\n` +
      `👤 *Name*: ${name}\n` +
      `📞 *Phone*: ${phone}\n` +
      `📧 *Email*: ${email || 'Not provided'}\n\n` +
      `💅 *Service*: ${serviceObj.title.en} (${serviceObj.price})\n` +
      `📅 *Date*: ${date}\n` +
      `⏰ *Time Slot*: ${time}\n` +
      `📍 *Outlet*: H & M Tower (4th Floor), SK Mujib Road, Agrabad, Chattogram\n` +
      `💬 *Message*: ${notes || 'None'}\n` +
      `--------------------------------------\n` +
      `Please confirm slot availability for me!`;

    const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Blur Fade */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xl"
          />

          {/* Modal Container with Spring Scale */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="relative z-10 max-w-xl w-full bg-white rounded-3xl overflow-hidden border border-amber-500/40 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-700 hover:text-amber-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Stepper Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-amber-950 text-xs font-bold uppercase tracking-widest mb-1">
                <Sparkles className="w-4 h-4 fill-amber-600 text-amber-600" />
                <span>VIP Appointment Concierge • Step {step} of 3</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-slate-900">
                {step === 1 ? 'Personal Details' : step === 2 ? 'Schedule & Date' : 'Review Details'}
              </h3>

              {/* Progress Bar Fill */}
              <div className="w-full h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-600"
                  animate={{ width: `${(step / 3) * 100}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Step Wizard Container */}
            <AnimatePresence mode="wait">
              {/* STEP 1: Personal Details */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Majed Ahmed"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Contact Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="01754795556"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email (Optional)</label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Select Service Package *</label>
                    <select
                      value={serviceObj.title.en}
                      onChange={(e) => {
                        const found = SERVICES.find(s => s.title.en === e.target.value) || SERVICES[0];
                        setServiceObj(found);
                      }}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold transition-all"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title.en}>
                          {s.title[lang]} ({s.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  <MagneticButton strength={0.2} className="w-full">
                    <button
                      type="button"
                      onClick={() => {
                        if (!name || !phone) {
                          showToast("Please enter your name and phone number.", "error");
                          return;
                        }
                        setStep(2);
                      }}
                      className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl block"
                    >
                      <span>Next: Schedule & Date</span>
                      <ArrowRight className="w-4 h-4 shrink-0 inline" />
                    </button>
                  </MagneticButton>
                </motion.div>
              )}

              {/* STEP 2: Date & Time */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-amber-600" />
                        <span>Date *</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>Time Slot *</span>
                      </label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold transition-all"
                      >
                        <option value="10:30 AM">10:30 AM (Morning Slot)</option>
                        <option value="01:00 PM">01:00 PM (Afternoon Slot)</option>
                        <option value="04:00 PM">04:00 PM (Evening Slot)</option>
                        <option value="06:30 PM">06:30 PM (Night Slot)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-amber-600" />
                      <span>Special Requirements / Notes</span>
                    </label>
                    <textarea
                      rows="2"
                      placeholder="e.g. Outfit color shade, VIP Room requirement..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold transition-all"
                    ></textarea>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 bg-slate-100 text-slate-700 font-bold text-xs uppercase py-3.5 rounded-xl hover:bg-slate-200 transition-colors"
                    >
                      Back
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (!date) {
                          showToast("Please select an appointment date.", "error");
                          return;
                        }
                        setStep(3);
                      }}
                      className="w-2/3 gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-1.5 shadow-xl"
                    >
                      <span>Review Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Review Details */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300/80 space-y-4">
                    <div>
                      <h4 className="font-serif text-sm font-bold text-slate-900 border-b border-amber-200/80 pb-1 mb-1.5">
                        Personal Details
                      </h4>
                      <div className="space-y-0.5 text-xs text-slate-800">
                        <p><strong>Name :</strong> {name}</p>
                        <p><strong>Contact :</strong> {phone}</p>
                        <p><strong>Email :</strong> {email || "Not provided"}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-serif text-sm font-bold text-slate-900 border-b border-amber-200/80 pb-1 mb-1.5">
                        Appointment Details
                      </h4>
                      <div className="space-y-0.5 text-xs text-slate-800">
                        <p><strong>Outlets :</strong> H & M Tower Agrabad Parlor</p>
                        <p><strong>Service :</strong> {serviceObj.title.en} ({serviceObj.price})</p>
                        <p><strong>Appointment Date :</strong> {date}</p>
                        <p><strong>Appointment Time :</strong> {time}</p>
                        <p><strong>Additional Message :</strong> {notes || "None"}</p>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-600 font-medium italic pt-1 border-t border-amber-200/80">
                      We will contact you about the time slot on a particular day as per your availability.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="modal-terms-check"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="w-4 h-4 accent-amber-600 rounded cursor-pointer"
                    />
                    <label htmlFor="modal-terms-check" className="text-xs text-slate-800 font-semibold cursor-pointer">
                      I agree to the terms and conditions.
                    </label>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-1/3 bg-slate-100 text-slate-700 font-bold text-xs uppercase py-3.5 rounded-xl hover:bg-slate-200 transition-colors"
                    >
                      Edit
                    </button>

                    <MagneticButton strength={0.3} onClick={handleFinalSubmit} className="w-2/3">
                      <button
                        type="button"
                        className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl block"
                      >
                        <MessageCircle className="w-4 h-4 fill-white shrink-0 inline" />
                        <span>Confirm Appointment</span>
                      </button>
                    </MagneticButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
