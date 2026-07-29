import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Mail, Lock, User, ArrowRight, Globe, Share2, CheckCircle, ShieldCheck } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [email, setEmail] = useState('alex.morgan@example.com');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('Alex Morgan');
  const { setIsAuthenticated, setActiveTab } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      setShowOTP(true);
    } else {
      setIsAuthenticated(true);
      setActiveTab('dashboard');
      navigate('/dashboard');
    }
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOTP(false);
    setIsAuthenticated(true);
    setActiveTab('dashboard');
    navigate('/dashboard');
  };

  const handleDemoLogin = () => {
    setIsAuthenticated(true);
    setActiveTab('dashboard');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-slate-950 font-sans">
      
      {/* OTP Verification Modal Overlay */}
      {showOTP && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-800 p-6 space-y-4 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-white">Enter OTP Verification Code</h3>
            <p className="text-xs text-slate-400">We sent a 6-digit code to <span className="text-indigo-300 font-bold">{email}</span></p>

            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <input
                type="text"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="1 2 3 4 5 6"
                className="w-full text-center text-xl font-mono tracking-widest bg-slate-800 border border-slate-700 rounded-xl py-3 text-white focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 shadow-lg"
              >
                Verify & Launch Account
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Main Auth Container */}
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-white">
            {showForgot ? 'Reset Password' : isSignUp ? 'Create your Account' : 'Welcome Back'}
          </h2>
          <p className="text-xs text-slate-400">
            {showForgot
              ? 'Enter your email address to receive password reset instructions.'
              : isSignUp
              ? 'Start your personalized AI career guidance journey.'
              : 'Sign in to access your dashboard, AI mentor chat, and career tools.'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && !showForgot && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex.morgan@example.com"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {!showForgot && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-slate-300">Password</label>
                {!isSignUp && (
                  <button
                    type="button"
                    onClick={() => setShowForgot(true)}
                    className="text-[11px] text-indigo-400 hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-xs font-bold hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2"
          >
            <span>{showForgot ? 'Send Recovery Email' : isSignUp ? 'Continue with OTP' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Social Buttons */}
        {!showForgot && (
          <>
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800" /></div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold text-slate-500 bg-slate-900 px-2">
                Or single sign-on with
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button onClick={handleDemoLogin} className="flex items-center justify-center p-2.5 rounded-xl bg-slate-800 border border-slate-700/80 text-slate-300 hover:bg-slate-700 hover:text-white transition-all text-xs font-semibold">
                <Globe className="w-4 h-4 text-rose-400 mr-2" /> Google Login
              </button>
              <button onClick={handleDemoLogin} className="flex items-center justify-center p-2.5 rounded-xl bg-slate-800 border border-slate-700/80 text-slate-300 hover:bg-slate-700 hover:text-white transition-all text-xs font-semibold">
                <Share2 className="w-4 h-4 text-blue-400 mr-2" /> LinkedIn SSO
              </button>
            </div>
          </>
        )}

        {/* Demo Login Shortcut */}
        <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-center">
          <button
            type="button"
            onClick={handleDemoLogin}
            className="text-xs font-semibold text-indigo-300 hover:text-white flex items-center justify-center space-x-1.5 mx-auto"
          >
            <CheckCircle className="w-4 h-4 text-indigo-400" />
            <span>Instant Demo Access (Bypass Auth)</span>
          </button>
        </div>

        {/* Toggle Mode */}
        <div className="text-center text-xs text-slate-400">
          {showForgot ? (
            <button type="button" onClick={() => setShowForgot(false)} className="text-indigo-400 font-bold hover:underline">
              Back to Sign In
            </button>
          ) : isSignUp ? (
            <span>Already have an account? <button type="button" onClick={() => setIsSignUp(false)} className="text-indigo-400 font-bold hover:underline">Sign In</button></span>
          ) : (
            <span>Don't have an account? <button type="button" onClick={() => setIsSignUp(true)} className="text-indigo-400 font-bold hover:underline">Sign Up</button></span>
          )}
        </div>

      </div>
    </div>
  );
};
