/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, Compass, Eye, ShieldCheck, HeartPulse } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function About() {
  const corporateTimeline = [
    { year: '2018', title: 'Sanctuary Foundations', desc: 'PrimeFit Club is established in a single 10,000 sq ft industrial chamber with simple custom physical calibration machines.' },
    { year: '2021', title: 'Metabolic Lab Integration', desc: 'Introduced medical-grade oxygen testing devices, body-fat composition diagnostics, and private physical conditioning suites.' },
    { year: '2024', title: 'The Cold Cryo Expansion', desc: 'Voted top high-contrast recovery suite, deploying full hyperbaric oxygen loops, infrared saunas, and 3-stage cold plunges.' },
    { year: '2026', title: 'The PrimeFit Cognitive Network', desc: 'Launching unified cellular diagnostics across multiple high-end sanctuaries, delivering remote micro-coaching.' }
  ];

  const coreValues = [
    { icon: Eye, title: 'Absolute Precision', desc: 'We take measurements of regional body composition and cardiovascular outputs, optimizing workouts without guess work.' },
    { icon: Compass, title: 'Unyielding Discipline', desc: 'Our professional coaches enforce strict biomechanics alignments, teaching structured recovery and training protocols.' },
    { icon: ShieldCheck, title: 'Medical Integrity', desc: 'From clean towel protocols to filtered indoor oxygen ventilation grids, client holistic health parameters remain supreme.' },
    { icon: HeartPulse, title: 'System Longevity', desc: 'We do not sell quick fitness gimmicks. We construct sustainable lifestyle habits, athletic recovery, and biohacking.' }
  ];

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden">
      {/* Background glow pools */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyan-950/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-purple-950/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        
        {/* Intro Branding Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block text-glow-blue">OUR MANIFESTO</span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            THE LUXURY SANCTUARY FOR HUMAN EVOLUTION.
          </h1>
          <p className="text-zinc-500 text-sm leading-relaxed sm:text-md">
            PrimeFit Club deconstructs classical gym friction points and replaces them with an elite, immersive environment centered entirely around scientific metabolic enhancement.
          </p>
        </div>

        {/* Visual Callout Cover banner */}
        <div className="relative h-96 sm:h-[480px] rounded-3xl overflow-hidden border border-zinc-900 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1600&auto=format&fit=crop&q=80"
            alt="sanctuary floor"
            className="w-full h-full object-cover object-center brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
          <div className="absolute bottom-10 left-6 sm:left-12 right-6 space-y-3">
            <span className="text-xxs font-mono text-cyan-400 tracking-widest uppercase">ZENITH PLATFORMS</span>
            <h2 className="font-display text-md sm:text-3xl font-bold text-white max-w-xl">
              Equipped with elite hammer strength cages, biomechanic cables, and infrared space chambers.
            </h2>
          </div>
        </div>

        {/* Core Values Bento */}
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono text-purple-400 tracking-widest uppercase block mb-2">OPERATIONAL PARAMETERS</span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">THE FOUR LAWS OF TRANSCENDENCE</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, i) => {
              const IconComp = val.icon;
              return (
                <div key={i} className="glass-panel p-6 rounded-2xl border border-zinc-900 space-y-6 hover:border-cyan-500/10 transition-all group">
                  <div className="p-3.5 bg-zinc-900/80 border border-zinc-800 text-cyan-400 w-fit rounded-xl group-hover:scale-105 transition-transform">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-md font-display font-bold text-white leading-tight">{val.title}</h3>
                    <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline Sequence */}
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono text-purple-400 tracking-widest uppercase block mb-2">DEVELOPMENT TIMELINE</span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white">HOW SANCTUARY EVOLVED</h2>
          </div>

          <div className="relative border-l border-zinc-900 ml-4 sm:ml-8 space-y-10 py-4">
            {corporateTimeline.map((time, idx) => (
              <div key={idx} className="relative pl-8 sm:pl-12 group">
                <div className="absolute top-1.5 -left-2.5 w-5 h-5 bg-zinc-950 border-2 border-cyan-400 rounded-full group-hover:bg-cyan-400 transition-colors" />
                <div className="space-y-2">
                  <span className="font-mono text-sm text-cyan-400 leading-none block">{time.year}</span>
                  <h3 className="font-display font-bold text-md sm:text-lg text-white">{time.title}</h3>
                  <p className="text-zinc-500 text-xs sm:text-sm max-w-2xl leading-relaxed">{time.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advisory Biotech Team */}
        <div className="text-center p-8 bg-zinc-900/40 border border-zinc-900 rounded-3xl max-w-3xl mx-auto space-y-4">
          <Award className="w-8 h-8 text-cyan-400 mx-auto animate-bounce mt-2" />
          <h3 className="font-display text-lg sm:text-xl font-bold text-white">INTERNATIONALLY COMPLIANT SANCTUARY</h3>
          <p className="text-zinc-500 text-xs leading-relaxed max-w-xl mx-auto">
            PrimeFit operates under active licensing, employing NASM elite athletic practitioners, ISSN biochemists, and certified hyperbaric lab operators.
          </p>
        </div>

      </div>
    </PageTransition>
  );
}
