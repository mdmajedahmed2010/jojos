import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SERVICES, SALON_INFO } from '../data/salonData';
import { Sparkles, Calendar, Clock, User, Phone, FileText, CheckCircle2, MessageCircle, ShieldCheck, MapPin, Award, ArrowRight, ArrowLeft, Check } from 'lucide-react';

export default function BookingPage({ lang }) {
  const location = useLocation();
  const navigate = useNavigate();
  const preSelectedService = location.state?.selectedService;

  const [step, setStep] = useState(1);
  const [selectedServiceObj, setSelectedServiceObj] = useState(SERVICES[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00 AM');
  const [notes, setNotes] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (preSelectedService) {
      setSelectedServiceObj(preSelectedService);
    }
  }, [preSelectedService]);

  const handleServiceChange = (titleEn) => {
    const found = SERVICES.find(s => s.title.en === titleEn) || SERVICES[0];
    setSelectedServiceObj(found);
  };

  const handleFinalSubmit = (e) => {
    if (e) e.preventDefault();
    if (!agreeTerms) {
      alert("Please agree to the terms and conditions to proceed.");
      return;
    }

    // Direct WhatsApp message formatting
    const text = `👑 *JOJO'S MAKEOVER STUDIO & SALON*\n` +
      `📅 *APPOINTMENT RESERVATION REQUEST*\n` +
      `--------------------------------------\n` +
      `👤 *Name*: ${name}\n` +
      `📞 *Phone*: ${phone}\n` +
      `📧 *Email*: ${email || 'Not provided'}\n\n` +
      `💅 *Service*: ${selectedServiceObj.title.en} (${selectedServiceObj.price})\n` +
      `📅 *Date*: ${date}\n` +
      `⏰ *Time Slot*: ${time}\n` +
      `📍 *Outlet*: H & M Tower (4th Floor), SK Mujib Road, Agrabad, Chattogram\n` +
      `💬 *Message*: ${notes || 'None'}\n` +
      `--------------------------------------\n` +
      `Please confirm slot availability for me!`;

    const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    
    // Set success state & open WhatsApp directly
    setIsSuccess(true);
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="py-6 sm:py-10 pb-24 bg-[#FAF9F6]">
      
      {/* Header Banner */}
      <div className="relative py-12 sm:py-16 bg-gradient-to-b from-[#FFFBF0] via-[#FAF9F6] to-[#FAF9F6] border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
            <Sparkles className="w-3.5 h-3.5 fill-amber-600 text-amber-600" />
            <span>{lang === 'en' ? 'VIP Appointment Request' : 'ভিআইপি মেকওভার বুকিং'}</span>
          </div>

          <h1 className="font-cinzel text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            {lang === 'en' ? (
              <>Reserve Your <span className="gold-gradient-text italic font-serif font-normal">Special Date</span></>
            ) : (
              <>আপনার কাঙ্ক্ষিত <span className="gold-gradient-text italic font-serif font-normal">তারিখ ও সময় বুক করুন</span></>
            )}
          </h1>

          <p className="text-slate-700 text-xs sm:text-base font-normal max-w-xl mx-auto">
            Select Service → Choose Schedule → Review & Confirm Details.
          </p>
        </div>
      </div>

      {/* Stepper Progress Indicator */}
      {!isSuccess && (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
          <div className="flex items-center justify-between relative">
            
            {/* Connector Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0"></div>
            <div
              className="absolute top-1/2 left-0 h-1 bg-amber-500 -translate-y-1/2 z-0 transition-all duration-500"
              style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
            ></div>

            {/* Step 1 Pill */}
            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                step >= 1 ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' : 'bg-slate-200 text-slate-500'
              }`}>
                {step > 1 ? '✓' : '1'}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 mt-2">
                1. Details
              </span>
            </div>

            {/* Step 2 Pill */}
            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                step >= 2 ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' : 'bg-slate-200 text-slate-500'
              }`}>
                {step > 2 ? '✓' : '2'}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 mt-2">
                2. Schedule
              </span>
            </div>

            {/* Step 3 Pill */}
            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                step === 3 ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' : 'bg-slate-200 text-slate-500'
              }`}>
                3
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 mt-2">
                3. Review
              </span>
            </div>

          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        
        {/* SUCCESS CONFIRMATION STATE */}
        {isSuccess ? (
          <div className="max-w-2xl mx-auto glass-panel p-8 sm:p-12 rounded-3xl border border-amber-500/40 bg-white shadow-2xl text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner border border-emerald-300">
              <CheckCircle2 className="w-12 h-12 text-emerald-600" />
            </div>

            <h2 className="font-serif text-3xl font-bold text-slate-900">
              Appointment Details Submitted!
            </h2>

            <p className="text-slate-600 text-sm max-w-md mx-auto">
              Thank you <strong>{name}</strong>! Your appointment request for <strong>{selectedServiceObj.title.en}</strong> on <strong>{date} ({time})</strong> has been received.
            </p>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300/80 text-left text-xs text-slate-800 space-y-1">
              <p><strong>Outlet:</strong> H & M Tower (4th Floor), SK Mujib Road, Agrabad</p>
              <p><strong>Contact Phone:</strong> {phone}</p>
              <p><strong>Status:</strong> Slot Confirmation Pending on WhatsApp</p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setStep(1);
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-100 text-slate-700 font-bold text-xs uppercase"
              >
                New Booking
              </button>

              <button
                onClick={handleFinalSubmit}
                className="w-full sm:w-auto gold-gradient-btn text-white font-bold text-xs uppercase px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Re-open WhatsApp Chat</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: 3-Step Wizard Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-amber-500/35 bg-white shadow-xl">
                
                {/* STEP 1: Details & Service */}
                {step === 1 && (
                  <div className="space-y-6 animate-fade-in">
                    <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center justify-between">
                      <span>Personal Details & Service</span>
                      <span className="text-xs text-amber-950 font-bold bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                        Step 1 of 3
                      </span>
                    </h2>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-amber-950 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Majed Ahmed"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500 font-semibold shadow-sm"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-amber-950 mb-2">
                          Contact Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="01754795556"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-amber-500 font-semibold shadow-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-amber-950 mb-2">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="name@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-amber-500 font-semibold shadow-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-amber-950 mb-2">
                        Select Service Package *
                      </label>
                      <select
                        value={selectedServiceObj.title.en}
                        onChange={(e) => handleServiceChange(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500 font-semibold shadow-sm"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title.en}>
                            {s.title[lang]} ({s.price})
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!name || !phone) {
                          alert("Please enter your name and contact phone number.");
                          return;
                        }
                        setStep(2);
                      }}
                      className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-all mt-4"
                    >
                      <span>Proceed to Schedule Date & Time</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* STEP 2: Date & Time */}
                {step === 2 && (
                  <div className="space-y-6 animate-fade-in">
                    <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center justify-between">
                      <span>Appointment Schedule & Room</span>
                      <span className="text-xs text-amber-950 font-bold bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                        Step 2 of 3
                      </span>
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-amber-950 mb-2 flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-amber-700" />
                          <span>Preferred Date *</span>
                        </label>
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-amber-500 font-semibold shadow-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-amber-950 mb-2 flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-amber-700" />
                          <span>Preferred Time Slot *</span>
                        </label>
                        <select
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-amber-500 font-semibold shadow-sm"
                        >
                          <option value="10:30 AM">10:30 AM (Morning Slot)</option>
                          <option value="01:00 PM">01:00 PM (Afternoon Slot)</option>
                          <option value="04:00 PM">04:00 PM (Evening Slot)</option>
                          <option value="06:30 PM">06:30 PM (Night Slot)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-amber-950 mb-2 flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-amber-700" />
                        <span>Additional Message / Special Notes</span>
                      </label>
                      <textarea
                        rows="3"
                        placeholder="e.g. Outfit color shade, allergic skin type, private room requirement..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-amber-500 font-semibold shadow-sm"
                      ></textarea>
                    </div>

                    <div className="flex items-center gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="w-1/3 bg-slate-100 text-slate-700 font-bold text-xs uppercase py-3.5 rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-1"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (!date) {
                            alert("Please select an appointment date.");
                            return;
                          }
                          setStep(3);
                        }}
                        className="w-2/3 gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-all"
                      >
                        <span>Review Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: REVIEW DETAILS (Persona Reference Card) */}
                {step === 3 && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                      <h2 className="font-serif text-2xl font-bold text-slate-900">Review details</h2>
                      <button
                        onClick={() => setStep(1)}
                        className="text-xs font-bold text-amber-900 hover:underline flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Edit Info</span>
                      </button>
                    </div>

                    {/* Summary Review Details Box matching Persona screenshot */}
                    <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-300/80 space-y-6">
                      
                      {/* Personal Details */}
                      <div>
                        <h3 className="font-serif text-base font-bold text-slate-900 mb-2 border-b border-amber-200/80 pb-1">
                          Personal Details
                        </h3>
                        <div className="space-y-1 text-xs sm:text-sm text-slate-800">
                          <p><strong>Name :</strong> {name}</p>
                          <p><strong>Contact :</strong> {phone}</p>
                          <p><strong>Email :</strong> {email || "Not provided"}</p>
                        </div>
                      </div>

                      {/* Appointment Details */}
                      <div>
                        <h3 className="font-serif text-base font-bold text-slate-900 mb-2 border-b border-amber-200/80 pb-1">
                          Appointment Details
                        </h3>
                        <div className="space-y-1 text-xs sm:text-sm text-slate-800">
                          <p><strong>Outlets :</strong> JoJo's Studio - H & M Tower (4th Floor), SK Mujib Rd, Agrabad</p>
                          <p><strong>Service :</strong> {selectedServiceObj.title.en} ({selectedServiceObj.price})</p>
                          <p><strong>Appointment Date :</strong> {date}</p>
                          <p><strong>Appointment Time :</strong> {time}</p>
                          <p><strong>Additional Message :</strong> {notes || "None"}</p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 font-medium italic pt-2 border-t border-amber-200/80">
                        We will contact you about the time slot on a particular day as per your availability.
                      </p>

                    </div>

                    {/* Terms Checkbox */}
                    <div className="flex items-center gap-3 pt-2">
                      <input
                        type="checkbox"
                        id="terms-check"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                        className="w-4 h-4 accent-amber-600 rounded cursor-pointer"
                      />
                      <label htmlFor="terms-check" className="text-xs sm:text-sm text-slate-800 font-semibold cursor-pointer">
                        I agree to the terms and conditions.
                      </label>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-1/3 bg-slate-100 text-slate-700 font-bold text-xs uppercase py-3.5 rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-1"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleFinalSubmit}
                        className="w-2/3 gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-all"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>Confirm Appointment</span>
                      </button>
                    </div>

                  </div>
                )}

              </div>
            </div>

            {/* Right Column: Live Summary Preview */}
            <div className="lg:col-span-5 sticky top-28">
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/40 bg-white shadow-xl space-y-6">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-600" />
                    <span>Reservation Summary</span>
                  </h3>
                  <span className="text-xs font-bold text-amber-950 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                    Step {step} of 3
                  </span>
                </div>

                {/* Treatment Thumbnail */}
                <div className="relative h-44 rounded-2xl overflow-hidden border border-amber-500/30 shadow-md">
                  <img
                    src={selectedServiceObj.image || "/assets/work.jpg"}
                    alt={selectedServiceObj.title.en}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                  <span className="absolute bottom-3 left-3 text-white font-serif font-bold text-base">
                    {selectedServiceObj.title[lang]}
                  </span>
                </div>

                <div className="space-y-3 text-xs text-slate-700">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Treatment Category:</span>
                    <span className="font-bold text-amber-950">{selectedServiceObj.category}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Duration:</span>
                    <span className="font-bold text-slate-900">{selectedServiceObj.duration}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">VIP Room Access:</span>
                    <span className="font-bold text-emerald-700">Included (Private AC Room)</span>
                  </div>
                </div>

                {/* Price Calculation */}
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <div className="flex justify-between text-xs text-slate-500 font-medium">
                    <span>Base Package Fee:</span>
                    <span>{selectedServiceObj.price}</span>
                  </div>
                  <div className="flex justify-between text-base font-serif font-bold text-slate-900 pt-2 border-t border-slate-100">
                    <span>Estimated Total:</span>
                    <span className="gold-gradient-text text-xl">{selectedServiceObj.price}</span>
                  </div>
                </div>

                {/* Studio Guarantees */}
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300/80 text-[11px] text-amber-950 space-y-1 font-medium">
                  <p className="flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>100% Authentic Products Guarantee</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>H & M Tower (4th Floor), SK Mujib Rd, Agrabad</span>
                  </p>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
