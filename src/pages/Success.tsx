/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, QrCode, ArrowRight, Sparkles, Building } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Success() {
  const [searchParams] = useSearchParams();

  // Retrieve parameters from router search
  const planId = searchParams.get('plan') || 'pro';
  const billingCycle = searchParams.get('billing') || 'monthly';
  const amountPaid = searchParams.get('amount') || '99';

  const ticketInvoice = 'PF-26-' + Math.floor(10000 + Math.random() * 90000);

  // Expiration date math
  const d = new Date();
  const startDay = d.toISOString().split('T')[0];
  if (billingCycle === 'yearly') {
    d.setFullYear(d.getFullYear() + 1);
  } else {
    d.setMonth(d.getMonth() + 1);
  }
  const expiryDay = d.toISOString().split('T')[0];

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden flex items-center justify-center">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-950/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-950/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-md w-full px-4 relative z-10">
        
        {/* VIP Pass Card layout (Cinematic Boarding Pass styling) */}
        <div className="glass-panel rounded-3xl border border-zinc-900 shadow-2xl relative overflow-hidden text-center divide-y divide-zinc-950">
          
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600" />

          {/* Section 1: Congratulatory block */}
          <div className="p-8 space-y-4">
            <div className="mx-auto p-3 bg-cyan-950/20 text-cyan-400 border border-cyan-800/20 w-fit rounded-full">
              <ShieldCheck className="w-8 h-8 text-center animate-bounce" />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-cyan-400 tracking-widest uppercase block flex items-center justify-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>LINK SECURED SUCCESSFULLY</span>
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-none">
                ACCESS TIER CONFIRMED
              </h2>
              <p className="text-zinc-500 text-xs font-sans">
                Welcome to PrimeFit Club. Your physical credentials have been fully synchronized.
              </p>
            </div>
          </div>

          {/* Section 2: Biometrics QR entry key */}
          <div className="p-8 bg-zinc-950/20 space-y-4">
            
            {/* Custom stylized futuristic QR code box */}
            <div className="mx-auto w-40 h-40 bg-zinc-900/60 border border-zinc-850 p-4 rounded-2xl flex items-center justify-center relative shadow-lg">
              {/* Outer decorative retro crosshairs */}
              <div className="absolute top-1 left-1 w-3.5 h-3.5 border-t border-l border-cyan-400" />
              <div className="absolute top-1 right-1 w-3.5 h-3.5 border-t border-r border-cyan-400" />
              <div className="absolute bottom-1 left-1 w-3.5 h-3.5 border-b border-l border-cyan-400" />
              <div className="absolute bottom-1 right-1 w-3.5 h-3.5 border-b border-r border-cyan-400" />

              <QrCode className="w-full h-full text-white animate-pulse" />
            </div>

            <div className="space-y-1">
              <span className="text-xxs font-mono text-zinc-650 tracking-wider block uppercase">BIOMETRICS PASS ID DOOR KEY</span>
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase">{ticketInvoice}</span>
            </div>
          </div>

          {/* Section 3: Summary details */}
          <div className="p-6 font-mono text-xs text-zinc-500 space-y-3.5 text-left bg-zinc-950/40">
            <div className="flex justify-between">
              <span>ACCESS TIER:</span>
              <span className="text-white font-bold uppercase">{planId} MEMBERSHIP</span>
            </div>
            <div className="flex justify-between border-t border-zinc-950 pt-3">
              <span>TRANSACTION CHARGE:</span>
              <span className="text-cyan-400 font-bold">${amountPaid}.00 USD</span>
            </div>
            <div className="flex justify-between border-t border-zinc-950 pt-3">
              <span>START TIME:</span>
              <span className="text-zinc-300 font-bold">{startDay}</span>
            </div>
            <div className="flex justify-between border-t border-zinc-950 pt-3">
              <span>EXPIRATION TIME:</span>
              <span className="text-zinc-300 font-bold">{expiryDay}</span>
            </div>
          </div>

          {/* Section 4: Action check dashboard */}
          <div className="p-6">
            <Link
              id="success-dashboard-redirect"
              to="/dashboard"
              className="w-full py-3.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-colors block text-center flex items-center justify-center space-x-1 cursor-pointer"
            >
              <span>ENTER MEMBER PORTAL</span>
              <ArrowRight className="w-4 h-4 ml-1 shrink-0 text-cyan-400" />
            </Link>
          </div>

        </div>

        {/* Advisory message info */}
        <div className="mt-6 flex justify-center items-center space-x-2 text-[10px] text-zinc-650 font-mono">
          <Building className="w-3.5 h-3.5 shrink-0" />
          <span>Present entry QR barcode at front desk check-in sensors.</span>
        </div>

      </div>
    </PageTransition>
  );
}
