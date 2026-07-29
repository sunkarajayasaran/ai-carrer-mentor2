import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  Sun, 
  Moon, 
  Bell, 
  Search, 
  User, 
  LogOut, 
  ChevronDown, 
  CheckCircle2, 
  GraduationCap, 
  ArrowRight, 
  FileText, 
  Mic, 
  BrainCircuit, 
  Map, 
  Briefcase,
  X
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { user, theme, toggleTheme, isAuthenticated, setIsAuthenticated, setActiveTab } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Preset courses dataset for instant search matching
  const searchableCourses = [
    { id: 'c1', title: 'Deep Learning & Neural Networks Specialization', category: 'AI & Machine Learning', provider: 'DeepLearning.ai / Coursera', type: 'Course' },
    { id: 'c2', title: 'Pinecone Vector Database Architecture & RAG Search', category: 'AI Infrastructure', provider: 'Pinecone Academy', type: 'Course' },
    { id: 'c3', title: 'Full Stack React 19 & Next.js 15 Master Class', category: 'Web Engineering', provider: 'Vercel Academy', type: 'Course' },
    { id: 'c4', title: 'Designing Data-Intensive Applications', category: 'Distributed Systems', provider: 'O\'Reilly Media', type: 'Book' },
    { id: 'c5', title: 'AWS Certified Solutions Architect Official Practice Test', category: 'Cloud Architecture', provider: 'AWS Training', type: 'Practice Test' },
    { id: 'c6', title: 'LangGraph & Autonomous Multi-Agent Workflows', category: 'AI Agents', provider: 'YouTube Tech', type: 'Video Series' },
    { id: 'c7', title: 'Certified Ethical Hacker (CEH) Preparation Hub', category: 'Cybersecurity', provider: 'EC-Council', type: 'Certification' },
    { id: 'c8', title: 'Python for Data Science & Machine Learning Bootcamp', category: 'Data Science', provider: 'Udemy', type: 'Course' }
  ];

  // Preset platform tools
  const searchableTools = [
    { title: 'AI Career Assessment Test', path: '/career-test', icon: Sparkles, tab: 'career-test' },
    { title: 'ATS Resume Analyzer & Keyword Matcher', path: '/resume', icon: FileText, tab: 'resume' },
    { title: 'AI Interview Practice Coach & STAR Scoring', path: '/interview', icon: Mic, tab: 'interview' },
    { title: 'Skill Gap Analysis & Course Planner', path: '/skills', icon: BrainCircuit, tab: 'skills' },
    { title: 'Personalized Career Roadmap Visualizer', path: '/roadmap', icon: Map, tab: 'roadmap' },
    { title: 'AI Job Matcher & Recommendations', path: '/jobs', icon: Briefcase, tab: 'jobs' }
  ];

  // Filtered matching items
  const matchedCourses = searchQuery.trim() === '' ? [] : searchableCourses.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const matchedTools = searchQuery.trim() === '' ? [] : searchableTools.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearchOpen(false);
    setActiveTab('resources');
    navigate('/resources', { state: { searchQuery } });
  };

  const handleSelectCourse = (courseTitle: string) => {
    setIsSearchOpen(false);
    setActiveTab('resources');
    navigate('/resources', { state: { searchQuery: courseTitle } });
  };

  const handleSelectTool = (path: string, tab: string) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setActiveTab(tab);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-900/90 backdrop-blur-md transition-colors font-sans">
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

        {/* Global Search Bar & Live Dropdown Overlay */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative" ref={searchRef}>
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              placeholder="Search related courses, skills, interview prep, or roles..."
              className="w-full pl-10 pr-9 py-2 text-xs bg-slate-800/90 border border-slate-700/80 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setIsSearchOpen(false); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {/* Interactive Search Results Dropdown Overlay */}
          {isSearchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-2xl backdrop-blur-2xl p-3 z-50 animate-in fade-in zoom-in-95 space-y-3 max-h-96 overflow-y-auto border-t-2 border-t-indigo-500">
              
              {/* Header bar */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-400 flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5" /> Related Courses & Search Results
                </span>
                <span className="text-[10px] text-slate-500">Press Enter to view all</span>
              </div>

              {/* Related Courses Section */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">Courses & Learning Modules:</p>
                {matchedCourses.length > 0 ? (
                  matchedCourses.slice(0, 4).map((course) => (
                    <button
                      key={course.id}
                      onClick={() => handleSelectCourse(course.title)}
                      className="w-full text-left p-2.5 rounded-xl bg-slate-800/60 hover:bg-indigo-600 hover:text-white border border-slate-700/60 text-xs transition-all flex items-center justify-between group"
                    >
                      <div className="truncate pr-2">
                        <p className="font-bold text-slate-200 group-hover:text-white truncate">{course.title}</p>
                        <p className="text-[10px] text-slate-400 group-hover:text-indigo-200">{course.provider} • {course.category}</p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-indigo-400 group-hover:text-white flex-shrink-0" />
                    </button>
                  ))
                ) : (
                  <p className="text-[11px] text-slate-500 italic px-1 py-1">No direct course title match. Press enter to search full database.</p>
                )}
              </div>

              {/* Related Platform Features */}
              {matchedTools.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-slate-800">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">Related AI Tools:</p>
                  {matchedTools.map((tool, idx) => {
                    const ToolIcon = tool.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectTool(tool.path, tool.tab)}
                        className="w-full text-left p-2 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-slate-700/50 text-xs transition-all flex items-center space-x-2 text-slate-300 hover:text-white"
                      >
                        <ToolIcon className="w-4 h-4 text-indigo-400" />
                        <span className="truncate">{tool.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* View All Button */}
              <button
                onClick={() => handleSearchSubmit()}
                className="w-full py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-xs hover:from-blue-500 hover:to-indigo-500 shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>Find All Related Courses for "{searchQuery}"</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </div>
          )}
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
