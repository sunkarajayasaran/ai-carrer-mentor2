import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Bot, 
  Compass, 
  Map, 
  FileText, 
  Mic, 
  BrainCircuit, 
  Briefcase, 
  BookOpen, 
  CreditCard, 
  Settings, 
  ChevronRight,
  TrendingUp,
  Sparkles,
  User,
  ShieldCheck
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const Sidebar: React.FC = () => {
  const { user, activeTab, setActiveTab } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, badge: null },
    { id: 'career-test', label: 'AI Career Test', path: '/career-test', icon: Sparkles, badge: 'New' },
    { id: 'chat', label: 'AI Career Chat', path: '/chat', icon: Bot, badge: 'AI' },
    { id: 'explorer', label: 'Career Explorer', path: '/explorer', icon: Compass, badge: null },
    { id: 'roadmap', label: 'Personalized Roadmap', path: '/roadmap', icon: Map, badge: null },
    { id: 'resume', label: 'Resume Analyzer', path: '/resume', icon: FileText, badge: 'ATS' },
    { id: 'interview', label: 'Interview Prep', path: '/interview', icon: Mic, badge: 'Mock' },
    { id: 'skills', label: 'Skill Gap Analysis', path: '/skills', icon: BrainCircuit, badge: null },
    { id: 'jobs', label: 'Job Recommendations', path: '/jobs', icon: Briefcase, badge: 'Match' },
    { id: 'resources', label: 'Learning Resources', path: '/resources', icon: BookOpen, badge: null },
    { id: 'profile', label: 'User Profile', path: '/profile', icon: User, badge: null },
    { id: 'admin', label: 'Admin Portal', path: '/admin', icon: ShieldCheck, badge: 'Admin' },
    { id: 'pricing', label: 'Pricing Plans', path: '/pricing', icon: CreditCard, badge: 'Pro' },
    { id: 'settings', label: 'Settings', path: '/settings', icon: Settings, badge: null },
  ];

  const handleNav = (id: string, path: string) => {
    setActiveTab(id);
    navigate(path);
  };

  return (
    <aside className="w-64 bg-slate-900/95 border-r border-slate-800 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-4rem)] p-4 select-none">
      <div className="space-y-6">
        
        {/* Career Target Status Box */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-900/40 via-slate-800/80 to-purple-900/30 border border-indigo-500/20 shadow-inner">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-1">
            <span>CAREER TARGET</span>
            <span className="text-emerald-400 flex items-center gap-1 font-bold">
              <TrendingUp className="w-3 h-3" /> {user.readinessScore}% Ready
            </span>
          </div>
          <p className="font-bold text-sm text-slate-100 truncate">{user.targetRole}</p>
          
          {/* Progress bar */}
          <div className="w-full bg-slate-700/60 rounded-full h-1.5 mt-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${user.readinessScore}%` }}
            />
          </div>
        </div>

        {/* Navigation Section */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Main Navigation</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id, item.path)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  {item.badge && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase ${
                      isActive ? 'bg-indigo-700 text-white' : 'bg-slate-800 text-indigo-400 border border-indigo-500/30'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                </div>
              </button>
            );
          })}
        </div>

      </div>

      {/* Pro Upsell Box */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-xl relative overflow-hidden group cursor-pointer mt-4" onClick={() => handleNav('pricing', '/pricing')}>
        <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold mb-1">
          <Sparkles className="w-4 h-4" />
          <span>PRO CAREER PASS</span>
        </div>
        <p className="text-[11px] text-indigo-100 font-medium">Unlock unlimited AI mock interviews & ATS optimization.</p>
        <button className="mt-2.5 w-full py-1.5 bg-white text-indigo-950 font-bold text-xs rounded-lg shadow hover:bg-slate-100 transition-all">
          Upgrade Now
        </button>
      </div>

    </aside>
  );
};
