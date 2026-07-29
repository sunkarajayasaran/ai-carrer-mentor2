import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { downloadReport } from '../utils/pdfExport';
import { 
  Sparkles, 
  BrainCircuit, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Download, 
  TrendingUp, 
  DollarSign, 
  Award, 
  Zap, 
  RefreshCw,
  Target
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AICareerTestPage: React.FC = () => {
  const { setTargetRole } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const totalSteps = 6;
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Form State
  const [answers, setAnswers] = useState({
    interests: [] as string[],
    favoriteSubjects: [] as string[],
    currentSkills: [] as string[],
    personality: 'Analytical & Problem Solver (INTJ/RIASEC - Investigative)',
    strengths: [] as string[],
    weaknesses: [] as string[],
    careerGoal: 'High Growth & Cutting-Edge Tech'
  });

  const interestOptions = [
    'Artificial Intelligence & Machine Learning',
    'Building Web & Mobile Apps',
    'Data Analysis & Big Data',
    'Cybersecurity & Network Defense',
    'Cloud Architecture & Infrastructure',
    'UI/UX & Product Design',
    'Robotics & Automation',
    'Product & Project Management'
  ];

  const subjectOptions = [
    'Computer Science & Programming',
    'Mathematics & Statistics',
    'System Design & Architecture',
    'Design Thinking & User Psychology',
    'Business & Tech Strategy',
    'Physics & Quantum Computing'
  ];

  const skillOptions = [
    'Python & Data Science',
    'JavaScript / TypeScript / React',
    'SQL & Database Management',
    'Git, Linux & Bash',
    'Cloud Services (AWS / Azure / GCP)',
    'Problem Solving & Algorithms',
    'Public Speaking & Leadership'
  ];

  const strengthOptions = [
    'Logical & Critical Thinking',
    'Fast Self-Learner',
    'Attention to Technical Detail',
    'Creative Visualizing',
    'Team Leadership & Collaboration'
  ];

  const weaknessOptions = [
    'Imposter Syndrome in New Fields',
    'Difficulty Delegating Tasks',
    'Public Speaking Anxiety',
    'Tendency to Over-engineer Solutions'
  ];

  const toggleSelection = (key: 'interests' | 'favoriteSubjects' | 'currentSkills' | 'strengths' | 'weaknesses', option: string) => {
    setAnswers(prev => {
      const current = prev[key];
      if (current.includes(option)) {
        return { ...prev, [key]: current.filter(item => item !== option) };
      } else {
        return { ...prev, [key]: [...current, option] };
      }
    });
  };

  const handleCalculateResults = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowResults(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 2000);
  };

  // Mock Generated Career Recommendations
  const recommendations = [
    {
      role: 'Senior AI Solutions Architect',
      confidenceScore: 96,
      salaryRange: '$185,000 - $240,000 / yr',
      futureDemand: '+38% Annual Growth (Extremely High)',
      requiredSkills: ['Python / PyTorch', 'Vector DBs (Pinecone)', 'RAG Pipelines', 'System Design', 'AWS Bedrock'],
      growthOpportunities: 'Autonomous Agents, Fine-tuning Llama models, Enterprise AI Transformation',
      description: 'Matches your high affinity for AI/ML, problem-solving mindset, and system architecture strengths.'
    },
    {
      role: 'Staff Full-Stack AI Engineer',
      confidenceScore: 89,
      salaryRange: '$165,000 - $215,000 / yr',
      futureDemand: '+32% Annual Growth (Very High)',
      requiredSkills: ['React 19 / Next.js', 'Node.js & Python', 'LangChain / LangGraph', 'TypeScript', 'PostgreSQL'],
      growthOpportunities: 'Leading product tech stacks, launching AI SAAS startups, frontend performance optimization.',
      description: 'Ideal blend for your web engineering background and interest in generative user interfaces.'
    },
    {
      role: 'Cloud & DevOps Solutions Lead',
      confidenceScore: 82,
      salaryRange: '$160,000 - $210,000 / yr',
      futureDemand: '+28% Annual Growth (High)',
      requiredSkills: ['Kubernetes', 'Terraform', 'AWS / GCP Architecture', 'CI/CD Pipelines', 'Zero Trust Security'],
      growthOpportunities: 'Multi-cloud orchestration, DevSecOps leadership, high-availability reliability engineering.',
      description: 'Fits your interest in scalable infrastructure and structured problem-solving.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold">
            <BrainCircuit className="w-4 h-4 text-purple-400" />
            <span>AI Career Assessment & RIASEC Matching</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            AI Career Test & Path Finder
          </h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Answer a few quick questions about your passions, subjects, personality traits, and goals to generate your personalized AI career evaluation.
          </p>
        </div>

        {/* Loading Generator Overlay */}
        {isGenerating && (
          <div className="p-12 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-6 shadow-2xl backdrop-blur-xl animate-pulse">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-xl shadow-indigo-500/30 animate-spin">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-white">Analyzing Your Profile with Gemini AI...</h3>
              <p className="text-xs text-slate-400">Comparing interests, MBTI personality vector, and skill matrix against 50,000+ tech job market requirements.</p>
            </div>
          </div>
        )}

        {/* Assessment Questionnaire Form */}
        {!isGenerating && !showResults && (
          <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-8">
            
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-400">
                <span>Step {step} of {totalSteps}</span>
                <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(step / totalSteps) * 100}%` }}
                />
              </div>
            </div>

            {/* STEP 1: Interests */}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  What tech domains interest you the most?
                </h3>
                <p className="text-xs text-slate-400">Select all that apply.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {interestOptions.map((opt, i) => {
                    const isSelected = answers.interests.includes(opt);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => toggleSelection('interests', opt)}
                        className={`p-3.5 rounded-2xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: Favorite Subjects */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  What are your favorite subjects or study areas?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {subjectOptions.map((opt, i) => {
                    const isSelected = answers.favoriteSubjects.includes(opt);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => toggleSelection('favoriteSubjects', opt)}
                        className={`p-3.5 rounded-2xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-purple-600/20 border-purple-500 text-white shadow-md'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-purple-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: Current Skills */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  What existing skills or languages do you possess?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {skillOptions.map((opt, i) => {
                    const isSelected = answers.currentSkills.includes(opt);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => toggleSelection('currentSkills', opt)}
                        className={`p-3.5 rounded-2xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-500 text-white shadow-md'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: Personality & MBTI */}
            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-emerald-400" />
                  Which personality description fits you best?
                </h3>
                <div className="space-y-3">
                  {[
                    'Analytical & Problem Solver (INTJ / Investigative)',
                    'Creative & Visual Designer (INFP / Artistic)',
                    'Structured & Operational Lead (ESTJ / Conventional)',
                    'Dynamic Communicator & Leader (ENTJ / Enterprising)'
                  ].map((p, idx) => (
                    <label
                      key={idx}
                      className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer text-xs font-semibold ${
                        answers.personality === p
                          ? 'bg-emerald-500/20 border-emerald-500 text-white'
                          : 'bg-slate-800/60 border-slate-700/80 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="personality"
                          checked={answers.personality === p}
                          onChange={() => setAnswers(prev => ({ ...prev, personality: p }))}
                          className="text-emerald-500 focus:ring-emerald-500"
                        />
                        <span>{p}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 5: Strengths & Weaknesses */}
            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 mb-2">Select Your Top Strengths:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {strengthOptions.map((opt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => toggleSelection('strengths', opt)}
                        className={`p-3 rounded-xl border text-xs font-semibold text-left ${
                          answers.strengths.includes(opt)
                            ? 'bg-indigo-600/30 border-indigo-500 text-white'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-200 mb-2">Areas for Growth / Weaknesses:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {weaknessOptions.map((opt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => toggleSelection('weaknesses', opt)}
                        className={`p-3 rounded-xl border text-xs font-semibold text-left ${
                          answers.weaknesses.includes(opt)
                            ? 'bg-rose-500/20 border-rose-500 text-white'
                            : 'bg-slate-800/60 border-slate-700/80 text-slate-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: Career Goals */}
            {step === 6 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  What is your primary career goal for the next 1-3 years?
                </h3>
                <div className="space-y-3">
                  {[
                    'High Growth & Cutting-Edge Tech',
                    'Maximizing Salary & Compensation',
                    'Work-Life Balance & Remote Flexibility',
                    'Leadership & Management Track'
                  ].map((goal, idx) => (
                    <label
                      key={idx}
                      className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer text-xs font-semibold ${
                        answers.careerGoal === goal
                          ? 'bg-blue-600/20 border-blue-500 text-white'
                          : 'bg-slate-800/60 border-slate-700/80 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="careerGoal"
                          checked={answers.careerGoal === goal}
                          onChange={() => setAnswers(prev => ({ ...prev, careerGoal: goal }))}
                          className="text-blue-500 focus:ring-blue-500"
                        />
                        <span>{goal}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-4 border-t border-slate-800">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs hover:bg-slate-700 transition-all flex items-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : <div />}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 shadow-lg shadow-indigo-500/25 transition-all flex items-center space-x-2"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCalculateResults}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-extrabold text-xs hover:from-blue-500 hover:to-purple-500 shadow-xl shadow-indigo-500/30 transition-all flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Generate Career Assessment</span>
                </button>
              )}
            </div>

          </div>
        )}

        {/* RESULTS SCREEN */}
        {showResults && (
          <div id="career-report-content" className="space-y-8 animate-in fade-in zoom-in-95">
            
            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <h3 className="font-bold text-base text-white">Your AI Career Intelligence Report</h3>
                <p className="text-xs text-slate-400">Generated on {new Date().toLocaleDateString()}</p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => downloadReport('AI Career Test Report', 'career-report-content')}
                  className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-indigo-300 hover:bg-slate-700 transition-all flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Report PDF</span>
                </button>

                <button
                  onClick={() => { setShowResults(false); setStep(1); }}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-all flex items-center space-x-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retake Test</span>
                </button>
              </div>
            </div>

            {/* Generated Career Options Cards */}
            <div className="space-y-6">
              {recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/60 shadow-2xl transition-all space-y-6 relative overflow-hidden"
                >
                  {idx === 0 && (
                    <div className="absolute top-0 right-0 px-4 py-1.5 bg-gradient-to-l from-amber-500 to-indigo-600 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider rounded-bl-2xl">
                      ⭐ Top Match #1
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                        {rec.role}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 max-w-xl">{rec.description}</p>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-center p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
                        <span className="text-2xl font-black text-indigo-400">{rec.confidenceScore}%</span>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Confidence</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
                      <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Expected Salary Range
                      </span>
                      <p className="text-sm font-bold text-emerald-300">{rec.salaryRange}</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1">
                      <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-purple-400" /> Future Market Demand
                      </span>
                      <p className="text-sm font-bold text-purple-300">{rec.futureDemand}</p>
                    </div>
                  </div>

                  {/* Required Skills Chips */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-300">Required Skills Matrix:</span>
                    <div className="flex flex-wrap gap-2">
                      {rec.requiredSkills.map((skill, sIdx) => (
                        <span key={sIdx} className="px-3 py-1 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-medium">Opportunities: {rec.growthOpportunities}</span>
                    <button
                      onClick={() => {
                        setTargetRole({
                          id: rec.role.toLowerCase().replace(/ /g, '-'),
                          title: rec.role,
                          category: 'Artificial Intelligence',
                          avgSalary: rec.salaryRange,
                          growthRate: '+38% annual growth',
                          demandLevel: 'Very High',
                          description: rec.description,
                          keySkills: rec.requiredSkills,
                          topCompanies: ['Anthropic', 'OpenAI', 'Google', 'Microsoft'],
                          roadmapOverview: rec.growthOpportunities
                        });
                        navigate('/roadmap');
                      }}
                      className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-all flex items-center gap-2"
                    >
                      <span>Generate Roadmap for this Role</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
