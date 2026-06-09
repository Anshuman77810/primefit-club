/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, ShieldCheck, CheckCircle, Flame, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Contact() {
  const { showToast } = useApp();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Membership Enquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please specify all message parameters.', 'error');
      return;
    }
    if (!email.includes('@')) {
      showToast('Please enter a valid cellular email address.', 'error');
      return;
    }

    setSubmitted(true);
    showToast('Encrypted transmission secured. Stay alert.', 'success');
  };

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan-950/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-purple-950/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block text-glow-blue">ESTABLISHING DIRECT TRANSMISSION</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            COMMUNICATE WITH SANCTUARY
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
            Reach our advisory team, coordinate corporate evaluations, or reserve private tours through our physical check-in floors.
          </p>
        </div>

        {/* Dynamic Details Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Left Side */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-none border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-none blur-2xl pointer-events-none" />

            <h3 className="font-display font-bold text-white text-md tracking-widest border-b border-white/5 pb-4 uppercase">
              ENCRYPTED TRANSMISSION PORT
            </h3>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-16 text-center space-y-4 max-w-sm mx-auto font-sans"
                >
                  <CheckCircle className="w-12 h-12 text-cyan-400 mx-auto animate-pulse" />
                  <h4 className="font-display font-medium text-lg text-zinc-100 uppercase tracking-wide">TRANSMISSION LOCKED IN SUCCESS</h4>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    Your message packet has reached PrimeFit sanctuary administrators. Our physical coordination desks will reply within 45 minutes intervals.
                  </p>
                  <button
                    id="contact-reset-btn"
                    onClick={() => {
                      setName('');
                      setEmail('');
                      setCategory('Membership Enquiry');
                      setMessage('');
                      setSubmitted(false);
                    }}
                    className="px-5 py-2.5 rounded-none bg-white/5 border border-white/10 text-xxs font-mono text-zinc-350 hover:text-white cursor-pointer transition-colors uppercase tracking-widest font-bold"
                  >
                    SEND ANOTHER PACKET
                  </button>
                </motion.div>
              ) : (
                <motion.form key="active-form" onSubmit={handleSubmit} className="space-y-6 pt-6 text-left font-sans">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xxs font-mono text-white/40 uppercase tracking-widest block font-semibold">IDENTIFIER NAME</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Adrian Sterling"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-sm text-zinc-200 focus:border-cyan-400 focus:outline-none transition-all placeholder:text-zinc-650"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xxs font-mono text-white/40 uppercase tracking-widest block font-semibold">CELLULAR EMAIL ADDRESS</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="adrian@prime.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-sm text-zinc-200 focus:border-cyan-400 focus:outline-none transition-all placeholder:text-zinc-650"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xxs font-mono text-white/40 uppercase tracking-widest block font-semibold">SUBJECT TIERS</label>
                    <select
                      id="contact-subject"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3.5 text-xs text-zinc-300 focus:border-cyan-400 focus:outline-none transition-all cursor-pointer"
                    >
                      <option>Membership Tier Enquiry</option>
                      <option>Corporate Biometrics Packages</option>
                      <option>Advisory Personal Coaching</option>
                      <option>Press Partnership Options</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xxs font-mono text-white/40 uppercase tracking-widest block font-semibold">MESSAGE BODY</label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Specify your dynamic physical condition questions..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-sm text-zinc-200 focus:border-cyan-400 focus:outline-none transition-all placeholder:text-zinc-650"
                    />
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="w-full py-4 bg-white text-black font-mono text-xs font-bold uppercase rounded-none tracking-widest transition-all hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] cursor-pointer flex items-center justify-center space-x-1"
                  >
                    <span>TRANSMIT PACKET MESSAGE</span>
                    <ArrowRight className="w-4 h-4 ml-1 shrink-0" />
                  </button>

                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Details & Map Right Side */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Meta listings card */}
            <div className="glass-panel p-6 rounded-none border border-white/10 space-y-6">
              <h4 className="font-display font-semibold text-white uppercase text-xs tracking-widest border-b border-white/5 pb-2">
                THE DIRECTORY MATRIX
              </h4>

              <div className="space-y-4 font-mono text-xs text-zinc-400 text-left">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-white uppercase tracking-wider">SANCTUARY BASE</h5>
                    <p className="text-zinc-500 mt-1">707 Galactic High Street, Zenith Block, Prime Area 100</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3.5 border-t border-white/5 pt-4">
                  <Mail className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-white uppercase tracking-wider">DIGITAL CONSOLE</h5>
                    <p className="text-zinc-500 mt-1">reception@primefitclub.com</p>
                    <p className="text-[10px] text-zinc-600 mt-0.5">coaches.ops@primefitclub.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 border-t border-white/5 pt-4">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-white uppercase tracking-wider">FLOOR ACCESS SCHEDULES</h5>
                    <p className="text-zinc-500 mt-1">Weekdays: 5:00 AM – 11:00 PM</p>
                    <p className="text-zinc-500">Weekends: 6:00 AM – 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Iframe Map Container (Highly customized premium sleek styling) */}
            <div className="bg-white/5 border border-white/10 rounded-none p-2 relative h-48 sm:h-56 overflow-hidden">
              <iframe
                title="Sanctuary Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11354.34346942123!2d144.963058!3d-37.813628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577f15450521b!2sFederation%20Square!5e0!3m2!1sen!2sau!4v1717171717171!5m2!1sen!2sau"
                className="w-full h-full rounded-none grayscale invert border-0 opacity-40 pointer-events-none select-none"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-transparent flex items-center justify-center pointer-events-none">
                <div className="p-3.5 bg-[#050505]/95 border border-white/10 rounded-none flex items-center space-x-1.5 shadow-xl font-mono text-[10px] text-zinc-200">
                  <span className="w-2 h-2 bg-cyan-400 animate-ping rounded-full" />
                  <span className="font-extrabold uppercase tracking-widest">PRIME SANCTUARY ACTIVE</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </PageTransition>
  );
}
