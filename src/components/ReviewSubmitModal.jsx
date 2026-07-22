import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Star, Sparkles, CheckCircle } from 'lucide-react';
import { useToast } from './motion/ToastManager';
import { MagneticButton } from './motion/MotionWrapper';

export default function ReviewSubmitModal({ isOpen, onClose, lang, onAddReview }) {
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [role, setRole] = useState('Bridal Client');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddReview({
      id: Date.now(),
      name: name || 'Valued Client',
      role: role,
      rating: rating,
      date: 'Just now',
      comment: comment || 'Wonderful experience at JoJo\'s Makeover Studio!'
    });
    
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#d97706', '#b45309', '#f59e0b']
      });
    } catch (err) {}

    showToast('Review submitted successfully! Thank you for your feedback.', 'success');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-2xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="relative z-10 max-w-lg w-full bg-white rounded-3xl border border-amber-500/40 shadow-2xl p-6 sm:p-8"
          >
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-700 hover:text-amber-800"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {!submitted ? (
              <div>
                <div className="flex items-center gap-2 text-amber-900 text-xs font-bold uppercase tracking-widest mb-2">
                  <Sparkles className="w-4 h-4 fill-amber-600 text-amber-600" />
                  <span>{lang === 'en' ? 'Share Your Experience' : 'আপনার মতামত দিন'}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6">
                  {lang === 'en' ? 'Review JoJo\'s Studio' : 'রিভিউ সাবমিট করুন'}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Rating Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Select Rating
                    </label>
                    <div className="flex items-center gap-2 text-amber-500">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <motion.div
                          key={star}
                          whileHover={{ scale: 1.25 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Star
                            onClick={() => setRating(star)}
                            className={`w-7 h-7 cursor-pointer transition-colors ${
                              star <= rating ? 'fill-amber-500 text-amber-500' : 'text-slate-300'
                            }`}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tanzina Nusrat"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Client Category</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-medium"
                    >
                      <option value="Bridal Client">Bridal Makeover Client</option>
                      <option value="Party Glam Client">Party Makeover Client</option>
                      <option value="Hair Care Client">Keratin / Hair Care Client</option>
                      <option value="Skin Spa Client">HydraFacial / Skin Care Client</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Feedback</label>
                    <textarea
                      rows="3"
                      required
                      placeholder="Share your experience about our studio ambiance, makeup quality, and staff..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-medium"
                    ></textarea>
                  </div>

                  <MagneticButton strength={0.25} className="w-full">
                    <button
                      type="submit"
                      className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-xl block"
                    >
                      Submit Review
                    </button>
                  </MagneticButton>

                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                </motion.div>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">Thank You!</h3>
                <p className="text-slate-600 text-xs font-normal mb-6">Your review has been added to our live testimonials list.</p>
                <MagneticButton strength={0.25} onClick={onClose}>
                  <button
                    className="gold-gradient-btn text-white font-bold text-xs uppercase px-6 py-2.5 rounded-xl shadow-md block"
                  >
                    Close Window
                  </button>
                </MagneticButton>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
