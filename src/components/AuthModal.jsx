import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Sparkles, User, Phone, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from './motion/ToastManager';
import { MagneticButton } from './motion/MotionWrapper';

export default function AuthModal({ isOpen, onClose, onLoginSuccess, lang }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    const mockUser = {
      name: name || (isSignUp ? 'Valued VIP Client' : 'Majed Ahmed'),
      phone: phone || '01754795556',
      email: 'majed@example.com',
      membership: 'VIP Gold Member',
      points: 450,
      joinedDate: 'July 2026'
    };

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#d97706', '#b45309', '#f59e0b']
      });
    } catch (err) {}

    showToast(`Welcome back, ${mockUser.name}! VIP Portal unlocked.`, 'success');

    localStorage.setItem('jojo_user', JSON.stringify(mockUser));
    onLoginSuccess(mockUser);
    onClose();
    navigate('/account');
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

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="relative z-10 max-w-md w-full bg-white rounded-3xl overflow-hidden border border-amber-500/40 shadow-2xl p-6 sm:p-8"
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

            {/* Branding Header */}
            <div className="text-center mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-white flex items-center justify-center mx-auto mb-3 shadow-md"
              >
                <Sparkles className="w-6 h-6 fill-white" />
              </motion.div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                {isSignUp ? 'Create VIP Account' : 'Welcome Back'}
              </h3>

              <p className="text-slate-600 text-xs font-normal mt-1">
                {isSignUp
                  ? 'Join JoJo\'s VIP Club to track appointments & earn rewards.'
                  : 'Sign in to access your appointments & saved history.'}
              </p>
            </div>

            {/* Tab Toggle with layoutId Morphing */}
            <div className="flex rounded-full bg-slate-100 p-1 mb-6 border border-slate-200 relative">
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className="relative w-1/2 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors z-10"
              >
                {!isSignUp && (
                  <motion.div
                    layoutId="authTabBg"
                    className="absolute inset-0 bg-white rounded-full shadow-md"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <span className={`relative z-10 ${!isSignUp ? 'text-slate-900 font-extrabold' : 'text-slate-500'}`}>
                  Sign In
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className="relative w-1/2 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors z-10"
              >
                {isSignUp && (
                  <motion.div
                    layoutId="authTabBg"
                    className="absolute inset-0 bg-white rounded-full shadow-md"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <span className={`relative z-10 ${isSignUp ? 'text-slate-900 font-extrabold' : 'text-slate-500'}`}>
                  Create Account
                </span>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="popLayout">
                {isSignUp && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-amber-600" />
                      <span>Full Name</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Majed Ahmed"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-amber-600" />
                  <span>Mobile Phone Number</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="017XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-amber-600" />
                  <span>Password</span>
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold"
                />
              </div>

              <MagneticButton strength={0.25} className="w-full">
                <button
                  type="submit"
                  className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl block mt-2"
                >
                  <span>{isSignUp ? 'Create VIP Profile' : 'Sign In to Portal'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 inline" />
                </button>
              </MagneticButton>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-100 text-center">
              <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Secure 256-bit encrypted VIP client portal</span>
              </p>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
