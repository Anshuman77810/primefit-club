/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Dumbbell, Mail, Phone, MapPin, Clock, ArrowUpRight, Check } from 'lucide-react';

export default function Footer() {
  const { showToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      showToast('Please specify a valid email address sequence.', 'error');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
    showToast('Weekly cellular health briefing locked in!', 'success');
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/5 overflow-hidden pt-20 pb-10">
      {/* Absolute glow balls */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand Column */}
          <div className="col-span-1 space-y-6">
            <Link id="footer-logo" to="/" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white rotate-45"></div>
              </div>
              <span className="font-display text-xl font-black tracking-tighter uppercase italic text-white">
                PrimeFit<span className="text-cyan-400">Club</span>
              </span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed">
              PrimeFit Club introduces an unmatched standard of cinematic athletic coaching, medical-grade biometrics sequencing, and recovery technologies.
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-glow-blue uppercase font-mono text-xs tracking-widest text-cyan-400 font-semibold">FOLLOW THE REVOLUTION</span>
            </div>
            <div className="flex space-x-3">
              {['Instagram', 'Twitter', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href={`https://${social.toLowerCase()}.com`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-none bg-white/5 border border-white/10 text-zinc-400 hover:text-white transition-all text-xs font-mono"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-6">
            <h4 className="font-display font-semibold text-white tracking-wide uppercase text-sm border-l-2 border-cyan-400 pl-3">
              EXPLORE TIER
            </h4>
            <ul className="space-y-3 font-display">
              {[
                { name: 'Membership Tiers', path: '/membership' },
                { name: 'Training Programs', path: '/programs' },
                { name: 'Master Coaches', path: '/trainers' },
                { name: 'Biometric Gallery', path: '/gallery' },
                { name: 'Science Blogs', path: '/blog' },
                { name: 'About The Sanctuary', path: '/about' },
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    id={`footer-link-${idx}`}
                    to={item.path}
                    className="text-zinc-400 hover:text-cyan-400 transition-colors text-sm flex items-center justify-between group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all text-cyan-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Operational Hours & Location */}
          <div className="space-y-6 text-sm">
            <h4 className="font-display font-semibold text-white tracking-wide uppercase text-sm border-l-2 border-purple-500 pl-3">
              THE CLUB BASE
            </h4>
            <div className="space-y-4 font-mono text-zinc-400">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>707 Galactic High Street, Zenith Block, Prime Area 100</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                <span>+1 (800) 900-PRIME</span>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-zinc-300 font-bold">Open Daily</p>
                  <p className="text-zinc-500 mt-0.5">Weekdays: 5:00 AM – 11:00 PM</p>
                  <p className="text-zinc-500">Weekends: 6:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter subscription */}
          <div className="space-y-6">
            <h4 className="font-display font-semibold text-white tracking-wider uppercase text-sm border-l-2 border-cyan-400 pl-3">
              CELLULAR INTELLIGENCE
            </h4>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Inject cutting-edge metabolic strategies, hypertrophy cycles, and biometrics newsletters directly to your inbox.
            </p>
            {subscribed ? (
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-none flex items-center space-x-3 text-cyan-400">
                <Check className="w-5 h-5 shrink-0" />
                <span className="text-xs font-mono font-semibold tracking-wider">ENCRYPTED RECEPTACLE ACTIVE</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    id="newsletter-email-input"
                    type="email"
                    required
                    placeholder="Enter athletic email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-none px-4 py-3 text-zinc-200 text-xs focus:ring-1 focus:ring-cyan-400 focus:outline-none transition-all"
                  />
                  <button
                    id="newsletter-submit-btn"
                    type="submit"
                    className="absolute right-2 top-2 p-1.5 rounded-none bg-white text-black hover:bg-cyan-400 transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xxs text-zinc-650 font-mono">No spam. Only deep athletic biohacking science.</p>
              </form>
            )}
          </div>

        </div>

        {/* Closing details */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-zinc-600 text-xs font-mono">
          <p>© {new Date().getFullYear()} PrimeFit Club Sanctuary. Constructed in partnership with AI Studio.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#terms" className="hover:text-zinc-400 transition-colors">COMPLIANCE PROTOCOLS</a>
            <a href="#privacy" className="hover:text-zinc-400 transition-colors">BIOMETRICS PRIVACY</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
