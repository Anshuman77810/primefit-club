/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertTriangle, AlertCircle, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let bgClass = 'bg-zinc-900 border-zinc-800 text-zinc-100';
          let Icon = AlertCircle;
          let iconColor = 'text-cyan-400';
          let progressBg = 'bg-cyan-500';

          if (toast.type === 'success') {
            bgClass = 'bg-zinc-950/95 border-emerald-950 text-zinc-100 shadow-[0_0_20px_rgba(16,185,129,0.1)]';
            Icon = CheckCircle2;
            iconColor = 'text-emerald-400';
            progressBg = 'bg-gradient-to-r from-emerald-500 to-teal-500';
          } else if (toast.type === 'error') {
            bgClass = 'bg-zinc-950/95 border-rose-950 text-zinc-100 shadow-[0_0_20px_rgba(244,63,94,0.1)]';
            Icon = AlertTriangle;
            iconColor = 'text-rose-400';
            progressBg = 'bg-gradient-to-r from-rose-500 to-pink-500';
          }

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
              className={`pointer-events-auto relative p-4 rounded-2xl glass-panel-heavy border flex items-start gap-3 shadow-xl overflow-hidden ${bgClass}`}
            >
              {/* Vertical accent colored glow */}
              <div className={`shrink-0 mt-0.5 ${iconColor}`}>
                <Icon className="w-5 h-5" />
              </div>

              {/* Toast body text */}
              <div className="flex-1 text-sm font-sans">
                <p className="leading-relaxed text-zinc-200">{toast.message}</p>
              </div>

              {/* Dismiss button */}
              <button
                onClick={() => dismissToast(toast.id)}
                className="shrink-0 p-1 rounded-lg text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Self destruct ticking line */}
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 4, ease: 'linear' }}
                className={`absolute bottom-0 left-0 h-0.5 ${progressBg}`}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
