/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import PageTransition from '../components/PageTransition';
import { Search, ChevronLeft, Calendar, Clock, BookOpen, GraduationCap, Flame, ArrowLeft } from 'lucide-react';

export default function Blog() {
  const { blogs } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeBlogId, setActiveBlogId] = useState<string | null>(null);

  const categories = ['All', 'Workout', 'Nutrition', 'Mindset'];

  // Filter posts
  const filteredBlogs = blogs.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const activeBlog = blogs.find(p => p.id === activeBlogId);

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan-950/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-purple-950/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Layout Switch: Standard Grid vs Active Detail reading overlay */}
        <AnimatePresence mode="wait">
          {activeBlog ? (
            
            /* DENSE DETAILED READING LAYOUT */
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-12 max-w-4xl mx-auto font-sans"
            >
              {/* Back button */}
              <button
                id="blog-back-btn"
                onClick={() => setActiveBlogId(null)}
                className="inline-flex items-center space-x-2 text-xs font-mono text-cyan-400 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK TO CLINIC DIRECTORY</span>
              </button>

              {/* Cover cover banner */}
              <div className="rounded-3xl overflow-hidden h-96 w-full border border-zinc-900 shadow-2xl relative">
                <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent p-6 sm:p-8" />
                <span className="absolute top-4 right-4 bg-zinc-950/95 border border-zinc-850 px-3.5 py-1.5 text-xxs tracking-wider font-mono text-cyan-400 rounded-full">
                  {activeBlog.category.toUpperCase()}
                </span>
              </div>

              {/* Header meta */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-4 text-zinc-500 text-xs font-mono">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{activeBlog.date}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{activeBlog.readTime}</span>
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
                  {activeBlog.title}
                </h1>

                {/* Author card specs */}
                <div className="flex items-center space-x-3.5 p-4 bg-zinc-900/30 border border-zinc-900 rounded-2xl w-fit">
                  <img src={activeBlog.authorAvatar} alt={activeBlog.author} className="w-10 h-10 rounded-full object-cover border border-cyan-500" />
                  <div className="text-left font-sans">
                    <h4 className="text-sm font-semibold text-white leading-none">{activeBlog.author}</h4>
                    <span className="text-xxs font-mono text-zinc-500 uppercase tracking-widest mt-1 block">{activeBlog.authorRole}</span>
                  </div>
                </div>
              </div>

              {/* Full Text Content block (Detailed paragraph) */}
              <div className="prose prose-invert max-w-none text-zinc-300 text-sm sm:text-base leading-relaxed space-y-6 text-left border-t border-zinc-950 pt-8 font-sans">
                <p className="font-medium text-zinc-100 text-md sm:text-lg border-l-4 border-cyan-400 pl-4 italic">
                  {activeBlog.excerpt}
                </p>
                <p>{activeBlog.content}</p>
                <p>
                  Integrating these biometric metrics within continuous daily cycles preserves physical recovery indices, suppressing high neural fatigue markers triggered by overtraining splits. Master Coaches at PrimeFit Club analyze cellular composition shifts weekly to calibrate carbohydrate balances according to these methodologies.
                </p>
                <div className="p-6 bg-gradient-to-tr from-cyan-950/20 to-purple-950/20 border border-cyan-800/10 rounded-2xl space-y-2 mt-8">
                  <h4 className="text-sm font-bold text-white font-display uppercase tracking-widest flex items-center space-x-2">
                    <Flame className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span>CELLULAR BIOMARKER SEQUENCE VERIFICATION</span>
                  </h4>
                  <p className="text-xs text-zinc-500 leading-normal mb-0 font-mono">
                    This scientific briefing corresponds to ISSN standard bioenergetics models. Complete biometric testing plans are accessible to VIP and Executive tiers.
                  </p>
                </div>
              </div>

              {/* Bottom footer cta inside blog detail */}
              <div className="border-t border-zinc-950 pt-8 flex justify-between items-center bg-zinc-900/10 p-6 rounded-3xl">
                <div>
                  <h4 className="text-sm font-bold text-white font-display">Authored by {activeBlog.author}</h4>
                  <p className="text-zinc-500 text-xs mt-1">Book 1-on-1 performance counseling inside member dashboard.</p>
                </div>
                <button
                  onClick={() => setActiveBlogId(null)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 hover:text-white transition-colors font-mono cursor-pointer"
                >
                  RETURN TO LIST
                </button>
              </div>

            </motion.div>

          ) : (
            
            /* METABOLIC SCIENCE BLOG DIRECTORY */
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.35 }}
              className="space-y-12"
            >
              {/* Directory Head */}
              <div className="text-center max-w-2xl mx-auto space-y-4">
                <span className="text-xs font-mono text-purple-400 tracking-widest uppercase block text-glow-purple">METABOLIC INTELLIGENCE LAB</span>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
                  SCIENCE BLOGS BRIEFING
                </h1>
                <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                  Deconstruct muscle synthesis biochemistry, neural pathways calibration, oxygenation holding patterns, and macros nutrition splits here.
                </p>
              </div>

              {/* Sidebars Grid wrapper */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Main articles columns */}
                <div className="lg:col-span-8 space-y-8">
                  
                  {/* Search and category filters inside articles header */}
                  <div className="flex flex-col sm:flex-row gap-4 items-center bg-[#050505] p-4 border border-white/10 rounded-none">
                    <div className="relative w-full">
                      <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-white/40" />
                      <input
                        id="blog-search"
                        type="text"
                        placeholder="Search biology terms, hypertrophies..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-[#050505] border border-white/10 rounded-none pl-11 pr-4 py-3 text-zinc-200 text-xs focus:border-cyan-400 focus:outline-none transition-all placeholder:text-zinc-500"
                      />
                    </div>

                    <div className="flex gap-1 shrink-0 w-full sm:w-auto overflow-x-auto justify-end">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 rounded-none font-mono text-xxs tracking-widest uppercase transition-all cursor-pointer ${
                            selectedCategory === cat ? 'bg-white text-black font-bold' : 'bg-white/5 text-zinc-400 border border-white/5 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Blogs matching */}
                  {filteredBlogs.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {filteredBlogs.map((b) => (
                        <div
                          key={b.id}
                          id={`blog-card-${b.id}`}
                          onClick={() => setActiveBlogId(b.id)}
                          className="glass-panel rounded-none overflow-hidden border border-white/10 hover:border-cyan-400/30 flex flex-col justify-between cursor-pointer group hover:scale-101 transition-all"
                        >
                          <div className="relative h-48 w-full overflow-hidden">
                            <img src={b.image} alt={b.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/10 to-transparent" />
                            <span className="absolute top-4 right-4 bg-[#050505]/95 border border-white/10 px-2.5 py-1 text-[10px] font-mono text-cyan-400 rounded-none uppercase tracking-wider">
                              {b.category}
                            </span>
                          </div>

                          <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                            <div className="space-y-2">
                              <span className="text-[10px] font-mono text-zinc-500">{b.date} • {b.readTime}</span>
                              <h3 className="font-display font-semibold text-md text-zinc-200 group-hover:text-cyan-400 transition-colors tracking-tight line-clamp-2">
                                {b.title}
                              </h3>
                              <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3 font-sans">
                                {b.excerpt}
                              </p>
                            </div>

                            <div className="flex items-center space-x-2 border-t border-white/5 pt-3">
                              <img src={b.authorAvatar} alt="author" className="w-6 h-6 rounded-none object-cover border border-white/10" />
                              <span className="text-[11px] font-semibold text-zinc-300 font-sans">{b.author}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-20 text-center font-mono text-zinc-500 text-xs">
                      NO INTEL REPORTS FOR THE ACTIVE QUERY PATTERN DETECTED
                    </div>
                  )}

                </div>

                {/* Right Sticky Editorial Picks Sidebar */}
                <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
                                 {/* Card 1 */}
                  <div className="glass-panel p-6 rounded-none border border-white/10 space-y-4">
                    <h4 className="font-display font-semibold text-white uppercase text-xs tracking-widest border-b border-white/5 pb-2">
                      RECENT SCIENTIFIC REPORTS
                    </h4>
                    
                    <div className="space-y-4 divide-y divide-white/5">
                      {blogs.map((b) => (
                        <div
                          key={b.id}
                          onClick={() => setActiveBlogId(b.id)}
                          className="pt-4 first:pt-0 flex gap-3 relative group cursor-pointer text-left font-sans"
                        >
                          <img src={b.image} alt="rec" className="w-12 h-12 rounded-none object-cover shrink-0 border border-white/10" />
                          <div className="space-y-0.5">
                            <h5 className="font-display text-xs font-semibold text-zinc-350 group-hover:text-cyan-400 transition-all leading-snug line-clamp-2">{b.title}</h5>
                            <span className="text-[10px] font-mono text-zinc-500 uppercase">{b.category} • {b.readTime}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card 2 Newsletter */}
                  <div className="bg-white/5 border border-white/10 p-6 rounded-none space-y-4 text-center sm:text-left font-sans">
                    <GraduationCap className="w-8 h-8 text-cyan-400 mx-auto sm:mx-0" />
                    <h4 className="font-display font-bold text-white uppercase text-xs tracking-widest">CELLULAR INJECT BRIEFS</h4>
                    <p className="text-zinc-500 text-xs leading-normal">
                      Deliver biochem, metabolic pathways, and diagnostic reports straight to your device weekly.
                    </p>
                    <Link
                      id="blog-sidebar-join"
                      to="/membership"
                      className="w-full text-center py-2.5 rounded-none bg-white text-black font-mono text-xs uppercase tracking-widest font-bold hover:bg-cyan-400 shadow-lg transition-all block cursor-pointer"
                    >
                      Acquire Premium Access
                    </Link>
                  </div>

                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </PageTransition>
  );
}
