import React from 'react';
import { Sparkles, Globe, Share2, ExternalLink, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800 text-slate-400 text-xs py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
        
        {/* Brand */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-100">CareerPulse AI</span>
          </div>
          <p className="text-slate-400 leading-relaxed max-w-sm">
            Empowering professionals with AI-driven career guidance, resume ATS optimizations, real-time interview prep, and personalized skill development roadmaps.
          </p>
          <div className="flex space-x-4 text-slate-400">
            <a href="#" className="hover:text-indigo-400 transition-colors" title="Website"><Globe className="w-4 h-4" /></a>
            <a href="#" className="hover:text-indigo-400 transition-colors" title="Share"><Share2 className="w-4 h-4" /></a>
            <a href="#" className="hover:text-indigo-400 transition-colors" title="Link"><ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Column 1 */}
        <div className="space-y-3">
          <h4 className="font-bold text-slate-200 uppercase text-[11px] tracking-wider">Features</h4>
          <ul className="space-y-2">
            <li><Link to="/chat" className="hover:text-indigo-400 transition-colors">AI Mentor Chat</Link></li>
            <li><Link to="/resume" className="hover:text-indigo-400 transition-colors">ATS Resume Analyzer</Link></li>
            <li><Link to="/interview" className="hover:text-indigo-400 transition-colors">AI Mock Interviews</Link></li>
            <li><Link to="/jobs" className="hover:text-indigo-400 transition-colors">Kanban Job Tracker</Link></li>
            <li><Link to="/roadmap" className="hover:text-indigo-400 transition-colors">Interactive Roadmap</Link></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div className="space-y-3">
          <h4 className="font-bold text-slate-200 uppercase text-[11px] tracking-wider">Explore</h4>
          <ul className="space-y-2">
            <li><Link to="/explorer" className="hover:text-indigo-400 transition-colors">Career Path Catalog</Link></li>
            <li><Link to="/skills" className="hover:text-indigo-400 transition-colors">Skill Diagnostic Quizzes</Link></li>
            <li><Link to="/resources" className="hover:text-indigo-400 transition-colors">Salary & Career Guides</Link></li>
            <li><Link to="/pricing" className="hover:text-indigo-400 transition-colors">Pricing & Plans</Link></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="space-y-3">
          <h4 className="font-bold text-slate-200 uppercase text-[11px] tracking-wider">Company</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-indigo-400 transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact Support</a></li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400">
        <p>© 2026 CareerPulse AI Inc. All rights reserved.</p>
        <p className="flex items-center gap-1 mt-2 sm:mt-0">
          Built with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for ambitious tech professionals worldwide.
        </p>
      </div>
    </footer>
  );
};
