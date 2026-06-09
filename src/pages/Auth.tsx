/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import PageTransition from '../components/PageTransition';
import { Eye, EyeOff, ShieldCheck, Mail, Lock, User, Sparkles, KeyRound } from 'lucide-react';

export default function Auth() {
  const { login, registerUser, requestPasswordReset, showToast } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Default to 'login' mode, but can be 'register' or 'forgot_password'
  const targetMode = searchParams.get('mode') || 'login';
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>(
    targetMode === 'register' ? 'register' : 'login'
  );

  // Form Inputs State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Interactive Form submits
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (authMode === 'login') {
        const success = await login(email, password);
        if (success) {
          navigate('/dashboard');
        }
      } else if (authMode === 'register') {
        if (!name.trim()) {
          showToast('Please specify your registration name.', 'error');
          setLoading(false);
          return;
        }
        if (password.length < 6) {
          showToast('Security mandate: Passwords must contain at least 6 characters.', 'error');
          setLoading(false);
          return;
        }
        const success = await registerUser(name, email, password);
        if (success) {
          navigate('/dashboard');
        }
      } else if (authMode === 'forgot') {
        const success = await requestPasswordReset(email);
        if (success) {
          setAuthMode('login');
        }
      }
    } catch (err) {
      showToast('Form authentication runtime exception.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden flex items-center justify-center">
      {/* Background glowing gradients */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-950/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-950/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-md w-full px-4 relative z-10">
        
        {/* Core Auth Panel container */}
        <div className="glass-panel p-8 rounded-3xl border border-zinc-900 shadow-2xl relative overflow-hidden">
          {/* Accent dynamic loading progression line */}
          {loading && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse" />
          )}

          <div className="text-center space-y-3 mb-8">
            <span className="text-[10px] font-mono text-cyan-400 tracking-widest uppercase block flex items-center justify-center space-x-1">
              <Sparkles className="w-3 h-3 text-cyan-400 animate-spin" />
              <span>Member Login</span>
            </span>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-none">
              {authMode === 'login' && 'PRIMEPORT LOGIN'}
              {authMode === 'register' && 'JOIN PRIMEFIT CORP'}
              {authMode === 'forgot' && 'SECURITY TRACE RESET'}
            </h2>
            <p className="text-zinc-500 text-xs font-sans">
              {authMode === 'login' && 'Access physical profiles and calibration routines.'}
              {authMode === 'register' && 'Register initial biometrics and unlock standard floors.'}
              {authMode === 'forgot' && 'Provide account email address to transmit link.'}
            </p>
          </div>

          {/* Form wrapper */}
          <form onSubmit={handleSubmit} className="space-y-5 text-left font-sans">
            
            <AnimatePresence mode="popLayout">
              {/* Name (Only in Register mode) */}
              {authMode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-1.5"
                >
                  <label className="text-xxs font-mono text-zinc-400 uppercase">IDENTIFIER NAME</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 w-4.5 h-4.5 text-zinc-500" />
                    <input
                      id="auth-name-input"
                      type="text"
                      required
                      placeholder="Adrian Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-900 rounded-xl pl-10 pr-4 py-3 text-xs text-zinc-100 focus:border-cyan-500 focus:outline-none transition-all placeholder:text-zinc-700"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email (Always) */}
            <div className="space-y-1.5">
              <label className="text-xxs font-mono text-zinc-400 uppercase">ACCOUNT EMAIL ADDRESS</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4.5 h-4.5 text-zinc-500" />
                <input
                  id="auth-email-input"
                  type="email"
                  required
                  placeholder="adrian@primefit.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 rounded-xl pl-10 pr-4 py-3 text-xs text-zinc-100 focus:border-cyan-500 focus:outline-none transition-all placeholder:text-zinc-700"
                />
              </div>
            </div>

            {/* Password (Login and Register only) */}
            {authMode !== 'forgot' && (
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xxs font-mono text-zinc-400 uppercase">SECURITY PASS LOCK</label>
                  {authMode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setAuthMode('forgot')}
                      className="text-xxs font-mono text-purple-400 hover:text-white transition-colors cursor-pointer"
                    >
                      FORGOT LOCK?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 w-4.5 h-4.5 text-zinc-500" />
                  <input
                    id="auth-password-input"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-900 rounded-xl pl-10 pr-10 py-3 text-xs text-zinc-100 focus:border-cyan-500 focus:outline-none transition-all placeholder:text-zinc-700"
                  />
                  <button
                    id="auth-password-toggle"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-zinc-500 hover:text-zinc-300 transition-colors focus:outline-none cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>
            )}

            {/* Core Action submit btn */}
            <button
              id="auth-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-black font-mono text-xs font-bold uppercase rounded-xl tracking-wider transition-all hover:opacity-90 cursor-pointer text-center"
            >
              {loading ? (
                <span>EVALUATING CREDENTIALS...</span>
              ) : (
                <>
                  {authMode === 'login' && 'INITIALIZE PORT SECURELY'}
                  {authMode === 'register' && 'GENERATE CELLULAR ACCOUNT'}
                  {authMode === 'forgot' && 'TRANSMIT SECURITY TRACE'}
                </>
              )}
            </button>

          </form>

          {/* Mode Switch text anchors */}
          <div className="mt-6 pt-5 border-t border-zinc-950 flex justify-between items-center text-xs font-mono">
            {authMode === 'login' ? (
              <>
                <span className="text-zinc-500">NO ENROLLMENT RECORD?</span>
                <button
                  id="auth-switch-to-register"
                  onClick={() => setAuthMode('register')}
                  className="text-cyan-400 hover:text-white transition-colors cursor-pointer uppercase font-bold"
                >
                  Create account
                </button>
              </>
            ) : (
              <>
                <span className="text-zinc-500">ALREADY HAVE SECURITY PASSWORD?</span>
                <button
                  id="auth-switch-to-login"
                  onClick={() => setAuthMode('login')}
                  className="text-cyan-400 hover:text-white transition-colors cursor-pointer uppercase font-bold"
                >
                  Sign in Account
                </button>
              </>
            )}
          </div>

          {/* Social login indicators */}
          <div className="mt-6 pt-5 border-t border-zinc-950 space-y-3">
            <span className="text-xxs font-mono text-zinc-650 block text-center uppercase tracking-widest">
              SECURED IDENTITY SIGN-ONS PLACEHOLDER
            </span>
            <div className="grid grid-cols-2 gap-2 text-xxs font-mono">
              <button
                id="social-login-google"
                type="button"
                onClick={() => showToast('Google Secure Identity active.', 'success')}
                className="py-2 rounded-xl bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-zinc-100 cursor-pointer font-semibold transition-all"
              >
                GOOGLE OAUTH
              </button>
              <button
                id="social-login-apple"
                type="button"
                onClick={() => showToast('Apple Identity verification initiated.', 'success')}
                className="py-2 rounded-xl bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-zinc-100 cursor-pointer font-semibold transition-all"
              >
                APPLE SECURITY
              </button>
            </div>
          </div>

        </div>

        {/* Closing details warning info */}
        <div className="mt-6 flex justify-center items-center space-x-2 text-[10px] text-zinc-650 font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-zinc-650 shrink-0" />
          <span>PrimeFit Club practices strict biometric isolation protocols.</span>
        </div>

      </div>
    </PageTransition>
  );
}
