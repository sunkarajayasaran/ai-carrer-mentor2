import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BrainCircuit, 
  Sparkles, 
  AlertCircle, 
  Clock, 
  BookOpen, 
  BarChart2, 
  ArrowRight, 
  Layers
} from 'lucide-react';

export const SkillGapPage: React.FC = () => {
  const navigate = useNavigate();

  const [desiredRole, setDesiredRole] = useState('Senior AI Solutions Architect');
  const [userSkillsInput, setUserSkillsInput] = useState('React, TypeScript, Node.js, Python, SQL, Git');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);

  const handleRunAnalysis = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzed(true);
    }, 1500);
  };

  const skillGaps = [
    { skill: 'Vector Databases (Pinecone / Qdrant)', category: 'AI Infrastructure', importance: 'Critical', timeToMaster: '3 Weeks' },
    { skill: 'LLM Fine-tuning (PyTorch / QLoRA)', category: 'Model Optimization', importance: 'High', timeToMaster: '4 Weeks' },
    { skill: 'Autonomous Agent Orchestration (LangGraph)', category: 'AI Agents', importance: 'Critical', timeToMaster: '3 Weeks' },
    { skill: 'Kubernetes & Container Scaling', category: 'Cloud Infrastructure', importance: 'Medium', timeToMaster: '2 Weeks' }
  ];

  const learningPath = [
    {
      step: 1,
      title: 'Phase 1: Vector Search & Embeddings',
      duration: '3 Weeks',
      difficulty: 'Intermediate',
      courses: [
        { name: 'DeepLearning.ai Vector Indexing Masterclass', provider: 'Coursera', duration: '12 hrs' },
        { name: 'Pinecone Vector Architecture Certification', provider: 'Pinecone Academy', duration: '8 hrs' }
      ]
    },
    {
      step: 2,
      title: 'Phase 2: RAG & Multi-Agent Architecture',
      duration: '4 Weeks',
      difficulty: 'Advanced',
      courses: [
        { name: 'LangGraph & Stateful Autonomous Agents', provider: 'Udemy', duration: '16 hrs' },
        { name: 'RAG Triad & Production Evaluation', provider: 'Fast.ai', duration: '10 hrs' }
      ]
    },
    {
      step: 3,
      title: 'Phase 3: Fine-Tuning Open Source LLMs',
      duration: '5 Weeks',
      difficulty: 'Mastery',
      courses: [
        { name: 'Hugging Face Fine-tuning with QLoRA', provider: 'Hugging Face', duration: '20 hrs' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 font-sans space-y-8 max-w-6xl mx-auto">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold">
          <BrainCircuit className="w-4 h-4 text-indigo-400" />
          <span>AI Skill Gap Diagnostics & Course Planner</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Skill Gap Analysis
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Identify missing technical & soft skills between your current profile and desired dream role.
        </p>
      </div>

      {/* Input Form Card */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
        <form onSubmit={handleRunAnalysis} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-5 space-y-2">
            <label className="text-xs font-bold text-slate-300">Target / Desired Career Role:</label>
            <input
              type="text"
              value={desiredRole}
              onChange={(e) => setDesiredRole(e.target.value)}
              placeholder="e.g. Senior AI Solutions Architect"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="md:col-span-5 space-y-2">
            <label className="text-xs font-bold text-slate-300">Current Technical Skills (Comma separated):</label>
            <input
              type="text"
              value={userSkillsInput}
              onChange={(e) => setUserSkillsInput(e.target.value)}
              placeholder="e.g. React, Python, AWS, Docker"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={isAnalyzing}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-extrabold hover:from-blue-500 hover:to-indigo-500 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/25"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Gaps'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Analysis Output Section */}
      {analyzed && (
        <div className="space-y-8 animate-in fade-in zoom-in-95">
          
          {/* Summary Overview Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <BarChart2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-black text-white">78% Match</p>
                <p className="text-xs text-slate-400">Target Role Readiness</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-black text-purple-400">4 Skills</p>
                <p className="text-xs text-slate-400">Identified Gaps</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400">12 Weeks</p>
                <p className="text-xs text-slate-400">Estimated Prep Time</p>
              </div>
            </div>
          </div>

          {/* Missing Skills Matrix Table */}
          <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-400" />
              Missing Skills Breakdown
            </h3>
            
            <div className="divide-y divide-slate-800">
              {skillGaps.map((gap, idx) => (
                <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-bold text-slate-100 text-sm">{gap.skill}</p>
                    <span className="text-slate-400 font-medium">Category: {gap.category}</span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                      gap.importance === 'Critical' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {gap.importance} Impact
                    </span>

                    <span className="text-slate-300 font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" /> {gap.timeToMaster}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Learning Path */}
          <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-400" />
              Recommended Learning Path & Courses
            </h3>

            <div className="space-y-6">
              {learningPath.map((phase) => (
                <div key={phase.step} className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/80 pb-3">
                    <h4 className="font-bold text-sm text-indigo-300">{phase.title}</h4>
                    <div className="flex items-center space-x-3 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-700 text-slate-300 font-bold">{phase.difficulty}</span>
                      <span className="text-emerald-400 font-bold">{phase.duration}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Top Recommended Courses:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {phase.courses.map((course, cIdx) => (
                        <div key={cIdx} className="p-3 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-between text-xs">
                          <div>
                            <p className="font-bold text-slate-200">{course.name}</p>
                            <p className="text-[10px] text-slate-400">{course.provider} • {course.duration}</p>
                          </div>
                          <BookOpen className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => navigate('/roadmap')}
                className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 transition-all flex items-center space-x-2 shadow-lg shadow-indigo-500/25"
              >
                <span>Convert to Personalized Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
