/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import PageTransition from '../components/PageTransition';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import {
  Bell,
  LogOut,
  Calendar,
  CreditCard,
  Goal,
  Dumbbell,
  Sliders,
  Settings,
  CircleCheck,
  Percent,
  Trash2,
  Sparkles,
  Award
} from 'lucide-react';

export default function Dashboard() {
  const {
    user,
    workoutLogs,
    payments,
    notifications,
    classes,
    bookedClassIds,
    updateProfile,
    cancelBookedClass,
    cancelMembership,
    clearNotification,
    markNotificationsAsRead,
    showToast,
    logout
  } = useApp();

  const navigate = useNavigate();

  // Settings & Profile Editing
  const [editingSettings, setEditingSettings] = useState(false);
  const [goalName, setGoalName] = useState(user?.workoutGoal || '');
  const [weightMetric, setWeightMetric] = useState(user?.weight || 75);
  const [heightMetric, setHeightMetric] = useState(user?.height || 180);
  const [targetKcal, setTargetKcal] = useState(user?.targetCalories || 2500);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      workoutGoal: goalName,
      weight: weightMetric,
      height: heightMetric,
      targetCalories: targetKcal
    });
    setEditingSettings(false);
  };

  if (!user) {
    return (
      <PageTransition>
        <div className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none flex flex-col items-center justify-center p-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wider">PROFILE DE-INITIALIZED</h2>
          <p className="text-zinc-500 text-xs mt-2 text-center max-w-xs leading-relaxed">Please sign in to access your cellular biometrics performance portal.</p>
          <Link
            id="dashboard-signin-redirect"
            to="/login"
            className="mt-6 px-6 py-3 rounded-none bg-white text-black font-mono text-xs font-bold tracking-widest uppercase hover:bg-cyan-400 transition-all cursor-pointer"
          >
            Sign In portal
          </Link>
        </div>
      </PageTransition>
    );
  }

  // Map Upcoming Booked sessions details
  const bookedClassesList = classes.filter((c) => bookedClassIds.includes(c.id));

  // Calendar cells attendance data simulation
  const calendarCells = [
    { day: '15', active: true }, { day: '16', active: true }, { day: '17', active: false },
    { day: '18', active: true }, { day: '19', active: false }, { day: '20', active: true },
    { day: '21', active: false }, { day: '22', active: false }, { day: '23', active: true },
    { day: '24', active: true }, { day: '25', active: true }, { day: '26', active: true },
    { day: '27', active: false }, { day: '28', active: true }, { day: '29', active: false },
    { day: '30', active: true }, { day: '31', active: true }
  ];

  // Map Recharts formatting data
  const chartData = workoutLogs.map((log) => ({
    name: log.date.split('-')[2], // get day
    calories: log.calories,
    duration: log.duration
  }));

  const activePlanGlow = user.membershipPlanId === 'elite'
    ? 'text-purple-400 border-purple-500/20 bg-[#050505] rounded-none'
    : user.membershipPlanId === 'pro'
    ? 'text-cyan-400 border-cyan-500/20 bg-[#050505] rounded-none'
    : 'text-zinc-400 border-white/10 bg-[#050505]/40 rounded-none';

  return (
    <PageTransition className="bg-zinc-950 text-white min-h-screen pt-32 pb-24 font-sans select-none relative overflow-hidden">
      {/* Background glow pools */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan-950/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-purple-950/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Intro greeting bar */}
        <div className="flex flex-col md:flex-row justify-between items-center sm:items-start gap-6 border-b border-white/5 pb-8">
          <div className="flex items-center space-x-4 text-center md:text-left">
            <img src={user.avatar} alt="member avatar" className="w-16 h-16 rounded-none object-cover border border-white/10" />
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-cyan-400 tracking-widest uppercase block flex items-center justify-center md:justify-start space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SECURED BIOMETRIC PROFILE ACTIVE</span>
              </span>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight leading-none uppercase">{user.name}</h1>
              <p className="text-zinc-500 text-xs sm:text-sm font-sans">{user.email} • Joined PrimeFit {user.joinedDate}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="dashboard-settings-btn"
              onClick={() => setEditingSettings(!editingSettings)}
              className="px-5 py-2.5 rounded-none bg-[#050505] hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 flex items-center space-x-1.5 cursor-pointer uppercase tracking-widest font-bold transition-all"
            >
              <Settings className="w-4 h-4 text-cyan-400" />
              <span>EDIT METRICS</span>
            </button>
            <button
              id="dashboard-logout-btn"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="p-2.5 rounded-none bg-[#050505] hover:bg-rose-950/20 border border-white/5 text-rose-400 cursor-pointer transition-all"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Inline settings editor panel */}
        <AnimatePresence>
          {editingSettings && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <form onSubmit={handleSaveSettings} className="glass-panel p-6 rounded-none border border-white/10 space-y-6 text-left max-w-2xl mx-auto font-sans bg-[#050505]">
                <h3 className="font-display font-medium text-white text-sm tracking-widest uppercase border-b border-white/5 pb-2">
                  CALIBRATE TARGET METRICS
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xxs font-mono text-zinc-400 uppercase tracking-widest">TRANSFORMATION FOCUS GOAL</label>
                    <input
                      id="dashboard-goal-input"
                      type="text"
                      required
                      value={goalName}
                      onChange={(e) => setGoalName(e.target.value)}
                      className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xxs font-mono text-zinc-400 uppercase tracking-widest">CALORIC EXPAND CAP (kcal)</label>
                    <input
                      id="dashboard-kcal-input"
                      type="number"
                      required
                      value={targetKcal}
                      onChange={(e) => setTargetKcal(parseInt(e.target.value) || 2000)}
                      className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xxs font-mono text-zinc-400 uppercase tracking-widest">Mass Metrics (kg)</label>
                    <input
                      id="dashboard-weight-input"
                      type="number"
                      required
                      value={weightMetric}
                      onChange={(e) => setWeightMetric(parseInt(e.target.value) || 75)}
                      className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xxs font-mono text-zinc-400 uppercase tracking-widest">Height Metrics (cm)</label>
                    <input
                      id="dashboard-height-input"
                      type="number"
                      required
                      value={heightMetric}
                      onChange={(e) => setHeightMetric(parseInt(e.target.value) || 180)}
                      className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex space-x-3 pt-2">
                  <button
                    id="dashboard-save-settings-btn"
                    type="submit"
                    className="px-5 py-2.5 rounded-none bg-white text-black font-mono text-xs font-bold uppercase hover:bg-cyan-400 transition-all cursor-pointer"
                  >
                    SAVE CALIBRATION
                  </button>
                  <button
                    id="dashboard-cancel-settings-btn"
                    type="button"
                    onClick={() => setEditingSettings(false)}
                    className="px-5 py-2.5 rounded-none bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-mono text-zinc-400 transition-colors cursor-pointer uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* GRID STRUCTURE: BENTO COMPARTMENTS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COMPARTMENT 1: Stats & Diagnostic metrics Left (Total width 8 cols on desktop) */}
          <div className="lg:col-span-8 space-y-8">
                       {/* Quick Metrics numbers row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
              {[
                { label: 'CALORIES TARGET', val: `${user.targetCalories} kcal`, icon: Sliders, color: 'text-cyan-400' },
                { label: 'FAT INDEX WEIGHT', val: `${user.weight} kg`, icon: Dumbbell, color: 'text-purple-400' },
                { label: 'HEIGHT SPECIFICATION', val: `${user.height} cm`, icon: Sliders, color: 'text-pink-400' },
                { label: 'ACTIVE SYSTEM GOAL', val: user.workoutGoal, icon: Goal, color: 'text-zinc-250' }
              ].map((m, i) => {
                const IconEl = m.icon;
                return (
                  <div key={i} className="glass-panel p-5 rounded-none border border-white/10 bg-[#050505]/40 flex flex-col justify-between h-28">
                    <span className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase block">{m.label}</span>
                    <p className={`text-sm sm:text-base font-display font-bold leading-tight truncate uppercase ${m.color}`}>{m.val}</p>
                  </div>
                );
              })}
            </div>

            {/* Recharts Analytics details */}
            <div className="glass-panel p-6 rounded-none border border-white/10 bg-[#050505]/40 text-left space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">CELLULAR ATP BURNOUT LAB</span>
                  <h3 className="font-display font-medium text-white text-md uppercase tracking-wider">METABOLIC EXPENDITURE INDEX (DAILY CODES)</h3>
                </div>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-none text-xxs font-mono text-zinc-400">ACTIVE LOGS: {chartData.length}</span>
              </div>

              {/* Recharts Area Chart */}
              <div className="h-64 sm:h-80 w-full pt-4 font-mono text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -22, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1c1c1f" />
                    <XAxis dataKey="name" stroke="#52525b" />
                    <YAxis stroke="#52525b" />
                    <Tooltip contentStyle={{ backgroundColor: '#050505', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '0px' }} />
                    <Area type="monotone" dataKey="calories" stroke="#06b6d4" strokeWidth={1.5} fillOpacity={1} fill="url(#colorCalories)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Upcoming booked classes schedule */}
            <div className="glass-panel p-6 rounded-none border border-white/10 bg-[#050505]/40 text-left space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block">RESERVED STATIONS</span>
                  <h3 className="font-display font-medium text-white text-md uppercase">UPCOMING VIP RESERVATIONS</h3>
                </div>
                <Link
                  id="dashboard-schedule-more"
                  to="/programs"
                  className="px-3.5 py-1.5 rounded-none bg-white text-black hover:bg-cyan-400 font-bold hover:text-black border border-white text-xxs font-mono transition-colors uppercase tracking-widest cursor-pointer"
                >
                  Schedule more
                </Link>
              </div>

              {bookedClassesList.length > 0 ? (
                <div className="space-y-3 font-sans">
                  {bookedClassesList.map((bk) => (
                    <div
                      key={bk.id}
                      className="p-4 bg-[#050505] border border-white/10 rounded-none flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">{bk.category} • LED BY {bk.trainerName}</span>
                        <h4 className="font-display font-bold text-sm text-white leading-normal uppercase">{bk.name}</h4>
                        <span className="text-xxs font-mono text-zinc-550 block">{bk.day} at {bk.time} (Duration: {bk.duration})</span>
                      </div>
                      <button
                        id={`dashboard-cancel-class-${bk.id}`}
                        onClick={() => cancelBookedClass(bk.id)}
                        className="px-3.5 py-2 rounded-none bg-white/5 hover:bg-rose-950/10 border border-white/10 hover:border-rose-500 hover:text-rose-400 text-[10px] font-mono text-zinc-400 cursor-pointer transition-colors uppercase tracking-wider font-semibold"
                      >
                        RECYCLE SLOT
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center border border-dashed border-white/5 rounded-none space-y-1">
                  <span className="text-zinc-600 font-mono text-xs block">NO ACTIVE SLOT PRE-BOOKINGS IN YOUR DIRECTORY</span>
                  <Link to="/programs" className="text-xxs font-mono text-cyan-400 hover:text-white uppercase tracking-wider">Go book training sessions</Link>
                </div>
              )}
            </div>

          </div>

          {/* COMPARTMENT 2: Right Sticky Sidebar operations (width 4 cols on desktop) */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24 text-left">
                     {/* Active Membership Status card */}
            <div className={`p-6 rounded-none border ${activePlanGlow} space-y-4`}>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 block">MEMBERSHIP SECURITY TIERS</span>
                  <h4 className="font-display font-medium text-white text-md uppercase">
                    {user.membershipPlanId ? `${user.membershipPlanId} Tier access` : 'INACTIVE FLOORS STATUS'}
                  </h4>
                </div>
                <span className="p-2 bg-[#050505] border border-white/10 rounded-none text-cyan-400">
                  <CreditCard className="w-4 h-4 animate-pulse" />
                </span>
              </div>

              <div className="py-2 space-y-1">
                {user.membershipStatus === 'active' ? (
                  <>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-zinc-[550]">STATUS:</span>
                      <span className="text-emerald-400 font-bold uppercase flex items-center space-x-1">
                        <CircleCheck className="w-3.5 h-3.5" />
                        <span>ACTIVE INJECT</span>
                      </span>
                    </div>
                    <div className="flex justify-between text-xs font-mono pt-1.5">
                      <span className="text-zinc-[550]">RENEWAL TIME:</span>
                      <span className="text-zinc-300 font-bold">{user.membershipExpires}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-zinc-[550] font-bold">STATUS:</span>
                      <span className="text-rose-400 font-bold uppercase">UNENROLLED</span>
                    </div>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">Upgrade your portfolio metrics to reserve master physical platforms.</p>
                  </>
                )}
              </div>

              <div className="border-t border-white/5 pt-4 flex gap-2">
                {user.membershipStatus === 'active' ? (
                  <>
                    <Link
                      id="dashboard-upgrade-link"
                      to="/membership"
                      className="flex-1 text-center py-2.5 rounded-none bg-white text-black font-bold font-mono text-[10px] tracking-widest transition-all uppercase hover:bg-cyan-400 cursor-pointer"
                    >
                      SWITCH TIERS
                    </Link>
                    <button
                      id="dashboard-cancel-membership"
                      onClick={cancelMembership}
                      className="px-3 py-2.5 rounded-none bg-white/5 hover:bg-rose-950/10 border border-white/10 hover:border-rose-900 text-rose-400 font-mono text-[10px] transition-colors cursor-pointer uppercase tracking-wider"
                    >
                      CANCEL
                    </button>
                  </>
                ) : (
                  <Link
                    id="dashboard-upgrade-new-link"
                    to="/membership"
                    className="w-full text-center py-2.5 rounded-none bg-white text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-cyan-400 cursor-pointer transition-all block"
                  >
                    SELECT PLAN
                  </Link>
                )}
              </div>
            </div>

            {/* Attendance tracking metrics */}
            <div className="glass-panel p-6 rounded-none border border-white/10 bg-[#050505]/40 space-y-4">
              <span className="text-[10px] font-mono text-pink-500 uppercase tracking-widest block">ATTENDANCE CHECK-INS</span>
              <h4 className="font-display font-medium text-white text-md border-b border-white/5 pb-2 uppercase tracking-wider">MAY BIO-CYCLES CHECKINS</h4>
              
              <div className="grid grid-cols-6 gap-2">
                {calendarCells.map((cell, idx) => (
                  <div
                    key={idx}
                    className={`aspect-square rounded-none border text-center flex items-center justify-center font-mono text-xs ${
                      cell.active
                        ? 'bg-cyan-950/20 text-cyan-400 border-cyan-400/20 font-bold'
                        : 'bg-white/5 text-zinc-600 border-white/5'
                    }`}
                  >
                    {cell.day}
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-zinc-500 font-mono leading-normal mb-0">Total check-in metrics: 13 days of fitness logs completed.</p>
            </div>

            {/* Notifications panel with clean metrics */}
            <div className="glass-panel p-6 rounded-none border border-white/10 bg-[#050505]/40 space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">TRANSMISSION LOGS</span>
                <button
                  id="dashboard-mark-read"
                  onClick={markNotificationsAsRead}
                  className="text-[10px] font-mono text-purple-400 hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
                >
                  MARK ALL READ
                </button>
              </div>

              {notifications.length > 0 ? (
                <div className="space-y-3 font-sans max-h-56 overflow-y-auto pr-1">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-3 rounded-none border flex items-start gap-2.5 relative transition-colors ${
                        notif.read
                          ? 'bg-white/5 border-white/5 text-zinc-400'
                          : 'bg-[#050505] border-cyan-500/10 text-zinc-100'
                      }`}
                    >
                      <Bell className="w-3.5 h-3.5 shrink-0 mt-0.5 text-cyan-400" />
                      <div className="flex-1 space-y-0.5 text-xs text-left">
                        <div className="flex justify-between">
                          <h5 className="font-semibold text-[11px] text-zinc-200 uppercase">{notif.title}</h5>
                          <span className="font-mono text-[9px] text-zinc-650">{notif.time}</span>
                        </div>
                        <p className="text-[10px] text-zinc-400 leading-normal font-sans">{notif.message}</p>
                      </div>
                      <button
                        id={`dashboard-clear-notif-${notif.id}`}
                        onClick={() => clearNotification(notif.id)}
                        className="p-1 rounded-none text-zinc-600 hover:text-white transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-zinc-600 font-mono text-[10px] uppercase">
                  ALL INBOX SIGNALS CLEANED
                </div>
              )}
            </div>

            {/* Past Invoice Transactions History */}
            <div className="glass-panel p-6 rounded-none border border-white/10 bg-[#050505]/40 space-y-4">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">FINANCIAL STATEMENTS</span>
              <h4 className="font-display font-medium text-white text-md border-b border-white/5 pb-2 uppercase tracking-wider">BILLING STATEMENTS</h4>
              
              <div className="space-y-2 font-mono text-[11px]">
                {payments.slice(0, 3).map((p) => (
                  <div key={p.id} className="flex justify-between items-center py-2 border-b border-white/5 last:border-b-0 text-left">
                    <div className="space-y-0.5">
                      <span className="font-bold text-zinc-300 block max-w-[200px] truncate uppercase">{p.planName}</span>
                      <span className="text-[10px] text-zinc-[550]">{p.date} • {p.invoiceNumber}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-cyan-400 font-bold block">${p.amount}</span>
                      <span className="text-[9px] text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 px-1.5 py-0.5 rounded-none font-bold">PAID</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </PageTransition>
  );
}
