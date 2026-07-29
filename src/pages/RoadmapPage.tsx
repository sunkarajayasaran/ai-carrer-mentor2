import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { downloadReport } from '../utils/pdfExport';
import { 
  Map, 
  CheckCircle2, 
  Circle, 
  Calendar, 
  Award, 
  Code, 
  BookOpen, 
  Download, 
  BrainCircuit,
  CheckSquare
} from 'lucide-react';

export const RoadmapPage: React.FC = () => {
  const { milestones, toggleMilestone } = useApp();
  const [timeline, setTimeline] = useState<'6 Months' | '1 Year'>('6 Months');
  const [activeGoal, setActiveGoal] = useState('Senior AI Solutions Architect');

  // Job Ready Checklist State
  const [checklist, setChecklist] = useState([
    { id: 'c1', title: 'Complete 3 End-to-End AI System Projects (RAG & Multi-Agent)', completed: true },
    { id: 'c2', title: 'Publish Open-Source GitHub Repositories with Clean Documentation', completed: true },
    { id: 'c3', title: 'Achieve 85%+ ATS Score on Resume Analyzer', completed: true },
    { id: 'c4', title: 'Complete 10 AI System Design Mock Interviews', completed: false },
    { id: 'c5', title: 'Earn AWS Certified Solutions Architect or Cloud AI Certification', completed: false },
    { id: 'c6', title: 'Build Customized Developer Portfolio & LinkedIn Profile', completed: false }
  ]);

  const toggleChecklist = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const completedCount = milestones.filter(m => m.completed).length;
  const progressPercent = Math.round((completedCount / milestones.length) * 100);

  // Pre-configured role goals
  const availableGoals = [
    'Senior AI Solutions Architect',
    'Software Engineer (Full Stack)',
    'Data Scientist & ML Engineer',
    'UI/UX & Product Designer',
    'Cloud & DevOps Architect'
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 font-sans space-y-8 max-w-6xl mx-auto">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold mb-2">
            <Map className="w-4 h-4 text-indigo-400" />
            <span>AI Autonomous Roadmap Generator</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Career Roadmap Generator</h1>
          <p className="text-xs text-slate-400 mt-1">Goal: <span className="text-indigo-300 font-bold">{activeGoal}</span></p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Timeline Toggle */}
          <div className="p-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center space-x-1">
            <button
              onClick={() => setTimeline('6 Months')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                timeline === '6 Months' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              6 Months
            </button>
            <button
              onClick={() => setTimeline('1 Year')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                timeline === '1 Year' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              1 Year
            </button>
          </div>

          <button
            onClick={() => downloadReport(`Roadmap - ${activeGoal}`, 'roadmap-report-content')}
            className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 hover:bg-slate-700 transition-all flex items-center space-x-2"
          >
            <Download className="w-4 h-4 text-indigo-400" />
            <span>Export Roadmap PDF</span>
          </button>
        </div>
      </div>

      {/* Goal Switcher Carousel */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
        <span className="text-xs font-bold text-slate-400 whitespace-nowrap">Target Role:</span>
        {availableGoals.map((goal, gIdx) => (
          <button
            key={gIdx}
            onClick={() => setActiveGoal(goal)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
              activeGoal === goal
                ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
            }`}
          >
            {goal}
          </button>
        ))}
      </div>

      {/* Roadmap Printable Container */}
      <div id="roadmap-report-content" className="space-y-8">
        
        {/* Progress Overview Card */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-extrabold text-white">Roadmap Completion Metrics</h3>
            <p className="text-xs text-slate-400">
              {completedCount} of {milestones.length} Phases completed for {timeline} trajectory.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <div className="w-48 bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
              <div
                className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-2xl font-black text-indigo-400">{progressPercent}%</span>
          </div>
        </div>

        {/* Milestone Steps Timeline */}
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-indigo-400" />
            Core Milestone Phases ({timeline})
          </h2>

          <div className="relative border-l-2 border-slate-800 ml-4 space-y-8 pl-6">
            {milestones.map((m) => (
              <div key={m.id} className="relative group">
                
                {/* Milestone Node Icon */}
                <button
                  onClick={() => toggleMilestone(m.id)}
                  className={`absolute -left-[35px] top-1.5 w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                    m.completed
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/30'
                      : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-indigo-500'
                  }`}
                >
                  {m.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                </button>

                <div className={`p-6 rounded-3xl border transition-all ${
                  m.completed ? 'bg-slate-900/90 border-emerald-500/30' : 'bg-slate-900/70 border-slate-800 hover:border-indigo-500/50'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-bold uppercase">
                        {m.level} Level
                      </span>
                      <h3 className="text-base font-extrabold text-white">{m.title}</h3>
                    </div>
                    <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" /> ~{m.estimatedWeeks} Weeks
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{m.description}</p>

                  {/* Acquired Skills */}
                  <div className="space-y-2 mb-4">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Key Technical Competencies:</span>
                    <div className="flex flex-wrap gap-2">
                      {m.skillsAcquired.map((skill, sIdx) => (
                        <span key={sIdx} className="px-2.5 py-1 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Resource Links */}
                  <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-4 text-xs">
                    <span className="font-bold text-slate-400">Curated Learning Resources:</span>
                    {m.resources.map((res, rIdx) => (
                      <a
                        key={rIdx}
                        href={res.url}
                        className="text-indigo-400 hover:text-indigo-300 font-semibold underline flex items-center gap-1"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{res.name}</span>
                      </a>
                    ))}
                  </div>

                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Special Breakdown Sections: Projects, Certifications, Interview Prep & Internships */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Real Hands-on Projects */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Code className="w-5 h-5 text-purple-400" />
              Recommended Capstone Projects
            </h3>
            <ul className="space-y-3 text-xs">
              <li className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <p className="font-bold text-slate-200">Autonomous RAG Document Search Engine</p>
                <p className="text-[11px] text-slate-400">Build Pinecone vector search + LangChain with React UI.</p>
              </li>
              <li className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <p className="font-bold text-slate-200">Multi-Agent Code Review & Bug Finder</p>
                <p className="text-[11px] text-slate-400">LangGraph stateful workflow for automated PR reviews.</p>
              </li>
            </ul>
          </div>

          {/* Certifications & Internships */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              Key Certifications & Internships
            </h3>
            <ul className="space-y-3 text-xs">
              <li className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-200">AWS Certified Solutions Architect</p>
                  <p className="text-[11px] text-slate-400">Cloud Infrastructure Domain</p>
                </div>
                <span className="px-2 py-1 rounded bg-amber-500/10 text-amber-300 font-bold text-[10px]">Highly Rated</span>
              </li>
              <li className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-200">AI Engineering Internship Track</p>
                  <p className="text-[11px] text-slate-400">OpenAI / Anthropic Ecosystem</p>
                </div>
                <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-300 font-bold text-[10px]">High Demand</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Job Ready Checklist */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-emerald-400" />
              Job Ready Checklist
            </h3>
            <span className="text-xs text-emerald-400 font-bold">
              {checklist.filter(c => c.completed).length} / {checklist.length} Completed
            </span>
          </div>

          <div className="space-y-3">
            {checklist.map(item => (
              <label
                key={item.id}
                onClick={() => toggleChecklist(item.id)}
                className={`flex items-center space-x-3 p-4 rounded-2xl border cursor-pointer text-xs font-semibold transition-all ${
                  item.completed ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-slate-800/60 border-slate-700/80 text-slate-300'
                }`}
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                  item.completed ? 'bg-emerald-500 border-emerald-400 text-slate-950' : 'border-slate-600'
                }`}>
                  {item.completed && <CheckCircle2 className="w-4 h-4" />}
                </div>
                <span className={item.completed ? 'line-through opacity-80' : ''}>{item.title}</span>
              </label>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
