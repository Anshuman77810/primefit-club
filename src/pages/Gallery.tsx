/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Gallery() {
  const { gallery } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedItemIdx, setSelectedItemIdx] = useState<number | null>(null);

  // Filter items matching selected buttons
  const filteredGallery = gallery.filter((item) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Facilities' && item.category === 'facilities') return true;
    if (activeCategory === 'Classes' && item.category === 'classes') return true;
    if (activeCategory === 'Transformations' && item.category === 'transformations') return true;
    return false;
  });

  const categories = ['All', 'Facilities', 'Classes', 'Transformations'];

  // Lightbox slide navigation helper
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItemIdx !== null) {
      setSelectedItemIdx(selectedItemIdx === 0 ? filteredGallery.length - 1 : selectedItemIdx - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItemIdx !== null) {
      setSelectedItemIdx(selectedItemIdx === filteredGallery.length - 1 ? 0 : selectedItemIdx + 1);
    }
  };

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden">
      {/* Glow balls references */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan-950/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-purple-950/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Head description */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block text-glow-blue">SANCTUARY BIOMETRICS VISUALS</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            THE BIOMETRIC GRID GALLERY
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
            Audit our elite high-tech diagnostics, training facilities, and stunning transformation timelines logged by active club members.
          </p>
        </div>

        {/* Filter selection toggles */}
        <div className="flex flex-wrap gap-2 justify-center max-w-xl mx-auto">
          {categories.map((cat) => (
            <button
              id={`gallery-category-btn-${cat.toLowerCase()}`}
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-none font-mono text-xs font-bold tracking-widest cursor-pointer transition-all ${
                activeCategory === cat
                  ? 'bg-white text-black font-bold'
                  : 'bg-white/5 text-zinc-400 border border-white/5 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Mosaic Column layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredGallery.map((item, idx) => {
            const isTransformation = item.type === 'transformation';

            return (
              <div
                key={item.id}
                onClick={() => setSelectedItemIdx(idx)}
                className="break-inside-avoid relative rounded-none overflow-hidden bg-white/5 w-full mb-6 border border-white/10 cursor-pointer group"
              >
                {/* Standard Photo layout vs Transformation Before/After block */}
                {isTransformation ? (
                  <div className="relative bg-[#050505] border border-white/5 p-4 rounded-none space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative aspect-square rounded-none overflow-hidden border border-white/10">
                        <img src={item.beforeUrl} alt="before image" className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 left-2 px-2.5 py-1 bg-[#050505]/95 text-[9px] font-mono text-rose-400 border border-white/10 rounded-none tracking-wider">
                          BEFORE
                        </span>
                      </div>
                      <div className="relative aspect-square rounded-none overflow-hidden border border-white/10">
                        <img src={item.afterUrl} alt="after image" className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 left-2 px-2.5 py-1 bg-[#050505]/95 text-[9px] font-mono text-emerald-400 border border-white/10 rounded-none tracking-wider">
                          AFTER
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1 text-left px-1">
                      <span className="font-mono text-[10px] text-purple-400 tracking-wider uppercase flex items-center space-x-1">
                        <Sparkles className="w-3 h-3 text-purple-500" />
                        <span>TRANSFORMATION SEQUENCE • {item.weeks} WEEKS</span>
                      </span>
                      <h4 className="font-display font-medium text-sm text-zinc-200 mt-1">{item.title}</h4>
                    </div>
                  </div>
                ) : (
                  <div className="relative overflow-hidden rounded-none">
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full object-cover object-center max-h-[500px] transition-transform duration-500 group-hover:scale-102"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6" />
                    
                    {/* Floating Zoom overlay badge */}
                    <span className="absolute top-4 right-4 p-2 bg-[#050505]/95 border border-white/10 text-cyan-400 opacity-0 group-hover:opacity-100 transition-all rounded-none">
                      <Maximize2 className="w-4 h-4" />
                    </span>

                    <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-all text-left space-y-1">
                      <span className="font-mono text-[9px] text-cyan-400 uppercase tracking-widest">{item.category}</span>
                      <h4 className="font-display font-semibold text-sm text-white leading-tight tracking-tight">{item.title}</h4>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Fullscreen Lightbox Modal Slider */}
        <AnimatePresence>
          {selectedItemIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItemIdx(null)}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-6"
            >
              
              {/* Exit button */}
              <button
                onClick={() => setSelectedItemIdx(null)}
                className="absolute top-6 right-6 p-2.5 bg-white text-black border border-white hover:bg-cyan-400 hover:text-black rounded-none cursor-pointer focus:outline-none transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Slider Core Container */}
              <div className="relative max-w-4xl w-full flex items-center justify-center pointer-events-none select-none">
                
                {/* Prev slide */}
                <button
                  onClick={handlePrev}
                  className="pointer-events-auto absolute -left-4 sm:left-4 p-2.5 bg-[#050505]/80 border border-white/10 text-cyan-400 hover:text-white rounded-none cursor-pointer focus:outline-none transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Core slide render image */}
                <div className="max-h-[75vh] max-w-[85vw] flex flex-col items-center pointer-events-auto">
                  {filteredGallery[selectedItemIdx].type === 'transformation' ? (
                    <div className="grid grid-cols-2 gap-4 max-w-2xl bg-[#050505] border border-white/10 p-4 rounded-none">
                      <div className="relative">
                        <img src={filteredGallery[selectedItemIdx].beforeUrl} alt="before" className="rounded-none max-h-[50vh] object-cover" />
                        <span className="absolute bottom-3 left-3 bg-[#050505]/95 text-xs text-rose-400 border border-white/10 px-3 py-1 font-mono rounded-none">BEFORE</span>
                      </div>
                      <div className="relative">
                        <img src={filteredGallery[selectedItemIdx].afterUrl} alt="after" className="rounded-none max-h-[50vh] object-cover" />
                        <span className="absolute bottom-3 left-3 bg-[#050505]/95 text-xs text-emerald-400 border border-white/10 px-3 py-1 font-mono rounded-none">AFTER</span>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={filteredGallery[selectedItemIdx].url}
                      alt="lightbox item"
                      className="rounded-none max-h-[65vh] object-contain shadow-2xl border border-white/10"
                    />
                  )}

                  <div className="text-center mt-6 space-y-1 max-w-xl">
                    <span className="font-mono text-xxs text-cyan-400 tracking-widest uppercase block">
                      {filteredGallery[selectedItemIdx].category}
                    </span>
                    <h3 className="font-display font-bold text-md sm:text-xl text-white">
                      {filteredGallery[selectedItemIdx].title}
                    </h3>
                  </div>
                </div>

                {/* Next slide */}
                <button
                  onClick={handleNext}
                  className="pointer-events-auto absolute -right-4 sm:right-4 p-2.5 bg-[#050505]/80 border border-white/10 text-cyan-400 hover:text-white rounded-none cursor-pointer focus:outline-none transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </PageTransition>
  );
}
