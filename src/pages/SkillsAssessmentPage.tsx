import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BrainCircuit, 
  Sparkles, 
  BookOpen, 
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';

export const SkillsAssessmentPage: React.FC = () => {
  const { user } = useApp();
  const [activeQuizStep, setActiveQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);

  const quizQuestions = [
    {
      q: 'Which index structure provides the highest recall efficiency for vector similarity search at the cost of higher RAM memory?',
      options: ['IVF-PQ (Inverted File Product Quantization)', 'HNSW (Hierarchical Navigable Small World)', 'Flat L2 Bruteforce', 'LSH (Locality Sensitive Hashing)'],
      correct: 1
    },
    {
      q: 'What is the primary function of Reciprocal Rank Fusion (RRF) in RAG search systems?',
      options: ['Compressing text embeddings', 'Combining keyword BM25 and vector similarity ranks', 'Quantizing float32 tensors to int8', 'Validating OpenAPI schemas'],
      correct: 1
    },
    {
      q: 'In React, what hook is best suited for memoizing expensive multi-file calculations across renders?',
      options: ['useCallback', 'useMemo', 'useEffect', 'useRef'],
      correct: 1
    }
  ];

  const radarData = user.skills.map(s => ({
    subject: s.name,
    Current: s.currentScore,
    Target: s.targetScore
  }));

  const handleSelectAnswer = (optionIdx: number) => {
    const nextAnswers = [...selectedAnswers, optionIdx];
    setSelectedAnswers(nextAnswers);

    if (activeQuizStep < quizQuestions.length - 1) {
      setActiveQuizStep(activeQuizStep + 1);
    } else {
      let correctCount = 0;
      nextAnswers.forEach((ans, i) => {
        if (ans === quizQuestions[i].correct) correctCount++;
      });
      setQuizScore(Math.round((correctCount / quizQuestions.length) * 100));
    }
  };

  const resetQuiz = () => {
    setActiveQuizStep(0);
    setQuizScore(null);
    setSelectedAnswers([]);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <BrainCircuit className="w-8 h-8 text-blue-400" />
            <span>Skills Diagnostic & Radar Assessment</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Compare your real-time skill scores against the Senior AI Solutions Architect benchmark.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Radar Chart Card */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100">Current vs Target Skill Radar</h3>
            <span className="text-xs text-indigo-400 font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
              Benchmark Analysis
            </span>
          </div>

          <div className="h-80 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" fontSize={10} />
                <Radar name="Current Proficiency" dataKey="Current" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
                <Radar name="Target Senior Benchmark" dataKey="Target" stroke="#8338ec" fill="#8338ec" fillOpacity={0.2} />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Diagnostic Quiz Module */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>AI Technical Skills Verifier</span>
              </h3>
              {quizScore === null && (
                <span className="text-xs text-slate-400 font-semibold">
                  Question {activeQuizStep + 1} of {quizQuestions.length}
                </span>
              )}
            </div>

            {quizScore === null ? (
              <div className="space-y-4">
                <p className="text-sm font-bold text-slate-100 leading-relaxed">
                  {quizQuestions[activeQuizStep].q}
                </p>

                <div className="space-y-2">
                  {quizQuestions[activeQuizStep].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectAnswer(idx)}
                      className="w-full text-left p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 hover:border-indigo-500/60 hover:bg-slate-800 text-xs text-slate-200 transition-all font-medium flex items-center justify-between group"
                    >
                      <span>{option}</span>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-6 space-y-4 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto text-2xl font-extrabold">
                  {quizScore}%
                </div>
                <h4 className="text-lg font-bold text-slate-100">Verification Quiz Complete!</h4>
                <p className="text-xs text-slate-300 max-w-sm mx-auto">
                  Your response accuracy confirms high competence in Vector Retrieval and RAG Architecture.
                </p>
                <button
                  onClick={resetQuiz}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold inline-flex items-center space-x-2 transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Verification Quiz</span>
                </button>
              </div>
            )}
          </div>

          {/* Micro Learning Recommendation */}
          <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/20 text-xs space-y-2">
            <span className="font-bold text-indigo-300 flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-amber-400" /> Recommended Micro-Course:
            </span>
            <p className="text-slate-300">"Advanced HNSW Vector Indexing & Memory Optimization in Production"</p>
          </div>
        </div>

      </div>

    </div>
  );
};
