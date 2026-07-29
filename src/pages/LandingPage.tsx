import React from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Target, 
  BrainCircuit, 
  FileText, 
  Mic, 
  Kanban, 
  Star, 
  TrendingUp, 
  ShieldCheck,
  Users,
  Code,
  Laptop,
  GraduationCap,
  Bot,
  Briefcase,
  Zap,
  CheckCircle2,
  Globe,
  Award,
  Layers
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setActiveTab } = useApp();
  const navigate = useNavigate();

  const handleStartAssessment = () => {
    setActiveTab('career-test');
    navigate('/career-test');
  };

  const handleNavigateResources = (query: string) => {
    setActiveTab('resources');
    navigate('/resources', { state: { searchQuery: query } });
  };

  const educationPathways = [
    {
      title: 'After UG / B.Tech / BCA',
      subtitle: 'Post-B.Tech & Bachelor Diplomas',
      count: '450+ Specialization Courses',
      roles: 'AI Engineer, Full Stack Dev, Cloud Architect, VLSI Design, Data Engineer',
      badge: 'Popular for Freshers & Tech Graduates',
      icon: GraduationCap,
      color: 'from-blue-600/20 to-indigo-600/20',
      query: 'After UG / B.Tech'
    },
    {
      title: 'After PG / M.Tech / MCA / MBA',
      subtitle: 'Advanced Masters & CTO Track',
      count: '280+ High-Tier Programs',
      roles: 'Principal AI Researcher, VP of Tech, Quant Trader, Systems Architect',
      badge: 'Executive & Senior Research Track',
      icon: Award,
      color: 'from-purple-600/20 to-indigo-600/20',
      query: 'After PG / M.Tech'
    },
    {
      title: 'Study Abroad / Higher Studies',
      subtitle: 'USA, Germany, Canada, UK M.S.',
      count: '150+ Top Universities',
      roles: 'Master of Science (M.S.) in AI, Computer Science, Cybersecurity & Robotics',
      badge: 'GRE / IELTS & Foreign Degree Prep',
      icon: Globe,
      color: 'from-emerald-600/20 to-teal-600/20',
      query: 'Study Abroad'
    },
    {
      title: 'Core Engg to Tech Pivot (Mech/ECE/Civil)',
      subtitle: 'Non-CS to Software Transition',
      count: '180+ Switch Courses',
      roles: 'Software Engineer, Data Analyst, Embedded Systems, CAD to Tech',
      badge: 'Fast-Track Tech Conversion',
      icon: Layers,
      color: 'from-amber-600/20 to-orange-600/20',
      query: 'Core Engineering to Tech Pivot'
    }
  ];

  const careerCategories = [
    { title: 'Artificial Intelligence & ML', count: '120+ Roles', salary: '$140k - $280k', icon: Bot, glow: 'from-purple-500/20 to-indigo-500/20' },
    { title: 'Full Stack Engineering', count: '350+ Roles', salary: '$110k - $220k', icon: Code, glow: 'from-blue-500/20 to-cyan-500/20' },
    { title: 'Cloud & DevOps Architecture', count: '180+ Roles', salary: '$130k - $240k', icon: Laptop, glow: 'from-indigo-500/20 to-purple-500/20' },
    { title: 'Cybersecurity & Governance', count: '140+ Roles', salary: '$120k - $230k', icon: ShieldCheck, glow: 'from-emerald-500/20 to-teal-500/20' },
    { title: 'Data Science & Analytics', count: '210+ Roles', salary: '$115k - $210k', icon: TrendingUp, glow: 'from-amber-500/20 to-orange-500/20' },
    { title: 'UI/UX & Product Design', count: '160+ Roles', salary: '$100k - $190k', icon: Sparkles, glow: 'from-pink-500/20 to-rose-500/20' }
  ];

  const successStories = [
    {
      name: 'Sarah Jenkins',
      from: 'Junior Frontend Dev',
      to: 'Senior AI Engineer at Anthropic',
      salaryIncrease: '+85% Salary Boost',
      quote: 'The AI Career Test identified my latent interest in machine learning APIs. The 6-month roadmap gave me exact projects to land my Anthropic interview!',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    },
    {
      name: 'Michael Chang',
      from: 'B.Tech Graduate',
      to: 'Cloud Architect at AWS',
      salaryIncrease: '$165k First Year Offer',
      quote: 'Resume Analyzer scored my CV at 45% initially. After implementing the keyword suggestions, I received 6 interview callbacks within a week!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
    },
    {
      name: 'Priya Sharma',
      from: 'M.Tech Student',
      to: 'Full Stack Engineer at Vercel',
      salaryIncrease: 'Doubled Tech Package',
      quote: 'The AI Mock Interview Coach drilled me with real system design questions. I knew exactly how to answer using the STAR technique.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
    }
  ];

  const statistics = [
    { label: 'Careers Guided', value: '150,000+' },
    { label: 'ATS Resume Scans', value: '450,000+' },
    { label: 'Mock Interviews Conducted', value: '890,000+' },
    { label: 'Avg Salary Increase', value: '42%' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white font-sans overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Glowing Ambient Backgrounds */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-indigo-600/30 via-purple-600/25 to-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs font-bold shadow-lg shadow-indigo-500/10">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              <span>Next-Generation AI Career Intelligence Platform</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Shape Your Future with <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                AI Career Mentor
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
              Get personalized career guidance, skill recommendations, resume analysis, interview preparation, and AI-powered roadmaps to achieve your dream career.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={handleStartAssessment}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-base hover:from-blue-500 hover:to-purple-500 shadow-xl shadow-indigo-600/30 flex items-center justify-center space-x-3 transition-all transform hover:-translate-y-0.5"
              >
                <span>Take AI Career Test</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => { setActiveTab('dashboard'); navigate('/dashboard'); }}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 border border-slate-700/80 text-slate-200 font-semibold text-base hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center space-x-2"
              >
                <span>View Dashboard Demo</span>
              </button>
            </div>

            {/* Social Trust Metrics */}
            <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-slate-400 text-xs font-medium border-t border-slate-800/80">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
                <span className="text-slate-200 font-bold ml-2">4.9/5 Student & Graduate Score</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4 text-indigo-400" />
                <span>150k+ Active Learners</span>
              </div>
            </div>

          </div>

          {/* Right Column: Animated SVG Illustrations */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl p-1 bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-blue-500/30 shadow-2xl">
              <div className="bg-slate-900/90 rounded-[22px] p-6 backdrop-blur-xl border border-slate-800 space-y-6">
                
                {/* SVG Illustration Banner */}
                <div className="relative h-56 rounded-2xl bg-gradient-to-br from-slate-950 via-indigo-950/60 to-purple-950/80 border border-indigo-500/20 overflow-hidden flex items-center justify-center">
                  
                  {/* Student & AI Robot SVG Composition */}
                  <div className="relative z-10 flex items-center space-x-6 text-center">
                    {/* Student Icon Container */}
                    <div className="flex flex-col items-center space-y-2 group">
                      <div className="w-16 h-16 rounded-2xl bg-indigo-600/30 border border-indigo-400/40 flex items-center justify-center text-indigo-300 shadow-lg group-hover:scale-110 transition-transform">
                        <GraduationCap className="w-9 h-9 text-indigo-300" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-200">UG / B.Tech & PG / M.Tech</span>
                    </div>

                    {/* AI Connector Badge */}
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg animate-pulse">
                        <Zap className="w-5 h-5 text-amber-300" />
                      </div>
                      <span className="text-[9px] text-indigo-300 font-mono mt-1">AI MATCH</span>
                    </div>

                    {/* AI Robot Icon Container */}
                    <div className="flex flex-col items-center space-y-2 group">
                      <div className="w-16 h-16 rounded-2xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center text-purple-300 shadow-lg group-hover:scale-110 transition-transform">
                        <Bot className="w-9 h-9 text-purple-300" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-200">AI Career Mentor</span>
                    </div>
                  </div>

                  {/* Floating badges */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-emerald-500/30 text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> ATS Resume Score 92%
                  </div>

                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-purple-500/30 text-[10px] text-purple-300 font-bold flex items-center gap-1">
                    <Briefcase className="w-3 h-3 text-purple-300" /> $185k AI Offer
                  </div>
                </div>

                {/* AI Feature Chips */}
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-200">Resume Scan</p>
                      <p className="text-[10px] text-slate-400">Instant ATS Critique</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                      <Mic className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-200">Interview Coach</p>
                      <p className="text-[10px] text-slate-400">STAR Scoring</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Degree-Based Pathways Section (Post UG/PG/B.Tech/M.Tech) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold">
            <GraduationCap className="w-4 h-4 text-indigo-400" />
            <span>SPECIALIZED QUALIFICATION PATHWAYS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Courses Available After UG, B.Tech, PG & M.Tech
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Select your current degree or qualification level to explore tailor-made PG diplomas, industrial certifications, higher studies, and career pivot tracks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationPathways.map((path, idx) => {
            const PathIcon = path.icon;
            return (
              <div
                key={idx}
                onClick={() => handleNavigateResources(path.query)}
                className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/60 shadow-xl transition-all cursor-pointer group space-y-4 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl ${path.color} rounded-full blur-3xl group-hover:scale-150 transition-all`} />

                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <PathIcon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {path.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-white group-hover:text-indigo-300 transition-colors">
                    {path.title}
                  </h3>
                  <p className="text-xs text-indigo-400 font-semibold">{path.subtitle}</p>
                </div>

                <div className="p-3 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1 text-xs">
                  <span className="text-slate-400 text-[10px] font-bold uppercase">Popular Target Career Roles:</span>
                  <p className="text-slate-200 font-medium">{path.roles}</p>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-indigo-400 font-bold">
                  <span>Explore {path.count}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Statistics Counter Bar */}
      <section className="py-10 bg-slate-900/80 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {statistics.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Explore Trending Tech Career Pathways
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Discover in-demand tech domains evaluated with real market growth rates, average salaries, and prerequisite skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careerCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                onClick={() => { setActiveTab('career-test'); navigate('/career-test'); }}
                className="group relative p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/60 shadow-xl transition-all duration-300 cursor-pointer overflow-hidden hover:-translate-y-1"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${cat.glow} rounded-full blur-2xl group-hover:scale-150 transition-all`} />
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {cat.salary}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{cat.count}</p>
                <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-indigo-400 font-semibold">
                  <span>Start AI Assessment</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/60 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 text-xs font-bold">
              <Zap className="w-3.5 h-3.5" />
              <span>POWERFUL CORE CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              AI Tools Built to Accelerate Success
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Everything you need to discover, prepare, apply, and excel in modern technology careers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100">AI Career Test</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Evaluates your interests, personality, strengths, and subject focus to match you with top high-demand tech roles.
              </p>
              <button onClick={() => { setActiveTab('career-test'); navigate('/career-test'); }} className="text-xs text-indigo-400 font-bold hover:underline flex items-center gap-1">
                Launch Career Test <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100">ATS Resume Analyzer</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Upload PDF or DOCX to scan grammar, formatting, keyword density, and overall ATS strength score.
              </p>
              <button onClick={() => { setActiveTab('resume'); navigate('/resume'); }} className="text-xs text-indigo-400 font-bold hover:underline flex items-center gap-1">
                Analyze Resume <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100">AI Interview Preparation</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Practice Technical, HR, Coding, and Aptitude questions with real-time AI scoring and STAR technique tips.
              </p>
              <button onClick={() => { setActiveTab('interview'); navigate('/interview'); }} className="text-xs text-indigo-400 font-bold hover:underline flex items-center gap-1">
                Start Mock Interview <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100">Skill Gap Analysis</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Compare your current technical skills against target job requirements to generate tailored learning paths.
              </p>
              <button onClick={() => { setActiveTab('skills'); navigate('/skills'); }} className="text-xs text-indigo-400 font-bold hover:underline flex items-center gap-1">
                Analyze Skill Gaps <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Kanban className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100">Career Roadmap Generator</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generate 6-month or 1-year action roadmaps covering beginner, intermediate, advanced projects and certifications.
              </p>
              <button onClick={() => { setActiveTab('roadmap'); navigate('/roadmap'); }} className="text-xs text-indigo-400 font-bold hover:underline flex items-center gap-1">
                Generate Roadmap <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100">AI Job Recommendation</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Receive curated job opportunities, remote roles, and internships with match score algorithms.
              </p>
              <button onClick={() => { setActiveTab('jobs'); navigate('/jobs'); }} className="text-xs text-indigo-400 font-bold hover:underline flex items-center gap-1">
                Find Jobs <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Success Stories / Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Success Stories & Reviews
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            See how candidates transitioned into high-paying roles using AI Career Mentor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {successStories.map((story, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-4 shadow-xl">
              <div className="space-y-3">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-300 italic leading-relaxed">
                  "{story.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center space-x-3">
                <img src={story.avatar} alt={story.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/40" />
                <div>
                  <h4 className="text-xs font-bold text-slate-100">{story.name}</h4>
                  <p className="text-[10px] text-indigo-400 font-medium">{story.to}</p>
                  <span className="text-[9px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-bold inline-block mt-0.5">
                    {story.salaryIncrease}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 border border-indigo-500/30 p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Achieve Your Dream Career with AI Guidance
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
            Take your free career assessment now to generate personalized skill roadmaps, ATS resume scores, and mock interview feedback.
          </p>
          <button
            onClick={handleStartAssessment}
            className="px-8 py-4 rounded-2xl bg-white text-indigo-950 font-extrabold text-base hover:bg-slate-100 shadow-xl transition-all inline-flex items-center space-x-3"
          >
            <span>Start AI Career Assessment</span>
            <ArrowRight className="w-5 h-5 text-indigo-950" />
          </button>
        </div>
      </section>

    </div>
  );
};
