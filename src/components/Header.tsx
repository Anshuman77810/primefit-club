/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Dumbbell, User, LogOut, Bell, LayoutDashboard } from 'lucide-react';

export default function Header() {
  const { user, logout, notifications } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Membership', path: '/membership' },
    { name: 'Programs', path: '/programs' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <Link id="header-logo" to="/" className="flex items-center space-x-2.5 group">
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center transition-all duration-350 group-hover:rotate-45 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <div className="w-4 h-4 border-2 border-white rotate-45"></div>
            </div>
            <span className="font-display text-xl font-black tracking-tighter uppercase italic text-white">
              PrimeFit<span className="text-cyan-400">Club</span>
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  id={`nav-link-${link.name.toLowerCase()}`}
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-2 font-display text-sm font-semibold tracking-wide transition-all ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-[-15px] left-4 right-4 h-0.5 bg-cyan-400"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Call to Actions & Profile dropdown */}
          <div className="hidden sm:flex items-center space-x-4 font-sans">
            {user ? (
              <div className="relative">
                <button
                  id="user-menu-btn"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  onBlur={() => setTimeout(() => setUserDropdownOpen(false), 200)}
                  className="flex items-center space-x-3.5 pl-3 pr-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer focus:outline-none"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border border-cyan-400/50 object-cover"
                  />
                  <div className="text-left">
                    <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider leading-none mb-0.5">
                      {user.membershipPlanId ? user.membershipPlanId.toUpperCase() : 'FREE'}
                    </p>
                    <p className="text-sm text-zinc-100 font-display font-semibold leading-none max-w-[100px] truncate">{user.name}</p>
                  </div>
                </button>

                {/* Dropdown Box */}
                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 rounded-3xl glass-panel-heavy p-2 shadow-[0_10px_25px_rgba(0,0,0,0.5)] border border-white/10 focus:outline-none"
                    >
                      <div className="px-3 py-3 border-b border-white/5">
                        <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase block font-semibold">ACTIVE ACCESS</span>
                        <h4 className="text-sm font-semibold text-white truncate">{user.name}</h4>
                        <span className="text-xs text-white/50 truncate block">{user.email}</span>
                      </div>
                      <div className="py-1">
                        <Link
                          id="dropdown-dashboard-btn"
                          to="/dashboard"
                          className="flex items-center space-x-2 px-3 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-cyan-405" />
                          <span>Member Dashboard</span>
                        </Link>
                        {user.membershipPlanId && (
                          <div className="mx-3 my-1 px-2.5 py-1.5 bg-cyan-400/10 rounded-xl border border-cyan-400/20 text-center">
                            <span className="text-[10px] font-mono text-cyan-400 block tracking-widest uppercase font-semibold">Tiers: {user.membershipPlanId}</span>
                          </div>
                        )}
                      </div>
                      <div className="border-t border-white/5 pt-1">
                        <button
                          id="dropdown-logout-btn"
                          onClick={logout}
                          className="w-full flex items-center space-x-2 px-3 py-2.5 text-sm text-rose-400 hover:text-white hover:bg-rose-500/10 rounded-xl transition-all cursor-pointer text-left font-bold"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  id="header-login-btn"
                  to="/login"
                  className="text-sm text-white/60 hover:text-white font-semibold px-4 py-2 transition-all"
                >
                  Sign In
                </Link>
                <Link
                  id="header-signup-btn"
                  to="/signup"
                  className="px-6 py-3 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all flex items-center justify-center font-sans"
                >
                  Join Club
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger trigger */}
          <div className="flex lg:hidden items-center space-x-3">
            {user && (
              <Link id="mobile-badge-dashboard" to="/dashboard" className="p-2 border border-zinc-800 bg-zinc-900 text-cyan-400 rounded-full">
                <User className="w-4 h-4" />
              </Link>
            )}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white rounded-full focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden glass-panel-heavy border-t border-zinc-900 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {links.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    id={`mobile-nav-link-${link.name.toLowerCase()}`}
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl font-display text-md tracking-wide transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-950/20 to-purple-950/20 border-l-2 border-cyan-400 text-cyan-400 font-bold'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              {/* Login states for drawer */}
              <div className="pt-4 border-t border-zinc-900 space-y-3">
                {user ? (
                  <>
                    <Link
                      id="mobile-drawer-dashboard"
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center space-x-3 px-4 py-3.5 bg-zinc-900 border border-zinc-800 rounded-xl"
                    >
                      <img src={user.avatar} alt="user avatar" className="w-9 h-9 rounded-full object-cover border border-cyan-500/50" />
                      <div>
                        <p className="text-sm font-semibold text-white leading-none">{user.name}</p>
                        <p className="text-xs text-zinc-500 mt-1">{user.email}</p>
                      </div>
                    </Link>
                    <button
                      id="mobile-drawer-logout"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        logout();
                      }}
                      className="w-full text-center py-3 rounded-xl bg-zinc-900 hover:bg-rose-950/10 border border-zinc-800 text-rose-400 transition-all font-display text-sm cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-3 px-2">
                    <Link
                      id="mobile-drawer-signin"
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-center py-3 rounded-xl border border-zinc-800 text-white hover:bg-zinc-900 transition-all text-sm font-medium"
                    >
                      Sign In
                    </Link>
                    <Link
                      id="mobile-drawer-join"
                      to="/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-center py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-display font-medium text-sm transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                    >
                      Join Club
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
