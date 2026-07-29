import React from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Target, 
  Award, 
  TrendingUp, 
  Bot, 
  FileText, 
  Mic, 
  CheckCircle2, 
  Circle, 
  ArrowUpRight, 
  Kanban,
  Zap,
  Calendar
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const progressData = [
  { week: 'W1', score: 55 },
  { week: 'W2', score: 62 },
  { week: 'W3', score: 68 },
  { week: 'W4', score: 71 },
  { week: 'W5', score: 74 },
  { week: 'W6', score: 78 }
];

export const DashboardPage: React.FC = () => {
  const { user, milestones, toggleMilestone, jobApplications, setActiveTab, addChatMessage } = useApp();
  const navigate = useNavigate();

  const activeJobsCount = jobApplications.length;
  const offersCount = jobApplications.filter(j => j.stage === 'Offer').length;

  const handleQuickPrompt = (promptText: string) => {
    addChatMessage(promptText, 'user');
    setActiveTab('chat');
    navigate('/chat');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto font-sans">
      
      {/* Welcome Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/20 p-6 sm:p-8 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Target Role: {user.targetRole}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Your career readiness is <span className="text-emerald-400 font-bold">{user.readinessScore}%</span>. Complete 2 more roadmap milestones to reach your target role benchmark!
            </p>
          </div>

          {/* Radial Readiness Score Badge */}
          <div className="flex items-center space-x-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl shadow-inner">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="32" stroke="currentColor" strokeWidth="6" className="text-slate-800" fill="transparent" />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-indigo-400"
                  strokeDasharray={200}
                  strokeDashoffset={200 - (200 * user.readinessScore) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <span className="absolute font-extrabold text-lg text-white">{user.readinessScore}%</span>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Market Alignment</p>
              <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
                <TrendingUp className="w-3.5 h-3.5" /> +12% this month
              </p>
              <button
                onClick={() => { setActiveTab('roadmap'); navigate('/roadmap'); }}
                className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 mt-1 flex items-center gap-1"
              >
                <span>View Roadmap</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
            <span>ATS Resume Score</span>
            <FileText className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-extrabold text-white">84 / 100</p>
          <p className="text-[11px] text-emerald-400 mt-1 font-medium">91% ATS Match</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
            <span>Active Job Pipeline</span>
            <Kanban className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-2xl font-extrabold text-white">{activeJobsCount} Companies</p>
          <p className="text-[11px] text-amber-400 mt-1 font-medium">{offersCount} active offer ($195k)</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
            <span>Completed Milestones</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-extrabold text-white">
            {milestones.filter(m => m.completed).length} / {milestones.length}
          </p>
          <p className="text-[11px] text-indigo-400 mt-1 font-medium">Phase 3 in progress</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
            <span>Target Salary Benchmark</span>
            <Target className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-white">$185k - $240k</p>
          <p className="text-[11px] text-slate-400 mt-1 font-medium">+38% Market Demand</p>
        </div>

      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Readiness Chart & Milestones */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Readiness Growth Chart */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-100">Career Readiness Trajectory</h3>
                <p className="text-xs text-slate-400">Weekly progression score based on skills acquired and project verifications.</p>
              </div>
              <span className="text-xs text-indigo-400 font-bold px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
                Weekly Growth
              </span>
            </div>

            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="week" stroke="#64748b" fontSize={12} />
                  <YAxis domain={[40, 100]} stroke="#64748b" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Active Roadmap Milestones */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-100">Roadmap Milestones</h3>
                <p className="text-xs text-slate-400">Check off completed milestones to recalculate your market readiness score.</p>
              </div>
              <button
                onClick={() => { setActiveTab('roadmap'); navigate('/roadmap'); }}
                className="text-xs font-bold text-indigo-400 hover:underline"
              >
                View Full Roadmap →
              </button>
            </div>

            <div className="space-y-3">
              {milestones.map((m) => (
                <div
                  key={m.id}
                  onClick={() => toggleMilestone(m.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between ${
                    m.completed
                      ? 'bg-slate-800/40 border-emerald-500/30 text-slate-300'
                      : 'bg-slate-800/90 border-slate-700 hover:border-indigo-500/50 text-slate-100'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <button className="mt-0.5">
                      {m.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-500" />
                      )}
                    </button>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-xs">{m.title}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          m.level === 'Beginner' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                          m.level === 'Intermediate' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                          'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                        }`}>
                          {m.level}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{m.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: AI Quick Actions & Reminders */}
        <div className="space-y-8">
          
          {/* AI Mentor Quick Prompts */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
              <Bot className="w-5 h-5" />
              <span>Ask AI Mentor</span>
            </div>
            <p className="text-xs text-slate-400">Click any prompt to launch an immediate mentorship consultation:</p>

            <div className="space-y-2">
              {[
                'How do I negotiate my Anthropic offer counter-proposal?',
                'Mock test me on RAG Architecture performance bottlenecks',
                'Review bullet points for Senior AI Solutions Architect resume'
              ].map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickPrompt(p)}
                  className="w-full text-left p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 hover:bg-slate-700/80 text-xs text-slate-200 transition-all flex items-center justify-between group"
                >
                  <span className="truncate pr-2">{p}</span>
                  <Zap className="w-4 h-4 text-amber-400 opacity-70 group-hover:opacity-100 flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Tools Launch Grid */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-100">Quick Tools Launch</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => { setActiveTab('interview'); navigate('/interview'); }}
                className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 hover:border-indigo-500/50 text-left space-y-2 transition-all"
              >
                <Mic className="w-5 h-5 text-indigo-400" />
                <p className="text-xs font-bold text-slate-200">AI Mock Interview</p>
                <p className="text-[10px] text-slate-400">STAR method evaluation</p>
              </button>

              <button
                onClick={() => { setActiveTab('resume'); navigate('/resume'); }}
                className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/20 hover:border-purple-500/50 text-left space-y-2 transition-all"
              >
                <FileText className="w-5 h-5 text-purple-400" />
                <p className="text-xs font-bold text-slate-200">ATS Analyzer</p>
                <p className="text-[10px] text-slate-400">Score & keyword density</p>
              </button>
            </div>
          </div>

          {/* Upcoming Schedule / Reminders */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Upcoming Milestones</span>
            </h3>
            <div className="text-xs p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
              <p className="font-bold text-slate-200">Anthropic Technical Interview</p>
              <p className="text-[11px] text-indigo-400">Friday, 2:00 PM PST</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
