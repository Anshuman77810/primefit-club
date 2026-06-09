/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import PageTransition from '../components/PageTransition';
import AnimatedCounter from '../components/AnimatedCounter';
import {
  ChevronRight,
  TrendingUp,
  Award,
  Users,
  MapPin,
  Flame,
  ArrowRight,
  ChevronDown,
  Calculator,
  Smile,
  ShieldCheck,
  HeartHandshake,
  Activity,
  Heart
} from 'lucide-react';

export default function Home() {
  const { plans, trainers, classes, showToast } = useApp();
  const navigate = useNavigate();

  // --- MEMBER STATS DATA ---
  const stats = [
    { label: 'SQUARE FEET FLOOR AREA', value: '45,000+', target: 45000 },
    { label: 'CELEBRITY COACH CORPS', value: '15+', target: 15 },
    { label: 'TRUE SYSTEM TRANSFORMS', value: '2,400+', target: 2400 },
    { label: 'ACTIVE VIP MEMBERS', value: '3,800+', target: 3800 },
  ];

  // --- BMI CALCULATOR STATE ---
  const [weight, setWeight] = useState<number>(75);
  const [height, setHeight] = useState<number>(180);
  const [bmiResult, setBmiResult] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState<string>('');
  const [bmiColor, setBmiColor] = useState<string>('');
  const [targetGoal, setTargetGoal] = useState<'Cut' | 'Bulk' | 'Maintain'>('Maintain');
  const [recommendedCal, setRecommendedCal] = useState<number | null>(null);

  const calculateBMI = () => {
    if (weight > 0 && height > 0) {
      const heightInMeters = height / 100;
      const bmi = weight / (heightInMeters * heightInMeters);
      const roundedBmi = parseFloat(bmi.toFixed(1));
      setBmiResult(roundedBmi);

      // Determine category
      if (roundedBmi < 18.5) {
        setBmiCategory('Ectomorph / Underweight');
        setBmiColor('text-blue-400');
      } else if (roundedBmi >= 18.5 && roundedBmi < 25) {
        setBmiCategory('Athletic Range / Healthy');
        setBmiColor('text-emerald-400');
      } else if (roundedBmi >= 25 && roundedBmi < 30) {
        setBmiCategory('Overweight (Hypertrophy Zone)');
        setBmiColor('text-yellow-400');
      } else {
        setBmiCategory('Obese / High Adipose Load');
        setBmiColor('text-rose-400');
      }

      // Calculate recommendations
      let dailyCalories = 0;
      if (targetGoal === 'Cut') {
        dailyCalories = Math.round((weight * 22) + 200 - 500); // Deficit
      } else if (targetGoal === 'Bulk') {
        dailyCalories = Math.round((weight * 22) + 200 + 400); // Surplus
      } else {
        dailyCalories = Math.round((weight * 22) + 200); // Maintenance
      }
      setRecommendedCal(dailyCalories);
      showToast('Biometrics processed successfully!', 'success');
    }
  };

  useEffect(() => {
    calculateBMI();
  }, [targetGoal]);

  // --- FAQ STATE ---
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Do you offer a guest pass or day check-in options?',
      a: 'We offer specialized single-day executive check-in passes ($35) which include complete floor and locker room dry sauna privileges, or you can purchase our membership tier systems which offer unlimited monthly access.'
    },
    {
      q: 'Can I change my membership tier later?',
      a: 'Absolutely. Inside your private Member Dashboard, you can upgrade, downgrade, or pause your membership instantaneously. There are zero penal friction charges for dynamic alterations.'
    },
    {
      q: 'How does personal coaching scheduling work?',
      a: 'Premium and Elite Executive members can schedule their 1-on-1 private coaching sessions with their designated Master Coaches via the dashboard calendar, or by speaking directly with our front desk coordinators.'
    },
    {
      q: 'What is your biometrics assessment protocol?',
      a: 'Our science team conducts full body composition analysis, measuring fluid retention indexes, regional body fat distribution, base metabolic indices, and movement kinetic thresholds using our specialized diagnostic equipment.'
    }
  ];

  // --- TESTIMONIALS ---
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      quote: "PrimeFit complete biohacking changed my body completely. In under 12 weeks, I transformed my fat index from 22% to 11.4% with Damon Vance's carbohydrate sequencing splits.",
      author: "Vikram Mehta",
      achievement: "-15kg Fat, Added 6kg Mass",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
    },
    {
      quote: "The environment is completely immersive. Working out under the dark neon cosmic ceilings with highly calibrated weight equipment makes every session feel monumental.",
      author: "Clarissa Santos",
      achievement: "IPF State Strength Competitor",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
    },
    {
      quote: "Sofia Chen's hypoxia and breath conditioning techniques improved my CrossFit WOD durations. I no longer peak too early in compound cardio sessions.",
      author: "Ryan Gallagher",
      achievement: "Amateur MMA Lightweight",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    }
  ];

  return (
    <PageTransition className="bg-zinc-950 text-white selection:bg-cyan-500 selection:text-black min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-black">
        {/* Cinematic Background Image/Glows */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&auto=format&fit=crop&q=80"
            alt="Gym background"
            className="w-full h-full object-cover opacity-35 object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />
          <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-cyan-950/20 rounded-full blur-[160px] pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-purple-950/20 rounded-full blur-[160px] pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 text-center sm:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-8 space-y-8 select-none">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-950/55 to-purple-950/55 border border-cyan-500/20 px-4 py-2 rounded-full"
              >
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="text-xs font-mono text-cyan-300 uppercase tracking-widest">A NEW ERA OF COGNITIVE WELLNESS</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]"
              >
                CINEMATIC <br className="hidden sm:inline" />
                TRAINING. <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                  PEAK INTEGRATION.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-zinc-400 text-lg sm:text-xl max-w-2xl leading-relaxed"
              >
                Unlock your body's hidden potential under world-class coaches. Advanced metabolic diagnostics, luxury facilities, and state-of-the-art strength labs.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4"
              >
                <Link
                  id="hero-cta-plans"
                  to="/membership"
                  className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm rounded-none hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all text-center cursor-pointer font-sans"
                >
                  ACQUIRE ACCESS TIER
                </Link>
                <Link
                  id="hero-cta-classes"
                  to="/programs"
                  className="w-full sm:w-auto px-8 py-4 border border-white/20 bg-white/5 text-white font-bold uppercase tracking-widest text-sm rounded-none hover:bg-white/10 hover:border-white/40 transition-all text-center cursor-pointer font-sans"
                >
                  EXPLORE LAB PROGRAMS
                </Link>
              </motion.div>
            </div>

            {/* Visual Grid Badge right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-4 hidden lg:block"
            >
              <div className="glass-panel p-6 rounded-3xl border border-zinc-800 space-y-6">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-xs text-cyan-400">SESSION DIAGNOSTICS</span>
                  <Award className="w-10 h-10 text-cyan-400 animate-pulse" />
                </div>
                <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900">
                  <span className="text-zinc-500 font-mono text-xxs tracking-widest text-left block uppercase">TODAY'S SPECIALTY</span>
                  <h3 className="text-md font-bold mt-1 text-white">Vinyasa Breath Recovery</h3>
                  <p className="text-xs text-zinc-400 mt-1">Lead by Sofia Chen at 08:00 AM</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-500 uppercase">Biomechanics calibration</span>
                    <span className="text-green-400 font-mono">100%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-cyan-400" />
                  </div>
                </div>
                <Link id="hero-badge-dashboard" to="/login" className="flex items-center justify-between text-xs text-purple-400 hover:text-white transition-colors group">
                  <span>Sign in to reserve scheduling</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="py-12 bg-zinc-950 border-y border-zinc-900 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((st, i) => (
              <div key={i} className="text-center md:text-left space-y-1">
                <p className="text-xxs font-mono text-zinc-500 tracking-widest uppercase">{st.label}</p>
                <h3 className="text-3xl sm:text-4xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
                  <AnimatedCounter value={st.value} target={st.target} />
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US - BENTO GRID */}
      <section className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase text-glow-blue block">THE SANCTUARY ADVANTAGE</span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              SCIENTIFICALLY FORMULATED FOR ABSOLUTE ATHLETIC PERFORMANCE.
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
              We look at human longevity and systemic fitness through clean parameters, combining elite equipment mechanics with high body biometric transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Box 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-panel p-8 rounded-3xl border border-zinc-800 flex flex-col justify-between space-y-8 hover:border-cyan-500/20 transition-all group cursor-pointer"
            >
              <div className="p-4 bg-cyan-950/20 text-cyan-400 border border-cyan-800/20 w-fit rounded-2xl group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-display font-bold text-white">Biometric Diagnostics Labs</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Analyze subcutaneous adipose regional distribution, dynamic muscle indexes, fluid shifts, and respiratory threshold capacities securely on our premium platform.
                </p>
              </div>
            </motion.div>

            {/* Box 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-panel p-8 rounded-3xl border border-zinc-800 flex flex-col justify-between space-y-8 hover:border-purple-500/20 transition-all group cursor-pointer"
            >
              <div className="p-4 bg-purple-950/20 text-purple-400 border border-purple-800/20 w-fit rounded-2xl group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-display font-bold text-white">State-of-the-Art Recovery Lab</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Re-calibrate muscle micro-tears using professional-grade hyperbaric oxygen chambers, cryotherapy grids, cold plunges, and traditional dry dry saunas.
                </p>
              </div>
            </motion.div>

            {/* Box 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-panel p-8 rounded-3xl border border-zinc-800 flex flex-col justify-between space-y-8 hover:border-pink-500/20 transition-all group cursor-pointer"
            >
              <div className="p-4 bg-pink-950/20 text-pink-400 border border-pink-800/20 w-fit rounded-2xl group-hover:scale-110 transition-transform">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-display font-bold text-white">Elite Coaches</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Work 1-on-1 with certified, active professional athletes, nutritional biochemists, and mobility specialists who monitor your active performance.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. FITNESS PROGRAMS PREVIEW */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
            <div className="space-y-3">
              <span className="text-xs font-mono text-purple-400 tracking-widest uppercase block">CURATED DEPARTMENTS</span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">VIP STRENGTH & CONDITIONING LABS</h2>
            </div>
            <Link
              id="home-view-all-programs"
              to="/programs"
              className="mt-4 sm:mt-0 px-5 py-2.5 rounded-full border border-zinc-800 hover:bg-zinc-900 text-xs font-mono text-zinc-300 flex items-center space-x-2 transition-colors cursor-pointer"
            >
              <span>VIEW ALL PROGRAMS</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.slice(0, 3).map((clr) => (
              <div
                key={clr.id}
                className="group relative h-96 rounded-3xl overflow-hidden border border-zinc-900 shadow-lg cursor-pointer"
                onClick={() => navigate('/programs')}
              >
                <img
                  src={clr.image}
                  alt={clr.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <div className="absolute top-4 right-4 bg-zinc-900/90 border border-zinc-800 text-cyan-400 px-3 py-1 rounded-full font-mono text-xxs uppercase">
                  {clr.category}
                </div>
                <div className="absolute bottom-6 left-6 right-6 space-y-3">
                  <span className="text-xxs font-mono text-zinc-400 tracking-wider">LED BY {clr.trainerName.toUpperCase()}</span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">{clr.name}</h3>
                  <div className="flex justify-between items-center text-xs text-zinc-400 pt-2 border-t border-zinc-900">
                    <span className="font-mono">{clr.duration} • {clr.difficulty}</span>
                    <span className="text-cyan-400 font-mono text-xs">{clr.caloriesBurned} Kcal</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE BMI CALCULATOR */}
      <section className="py-24 bg-[#09090b] relative border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Form Left */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center space-x-2 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800 text-cyan-400">
                  <Calculator className="w-4 h-4" />
                  <span className="text-xxs font-mono tracking-widest uppercase">DYNAMIC METABOLISM CALCULATOR</span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                  K Kinetic Calibration Metrics
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Instantly compute your metabolic parameters and target caloric outputs tailored to your personal physical outcomes.
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400 uppercase">Mass (kg)</label>
                    <input
                      id="bmi-weight-input"
                      type="number"
                      required
                      value={weight}
                      onChange={(e) => setWeight(Math.max(1, parseInt(e.target.value) || 0))}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400 uppercase">Height (cm)</label>
                    <input
                      id="bmi-height-input"
                      type="number"
                      required
                      value={height}
                      onChange={(e) => setHeight(Math.max(1, parseInt(e.target.value) || 0))}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase block mb-1">Target Transformation Goal</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Cut', 'Maintain', 'Bulk'].map((g) => (
                      <button
                        id={`bmi-goal-btn-${g.toLowerCase()}`}
                        key={g}
                        type="button"
                        onClick={() => setTargetGoal(g as any)}
                        className={`py-2 rounded-xl border font-mono text-xs transition-all cursor-pointer ${
                          targetGoal === g
                            ? 'bg-cyan-500 text-black border-cyan-400 font-bold'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                        }`}
                      >
                        {g.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  id="bmi-calculate-btn"
                  onClick={calculateBMI}
                  className="w-full py-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-xs tracking-wider transition-all cursor-pointer"
                >
                  CALIBRATE BIOMETRICS
                </button>
              </div>
            </div>

            {/* Result Panel Right */}
            <div className="lg:col-span-6">
              <div className="glass-panel p-8 rounded-3xl border border-zinc-800 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
                
                <h3 className="font-display font-semibold text-white uppercase text-xs tracking-widest border-b border-zinc-950 pb-3">
                  BIOMETRIC EVALUATION ANALYSIS
                </h3>

                {bmiResult ? (
                  <div className="space-y-6">
                    <div className="flex items-baseline justify-between">
                      <span className="text-zinc-500 font-mono text-xs">CALCULATED METRIC INDEX:</span>
                      <span className="text-3xl font-display font-bold text-white">{bmiResult} BMI</span>
                    </div>

                    <div className="p-4 bg-zinc-950/80 rounded-2xl border border-zinc-900 flex justify-between items-center">
                      <span className="text-zinc-400 text-xs font-mono">STATUS:</span>
                      <span className={`text-sm font-semibold font-mono ${bmiColor}`}>{bmiCategory}</span>
                    </div>

                    <div className="p-5 bg-gradient-to-tr from-cyan-950/20 to-purple-950/20 border border-cyan-800/20 rounded-2xl space-y-2">
                      <span className="text-xxs font-mono text-cyan-400 tracking-widest block uppercase">RECOMMENDED TARGET CALORIES</span>
                      <p className="text-2xl font-bold tracking-tight text-white">{recommendedCal} kcal / day</p>
                      <p className="text-xxs text-zinc-500 leading-normal font-mono mb-0">Recommended Protein Target: {weight * 2}g • Active Workout Splits Recommended: 4-5 times / week.</p>
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-3">
                    <span className="text-zinc-500 font-mono text-xs">PROVIDE BIOMETRIC HEIGHT & WEIGHT SPECIFICATIONS ABOVE</span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. MEMBERSHIP TIER PREVIEW */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block">MEMBERSHIP PROGRAMS</span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">ACCESS TIERS DESIGNED FOR GREATNESS</h2>
            <p className="text-zinc-500 text-xs sm:text-sm">Explore our memberships, selection options, and active diagnostic inclusions. Cancel or modify anytime online.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((pl) => {
              const borderGlow = pl.id === 'pro'
                ? 'border-cyan-500/40 shadow-[0_0_30px_rgba(6,182,212,0.1)]'
                : 'border-zinc-850';
              return (
                <div
                  key={pl.id}
                  className={`glass-panel p-6 rounded-3xl border flex flex-col justify-between ${borderGlow} relative overflow-hidden`}
                >
                  {pl.popular && (
                    <div className="absolute top-4 right-4 bg-cyan-400 text-black font-mono font-bold text-xxs tracking-wider px-2.5 py-1 rounded-full uppercase">
                      RECOMMENDED
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-xl font-bold text-white mb-2">{pl.name}</h3>
                    <p className="text-zinc-500 text-xs mb-6 max-w-xs">{pl.shortDesc}</p>
                    <div className="flex items-baseline space-x-2 mb-6">
                      <span className="text-3xl font-display font-semibold text-white">${pl.priceMonthly}</span>
                      <span className="text-zinc-500 text-xs font-mono">/ MO</span>
                    </div>
                    <ul className="space-y-3 border-t border-zinc-900 pt-6 mb-8 text-zinc-300 text-xs">
                      {pl.features.slice(0, 4).map((feat, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    id={`home-plan-btn-${pl.id}`}
                    to="/membership"
                    className="w-full py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-mono text-center text-xs tracking-wider font-bold block transition-all hover:bg-zinc-800"
                  >
                    SELECT PLAN
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS CAROUSEL */}
      <section className="py-24 bg-[#09090b] border-t border-zinc-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-950/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-10 select-none">
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase block">MEMBER SANCTUARY VERDICTS</span>
          
          <div className="relative min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                <p className="font-display text-lg sm:text-2xl font-medium italic text-zinc-200 leading-relaxed">
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <div className="flex flex-col items-center justify-center space-y-1.5 pt-4">
                  <img
                    src={testimonials[activeTestimonial].image}
                    alt={testimonials[activeTestimonial].author}
                    className="w-12 h-12 rounded-full object-cover border border-purple-500"
                  />
                  <h4 className="font-display font-bold text-white leading-none mt-2">{testimonials[activeTestimonial].author}</h4>
                  <span className="text-xxs font-mono text-cyan-400 tracking-widest uppercase">{testimonials[activeTestimonial].achievement}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Carousel */}
          <div className="flex justify-center space-x-2 pt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeTestimonial === i ? 'bg-cyan-400 w-6' : 'bg-zinc-800'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-24 bg-zinc-950 relative border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block">COMPLIANCE PROTOCOLS</span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">FREQUENTLY ASKED QUESTIONS</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => {
              const isOpen = activeFaq === i;
              return (
                <div
                  key={i}
                  className="glass-panel rounded-2xl border border-zinc-900 overflow-hidden transition-colors"
                >
                  <button
                    id={`faq-btn-${i}`}
                    onClick={() => setActiveFaq(isOpen ? null : i)}
                    className="w-full flex justify-between items-center px-6 py-5 text-left bg-zinc-950/20 hover:bg-zinc-900/40 text-sm sm:text-md text-white font-medium focus:outline-none transition-colors cursor-pointer"
                  >
                    <span>{f.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-cyan-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 border-t border-zinc-900 leading-relaxed font-sans bg-zinc-950/10">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM & SOCIAL BANNER SECTION */}
      <section className="py-20 bg-zinc-950 border-t border-zinc-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end">
            <div className="space-y-3">
              <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block">ATHLETE TRANSMISSIONS</span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">#PRIME_PULSATION PROTOCOLS</h2>
            </div>
            <a
              id="home-instagram"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="mt-4 sm:mt-0 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              @PRIME_PULSATION_OFFICIAL
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=80'
            ].map((url, i) => (
              <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden border border-zinc-900 cursor-pointer">
                <img
                  src={url}
                  alt={`insta-${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-3 bg-zinc-950/80 rounded-xl border border-zinc-800 text-xs font-mono text-white flex items-center space-x-1.5 shadow-lg">
                    <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
                    <span>LOCKED</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </PageTransition>
  );
}
