/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, Clock, Award, ShieldCheck, CheckCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Programs() {
  const { classes, bookClass, bookedClassIds, showToast } = useApp();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Strength', 'CrossFit', 'Yoga', 'MMA', 'Cardio', 'Nutrition'];

  // Filter lists based on search parameter and selected category
  const filteredClasses = classes.filter((cls) => {
    const matchesSearch = cls.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          cls.trainerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          cls.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || cls.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBook = (classId: string) => {
    bookClass(classId);
  };

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan-950/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-purple-950/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Page Head */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block text-glow-blue">VIP SCHEDULING SELECTION</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            VIP LAB TRAINING CLINICS
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
            Scan and select dynamic conditioning, biomechanical calibration, or advanced athletic recovery classes. Click to secure reservation instantly to your portal.
          </p>
        </div>

        {/* Search and Filters controls */}
        <div className="space-y-6 max-w-4xl mx-auto">
          
          {/* Search box input */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-white/40" />
            <input
              id="programs-search-input"
              type="text"
              placeholder="Search classes, trainers, or physical focus goals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-none pl-12 pr-4 py-4 text-zinc-200 text-sm focus:border-cyan-400 focus:outline-none transition-all placeholder:text-zinc-500"
            />
          </div>

          {/* Filters switches */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                id={`program-category-btn-${cat.toLowerCase()}`}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-none font-mono text-xs font-bold tracking-widest transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-white text-black font-bold'
                    : 'bg-white/5 text-zinc-400 border border-white/5 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

        </div>

        {/* Classes grid display */}
        {filteredClasses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredClasses.map((cls) => {
                const isBooked = bookedClassIds.includes(cls.id);
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                    key={cls.id}
                    className="glass-panel rounded-none overflow-hidden border border-white/10 hover:border-cyan-400/30 flex flex-col justify-between transition-all"
                  >
                    
                    {/* Cover image wrapper */}
                    <div className="relative h-56 w-full">
                      <img src={cls.image} alt={cls.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
                      
                      {/* Floating details banner */}
                      <span className="absolute top-4 left-4 p-2 bg-[#050505]/95 border border-white/10 text-cyan-400 rounded-none">
                        <Flame className="w-4 h-4" />
                      </span>
 
                      <span className="absolute top-4 right-4 bg-[#050505]/95 text-cyan-400 text-xxs font-mono font-bold tracking-widest px-3 py-1.5 border border-white/5 rounded-none uppercase">
                        {cls.category}
                      </span>
                    </div>

                    {/* Meta description blocks */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                      
                      <div className="space-y-3">
                        <span className="text-xxs font-mono text-zinc-500 tracking-widest uppercase block">LED BY {cls.trainerName.toUpperCase()}</span>
                        <h3 className="font-display text-xl font-bold text-white tracking-tight">{cls.name}</h3>
                        <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">{cls.description}</p>
                      </div>

                      {/* Specs bar row */}
                      <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-950 text-center text-zinc-500 text-xxs font-mono">
                        <div className="space-y-1">
                          <span className="block text-zinc-600">DURATION</span>
                          <span className="text-zinc-300 font-semibold flex items-center justify-center space-x-1">
                            <Clock className="w-3.5 h-3.5 text-zinc-400 text-center" />
                            <span>{cls.duration}</span>
                          </span>
                        </div>
                        <div className="space-y-1 border-x border-zinc-900">
                          <span className="block text-zinc-600">INTENSITY</span>
                          <span className="text-zinc-300 font-semibold flex items-center justify-center space-x-1">
                            <Award className="w-3.5 h-3.5 text-zinc-400 text-center" />
                            <span>{cls.difficulty}</span>
                          </span>
                        </div>
                        <div className="space-y-1">
                          <span className="block text-zinc-600">BURN</span>
                          <span className="text-cyan-400 font-bold font-sans">
                            {cls.caloriesBurned} kcal
                          </span>
                        </div>
                      </div>

                      {/* Call to action booking row */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="text-left font-mono">
                          <span className="text-xxs text-zinc-600 block">AVAILABILITY PASS</span>
                          <span className="text-xs text-zinc-400 font-bold">{cls.spotsLeft} / {cls.spotsTotal} spots</span>
                        </div>

                        {isBooked ? (
                          <div className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-none font-mono text-xs">
                            <CheckCircle className="w-4 h-4 shrink-0" />
                            <span>RESERVED</span>
                          </div>
                        ) : (
                          <button
                            id={`programs-book-btn-${cls.id}`}
                            onClick={() => handleBook(cls.id)}
                            disabled={cls.spotsLeft <= 0}
                            className={`px-6 py-2.5 rounded-none font-mono text-xs font-bold tracking-widest uppercase cursor-pointer transition-all ${
                              cls.spotsLeft <= 0
                                ? 'bg-zinc-900 text-zinc-600 border border-zinc-800 cursor-not-allowed'
                                : 'bg-white hover:bg-cyan-400 text-black hover:scale-102 font-bold shadow-[0_0_15px_rgba(34,211,238,0.25)]'
                            }`}
                          >
                            {cls.spotsLeft <= 0 ? 'FULL' : 'RESERVE'}
                          </button>
                        )}
                      </div>

                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-24 text-center space-y-4">
            <span className="text-zinc-600 text-sm font-mono block">NO CLINICS MATCH THE SEARCH FILTERS SEQUENCE SPECIFIED</span>
            <button
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('All');
              }}
              className="text-xs font-mono text-cyan-400 hover:text-white transition-colors cursor-pointer uppercase border-b border-cyan-500/30"
            >
              Reset active search
            </button>
          </div>
        )}

        {/* Biosecurity block disclaimer info */}
        <div className="flex justify-between items-center max-w-2xl mx-auto p-4 bg-zinc-900/30 border border-zinc-900 rounded-2xl text-[11px] text-zinc-500 font-mono text-left">
          <div className="flex items-start space-x-2.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
            <span>Reservations secure priority spots inside high-contrast clinics. Please reach check-ins floor 10 minutes prior to physical warm-up allocations.</span>
          </div>
        </div>

      </div>
    </PageTransition>
  );
}
