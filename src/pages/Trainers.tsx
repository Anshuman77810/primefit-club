/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Award, ShieldCheck, Mail, Sparkles } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Trainers() {
  const { trainers } = useApp();
  const [activeSpecialty, setActiveSpecialty] = useState<string>('All');

  const specialtyTags = ['All', 'CrossFit', 'Yoga', 'MMA', 'HIIT', 'Hypertrophy'];

  const filteredTrainers = trainers.filter((tr) => {
    if (activeSpecialty === 'All') return true;
    if (tr.specialty.includes(activeSpecialty)) return true;
    // Special mapping just in case text differs
    if (activeSpecialty === 'HIIT' && tr.specialty.toLowerCase().includes('hiit')) return true;
    if (activeSpecialty === 'Hypertrophy' && tr.specialty.toLowerCase().includes('hypertrophy')) return true;
    return false;
  });

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden">
      {/* Background ambient glowing balls */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-950/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-950/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase block mb-1">CELEBRITY COACH CORPS</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            MEET THE REVOLUTION DIRECTORS
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
            Our master practitioners apply exercise pathology, respiratory chronobiology, and biomechanical genetics sequencing to guide your absolute athletic peaks.
          </p>
        </div>

        {/* Filter Selection Panel */}
        <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
          {specialtyTags.map((spec) => (
            <button
              id={`trainer-specialty-btn-${spec.toLowerCase()}`}
              key={spec}
              onClick={() => setActiveSpecialty(spec)}
              className={`px-5 py-2.5 rounded-none font-mono text-[11px] font-bold tracking-widest transition-all cursor-pointer ${
                activeSpecialty === spec
                  ? 'bg-white text-black font-bold'
                  : 'bg-white/5 text-zinc-400 border border-white/5 hover:text-white'
              }`}
            >
              {spec.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredTrainers.map((tr) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                key={tr.id}
                className="glass-panel p-6 rounded-none border border-white/10 hover:border-cyan-400/30 flex flex-col md:flex-row gap-6 transition-all animate-none"
              >
                
                {/* Left Portrait */}
                <div className="w-full md:w-48 h-56 shrink-0 rounded-none overflow-hidden border border-white/10 relative">
                  <img src={tr.image} alt={tr.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/50 to-transparent" />
                  
                  {/* Floating Insta link */}
                  <span className="absolute bottom-3 left-3 bg-[#050505]/95 border border-white/10 rounded-none px-2.5 py-1 font-mono text-[10px] text-purple-400 uppercase tracking-widest">
                    {tr.instagram}
                  </span>
                </div>

                {/* Right descriptions */}
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display text-xl font-bold text-white tracking-tight">{tr.name}</h3>
                        <span className="text-xxs font-mono text-cyan-400 uppercase tracking-widest block">{tr.specialty}</span>
                      </div>
                      
                      {/* Rating metrics */}
                      <div className="flex items-center space-x-1 font-mono text-xs text-yellow-400">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="font-bold">{tr.rating}</span>
                      </div>
                    </div>

                    <p className="text-zinc-400 text-xs leading-relaxed">{tr.bio}</p>
                    <span className="text-xxs font-mono text-zinc-500 uppercase tracking-widest block">{tr.experience}</span>
                  </div>

                  {/* Certifications cards list */}
                  <div className="border-t border-white/5 pt-4 space-y-2">
                    <span className="text-xxs font-mono text-zinc-500 uppercase tracking-widest block flex items-center space-x-1 font-semibold">
                      <Award className="w-3.5 h-3.5 text-zinc-650" />
                      <span>BOARD CERTIFICATIONS</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {tr.certifications.map((cert, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 bg-white/5 border border-white/5 rounded-none text-[9px] font-mono text-zinc-400 uppercase tracking-wider font-semibold"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Consulting invite box */}
        <div className="max-w-2xl mx-auto p-6 bg-white/5 border border-white/10 rounded-none flex items-center justify-between flex-col sm:flex-row gap-4 text-center sm:text-left select-none relative overflow-hidden font-sans">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-white/5 text-cyan-400 border border-white/10 rounded-none shrink-0 hidden sm:block">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-md uppercase tracking-wider">Require specialized personal training?</h4>
              <p className="text-zinc-500 text-xs leading-normal mt-0.5">Obtain our Elite Executive status to lock in 1-on-1 private calibration schedules.</p>
            </div>
          </div>
          <button
            id="trainer-consult-cta"
            onClick={() => {
              window.location.href = 'mailto:ranshuman0001@gmail.com';
            }}
            className="px-6 py-3.5 rounded-none border border-white/20 bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-bold uppercase tracking-widest transition-all flex items-center space-x-1.5 cursor-pointer shrink-0"
          >
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>EMAIL ADVISORS</span>
          </button>
        </div>

      </div>
    </PageTransition>
  );
}
