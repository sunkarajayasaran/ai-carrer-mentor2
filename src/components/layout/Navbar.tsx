import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Sun, Moon, Bell, Search, User, LogOut, ChevronDown, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { user, theme, toggleTheme, isAuthenticated, setIsAuthenticated, setActiveTab } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-900/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { setActiveTab('dashboard'); navigate('/dashboard'); }}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent">
              CareerPulse <span className="text-indigo-400 font-medium text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20">AI</span>
            </span>
            <p className="text-[10px] text-slate-400 tracking-wider uppercase font-semibold">AI Career Mentor</p>
          </div>
        </div>

        {/* Global Search & Quick Actions */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search skills, roles, interview prep, or AI prompts..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Right Nav Actions */}
        <div className="flex items-center space-x-3">
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-400" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-800 transition-all relative"
            >
              <Bell className="w-5 h-5 text-slate-300" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-700">
                  <h4 className="font-semibold text-sm text-slate-100">Notifications</h4>
                  <span className="text-xs text-indigo-400 font-medium cursor-pointer">Mark all read</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 text-xs p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-slate-200">Resume Analysis Complete</p>
                      <p className="text-slate-400 text-[11px]">Your ATS score improved to 84%!</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 text-xs p-2 rounded-lg bg-slate-700/40">
                    <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-slate-200">Interview Tip</p>
                      <p className="text-slate-400 text-[11px]">Anthropic system design prep step updated.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Account Menu / Auth State */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-3 p-1.5 rounded-xl border border-slate-700/80 bg-slate-800/80 hover:border-indigo-500/50 transition-all"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-lg object-cover ring-2 ring-indigo-500/40"
                />
                <div className="hidden lg:block text-left text-xs">
                  <p className="font-semibold text-slate-200">{user.name}</p>
                  <p className="text-[10px] text-indigo-400">{user.targetRole}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-3 w-56 rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl p-2 z-50">
                  <div className="p-3 border-b border-slate-700/80 mb-1">
                    <p className="font-semibold text-sm text-slate-100">{user.name}</p>
                    <p className="text-xs text-slate-400 truncate">{user.email}</p>
                  </div>
                  <button
                    onClick={() => { setActiveTab('settings'); navigate('/settings'); setShowUserMenu(false); }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-slate-700/60 hover:text-white rounded-lg flex items-center space-x-2"
                  >
                    <User className="w-4 h-4 text-indigo-400" />
                    <span>Profile & Settings</span>
                  </button>
                  <button
                    onClick={() => { setIsAuthenticated(false); navigate('/auth'); setShowUserMenu(false); }}
                    className="w-full text-left px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/10 rounded-lg flex items-center space-x-2 mt-1"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 transition-all"
            >
              Sign In / Register
            </Link>
          )}

        </div>
      </div>
    </header>
  );
};
