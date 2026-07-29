import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockInterviewQuestions } from '../data/mockData';
import type { InterviewQuestion } from '../types';
import { 
  Mic, 
  Square, 
  Sparkles, 
  Star, 
  Timer, 
  Code, 
  UserCheck, 
  BrainCircuit, 
  MessageSquare
} from 'lucide-react';

export const InterviewPrepPage: React.FC = () => {
  const { targetRole } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedQuestion, setSelectedQuestion] = useState<InterviewQuestion>(mockInterviewQuestions[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [answerText, setAnswerText] = useState('');
  const [evaluation, setEvaluation] = useState<{
    score: number;
    starMatch: string;
    strengths: string[];
    improvements: string[];
  } | null>(null);

  const categories = [
    { id: 'All', label: 'All Questions', icon: Sparkles },
    { id: 'Technical', label: 'Technical Questions', icon: Code },
    { id: 'Coding', label: 'Coding Questions', icon: Code },
    { id: 'Behavioral', label: 'HR Questions', icon: UserCheck },
    { id: 'System Design', label: 'System Design', icon: BrainCircuit },
    { id: 'Communication', label: 'Communication Practice', icon: MessageSquare }
  ];

  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      setEvaluation({
        score: 92,
        starMatch: 'Strong STAR execution with quantified metrics and structured technical architectural decisions.',
        strengths: ['Addressed caching, vector sharding, and latency fallbacks', 'Exemplary confidence and communication cadence'],
        improvements: ['Include exact QPS throughput benchmark figures', 'Elaborate on automated alert monitoring metrics']
      });
    } else {
      setIsRecording(true);
      setEvaluation(null);
      setAnswerText("To architect a high-throughput RAG search pipeline, I use Redis vector caching for top embedding queries, Pinecone HNSW indexing for vector retrieval, and Cohere re-ranking before calling the LLM API...");
    }
  };

  const filteredQuestions = activeCategory === 'All'
    ? mockInterviewQuestions
    : mockInterviewQuestions.filter(q => q.category === activeCategory || (activeCategory === 'Coding' && q.category === 'Technical'));

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold mb-2">
            <Mic className="w-4 h-4 text-indigo-400" />
            <span>AI Mock Interview Simulator</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">AI Interview Preparation</h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time voice and text mock interview practice for <span className="text-indigo-400 font-bold">{targetRole.title}</span>.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-center">
            <span className="text-xl font-extrabold text-indigo-400">92 / 100</span>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Latest Mock Score</p>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center space-x-2 border ${
                isActive
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Question Selector List */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Practice Prompt</h3>
          
          <div className="space-y-3">
            {filteredQuestions.map((q) => {
              const isSelected = selectedQuestion.id === q.id;

              return (
                <div
                  key={q.id}
                  onClick={() => { setSelectedQuestion(q); setEvaluation(null); setAnswerText(''); }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-slate-800 border-indigo-500 shadow-lg ring-1 ring-indigo-500/50'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-extrabold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {q.category}
                    </span>
                    <span className="text-slate-500 font-semibold">{q.role}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-100 line-clamp-2">{q.question}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center & Right Simulator Room */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Question Card */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
            <div className="flex items-center justify-between text-xs text-indigo-400 font-bold">
              <span>{selectedQuestion.category} Question</span>
              <span className="flex items-center gap-1"><Timer className="w-4 h-4" /> 2 Min Recommended</span>
            </div>

            <h2 className="text-xl font-extrabold text-white leading-snug">
              "{selectedQuestion.question}"
            </h2>

            {/* STAR Tip */}
            <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/20 text-xs text-indigo-200 space-y-1">
              <span className="font-bold flex items-center gap-1 text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" /> STAR Method Tip:
              </span>
              <p className="text-slate-300">{selectedQuestion.starTip}</p>
            </div>
          </div>

          {/* Response Box */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-300">Your Response Simulator</h3>
              {isRecording && (
                <span className="flex items-center gap-1.5 text-xs text-rose-400 font-bold animate-pulse">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Recording Mic Input...
                </span>
              )}
            </div>

            <textarea
              rows={4}
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="Speak your response using mic or type your answer here..."
              className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none leading-relaxed"
            />

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleToggleRecord}
                className={`px-6 py-3 rounded-2xl font-bold text-xs flex items-center space-x-2 shadow-lg transition-all ${
                  isRecording
                    ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/30'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                }`}
              >
                {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span>{isRecording ? 'Stop & Evaluate Answer' : 'Start Mic Recording'}</span>
              </button>

              <button
                onClick={handleToggleRecord}
                className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-all"
              >
                Submit Text Answer
              </button>
            </div>
          </div>

          {/* AI Score Card */}
          {evaluation && (
            <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950/50 via-slate-900 to-purple-950/50 border border-indigo-500/30 space-y-4 shadow-2xl animate-in fade-in slide-in-from-bottom-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center font-extrabold text-emerald-400 text-lg">
                    {evaluation.score}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-100">AI Performance Evaluation</h4>
                    <p className="text-xs text-emerald-400 font-semibold">Exceeds Senior Benchmark</p>
                  </div>
                </div>
                <Sparkles className="w-6 h-6 text-amber-400" />
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-bold text-slate-300 block mb-1">STAR Method Breakdown:</span>
                  <p className="text-slate-400 bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 leading-relaxed">
                    {evaluation.starMatch}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-200">
                    <span className="font-bold block mb-1">Key Strengths:</span>
                    <ul className="space-y-1 text-[11px] list-disc list-inside">
                      {evaluation.strengths.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 text-amber-200">
                    <span className="font-bold block mb-1">Areas to Polish:</span>
                    <ul className="space-y-1 text-[11px] list-disc list-inside">
                      {evaluation.improvements.map((imp, i) => (
                        <li key={i}>{imp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
