/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { ShieldAlert, Check, HelpCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Membership() {
  const { plans, showToast } = useApp();
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handleSelectPlan = (planId: string) => {
    navigate(`/checkout?plan=${planId}&billing=${billingCycle}`);
    showToast(`Order details locked. Proceeding to Secure Checkout.`, 'info');
  };

  const comparisonFeatures = [
    { name: 'State-of-the-art Gym Floor Access', basic: true, pro: true, elite: true },
    { name: 'Locker Chambers & Infrared Saunas', basic: true, pro: true, elite: true },
    { name: 'Complimentary Towels & Fluids', basic: false, pro: true, elite: true },
    { name: 'Unlimited Metabolic Diagnostics', basic: false, pro: 'Monthly', elite: 'Unlimited' },
    { name: 'Unlimited Group Fitness WOD classes', basic: false, pro: true, elite: true },
    { name: 'Hyperbaric Chamber VIP Access', basic: false, pro: false, elite: true },
    { name: '1-on-1 Private Elite Coaches', basic: false, pro: false, elite: '2 sessions/wk' },
    { name: '24/7 Dedicated Concierge Hotline', basic: false, pro: false, elite: true },
  ];

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden">
      {/* Background glow pools */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-950/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-purple-950/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        
        {/* Pitch text */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block text-glow-blue">MEMBERSHIPS AVAILABLE</span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            INVEST IN YOUR LEGEN-DARY BODY VESSEL.
          </h1>
          <p className="text-zinc-500 text-sm sm:text-md leading-relaxed mx-auto max-w-2xl">
            Choose your level of athletic support. Select from basic conditioning to full bio-hacking metabolic optimization. Cancel or switch subscription structures anytime.
          </p>

          {/* Toggle button Monthly/Yearly */}
          <div className="inline-flex items-center p-1 bg-white/5 border border-white/10 rounded-none font-sans">
            <button
              id="billing-cycle-toggle-monthly"
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2.5 rounded-none font-mono text-xs font-bold tracking-wider transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-white text-black shadow-lg font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              MONTHLY SUBSCRIPTION
            </button>
            <button
              id="billing-cycle-toggle-yearly"
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2.5 rounded-none font-mono text-xs font-bold tracking-wider transition-all relative flex items-center space-x-2 cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-white text-black shadow-lg font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>ANNUAL SEQUENCE</span>
              <span className="px-2 py-0.5 whitespace-nowrap overflow-hidden text-[9px] bg-cyan-400 text-black font-bold uppercase tracking-wider rounded-none">
                SAVE 15%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((pl) => {
            const isPro = pl.id === 'pro';
            const price = billingCycle === 'monthly' ? pl.priceMonthly : pl.priceYearly;
            const periodStr = billingCycle === 'monthly' ? 'month' : 'year';

            return (
              <div
                key={pl.id}
                className={`glass-panel p-8 rounded-3xl border flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                  isPro ? 'border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/10 scale-102' : 'border-zinc-900 hover:border-zinc-800'
                }`}
              >
                {pl.badgeText && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-mono font-bold text-xxs tracking-wider px-3 py-1 rounded-full uppercase">
                    {pl.badgeText}
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <span className="text-xxs font-mono text-zinc-500 uppercase tracking-widest block">ACCESS TIER</span>
                    <h3 className="font-display text-2xl font-bold text-white mt-1">{pl.name}</h3>
                  </div>

                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">{pl.shortDesc}</p>

                  <div className="flex items-baseline space-x-2">
                    <span className="text-4xl sm:text-5xl font-display font-bold text-white">${price}</span>
                    <span className="text-zinc-500 text-xs font-mono uppercase">/ {periodStr}</span>
                  </div>

                  <div className="space-y-3.5 border-t border-zinc-900 pt-6">
                    <span className="text-xxs font-mono text-cyan-400 uppercase tracking-widest block">KEY INCLUSIONS</span>
                    <ul className="space-y-3 font-sans text-xs text-zinc-300">
                      {pl.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                  <button
                    id={`membership-purchase-btn-${pl.id}`}
                    onClick={() => handleSelectPlan(pl.id)}
                    className="w-full py-4 rounded-none bg-white font-mono text-xs tracking-widest uppercase font-bold text-black cursor-pointer transition-all hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                  >
                    ACQUIRE {pl.id.toUpperCase()} STATUS
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Matrix Compare Table */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono text-purple-400 tracking-widest uppercase block mb-2">DYNAMIC CATALOG COMPARE</span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white">BENEFITS COVERAGE CHART</h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-zinc-900">
            <table className="w-full text-left font-sans text-sm border-collapse min-w-[600px] overflow-hidden bg-zinc-950/40">
              <thead>
                <tr className="border-b border-zinc-900 bg-zinc-900/30">
                  <th className="p-5 font-display text-xs text-zinc-400 font-bold uppercase tracking-widest">TIER MEMBERSHIP BENEFITS</th>
                  <th className="p-5 font-display text-xs text-zinc-400 font-bold uppercase tracking-widest text-center">STANDARD</th>
                  <th className="p-5 font-display text-xs text-zinc-400 font-bold uppercase tracking-widest text-center text-cyan-400">VIP PERFORMANCE</th>
                  <th className="p-5 font-display text-xs text-zinc-400 font-bold uppercase tracking-widest text-center text-purple-400">ELITE EXECUTIVE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-950/60 font-mono text-xs">
                {comparisonFeatures.map((feat, i) => (
                  <tr key={i} className="hover:bg-zinc-900/10">
                    <td className="p-5 text-zinc-300 font-sans">{feat.name}</td>
                    
                    {/* Basic cell */}
                    <td className="p-5 text-center">
                      {typeof feat.basic === 'boolean' ? (
                        feat.basic ? <Check className="w-4 h-4 text-zinc-500 mx-auto" /> : <span className="text-zinc-700">-</span>
                      ) : (
                        <span className="text-zinc-400 font-bold">{feat.basic}</span>
                      )}
                    </td>

                    {/* Pro cell */}
                    <td className="p-5 text-center bg-cyan-950/5">
                      {typeof feat.pro === 'boolean' ? (
                        feat.pro ? <Check className="w-4 h-4 text-cyan-400 mx-auto" /> : <span className="text-zinc-800">-</span>
                      ) : (
                        <span className="text-cyan-400 font-bold">{feat.pro}</span>
                      )}
                    </td>

                    {/* Elite cell */}
                    <td className="p-5 text-center bg-purple-950/5">
                      {typeof feat.elite === 'boolean' ? (
                        feat.elite ? <Check className="w-4 h-4 text-purple-400 mx-auto" /> : <span className="text-zinc-800">-</span>
                      ) : (
                        <span className="text-purple-400 font-bold">{feat.elite}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* VIP compliance text */}
        <div className="p-6 bg-zinc-900/30 border border-zinc-900 rounded-2xl flex items-start space-x-3 text-xs text-zinc-500 leading-relaxed max-w-2xl mx-auto">
          <ShieldAlert className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
          <p className="font-mono">
            Compliance Note: For client bio-safety, metabolic Diagnostics, cold plunges, and hyperbaric procedures require pre-booking evaluation buffers. Full biometric data is safeguarded inside local secure containers.
          </p>
        </div>

      </div>
    </PageTransition>
  );
}
