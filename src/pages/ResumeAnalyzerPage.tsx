import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockResumeScore } from '../data/mockData';
import { 
  FileText, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw,
  Check,
  X
} from 'lucide-react';

export const ResumeAnalyzerPage: React.FC = () => {
  const { targetRole } = useApp();
  const [isScanning, setIsScanning] = useState(false);
  const [fileName, setFileName] = useState<string | null>('Alex_Morgan_Resume_2026.pdf');
  const [activeTab, setActiveTab] = useState<'Critique' | 'Keywords' | 'Editor'>('Critique');
  const [resumeText, setResumeText] = useState(
    `ALEX MORGAN\nFull Stack Developer | alex.morgan@example.com\n\nEXPERIENCE:\n• Architected production RAG pipelines serving 100k daily OpenAI requests with 99.9% uptime.\n• Spearheaded React & TypeScript frontend migration reducing bundle size by 35%.\n• Managed PostgreSQL vector index partitions and Redis caching layers.`
  );

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      setIsScanning(true);
      setTimeout(() => setIsScanning(false), 1500);
    }
  };

  const handleReScan = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 1200);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <FileText className="w-8 h-8 text-purple-400" />
            <span>ATS Resume Analyzer & Builder</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Evaluating alignment against target role: <span className="text-indigo-400 font-bold">{targetRole.title}</span>.
          </p>
        </div>

        <button
          onClick={handleReScan}
          disabled={isScanning}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 flex items-center space-x-2 transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'Analyzing CV...' : 'Re-Analyze Resume'}</span>
        </button>
      </div>

      {/* Upload & Score Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Upload Zone & Score Cards */}
        <div className="space-y-6">
          
          {/* File Upload Zone */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
            <label className="border-2 border-dashed border-slate-700 hover:border-purple-500 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all bg-slate-800/40">
              <UploadCloud className="w-10 h-10 text-purple-400 mb-2 animate-bounce" />
              <span className="text-xs font-bold text-slate-200">Upload PDF / DOCX Resume</span>
              <span className="text-[10px] text-slate-400 mt-1">Maximum file size 10MB</span>
              <input type="file" onChange={handleUpload} accept=".pdf,.docx,.txt" className="hidden" />
            </label>

            {fileName && (
              <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs flex items-center justify-between text-slate-300">
                <span className="truncate font-semibold">{fileName}</span>
                <span className="text-[10px] text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10">Parsed ✓</span>
              </div>
            )}
          </div>

          {/* ATS Score Radial Overview */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-950/40 via-slate-900 to-indigo-950/40 border border-purple-500/20 text-center space-y-4 shadow-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Overall ATS Score</h3>
            
            <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="52" stroke="currentColor" strokeWidth="10" className="text-slate-800" fill="transparent" />
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-purple-400"
                  strokeDasharray={326}
                  strokeDashoffset={326 - (326 * mockResumeScore.overallScore) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <span className="absolute font-extrabold text-3xl text-white">{mockResumeScore.overallScore}</span>
            </div>

            <p className="text-xs text-slate-300 font-medium">Strong match for Senior AI Architect positions.</p>

            {/* Metric Breakdown Grid */}
            <div className="grid grid-cols-2 gap-2 text-left pt-2">
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 font-semibold block">ATS Match</span>
                <span className="font-bold text-emerald-400 text-sm">{mockResumeScore.atsCompatibility}%</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 font-semibold block">Impact Metrics</span>
                <span className="font-bold text-amber-400 text-sm">{mockResumeScore.impactScore}%</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 font-semibold block">Skills Coverage</span>
                <span className="font-bold text-indigo-400 text-sm">{mockResumeScore.skillsScore}%</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <span className="text-[10px] text-slate-400 font-semibold block">Formatting</span>
                <span className="font-bold text-purple-400 text-sm">{mockResumeScore.formattingScore}%</span>
              </div>
            </div>

          </div>

        </div>

        {/* Right Col: AI Feedback Tabs & Interactive Editor */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Sub-Nav Tabs */}
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            {(['Critique', 'Keywords', 'Editor'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab === 'Critique' && 'AI Action Critique'}
                {tab === 'Keywords' && 'Keyword Density Match'}
                {tab === 'Editor' && 'Live Resume Text Fixer'}
              </button>
            ))}
          </div>

          {/* Tab 1: AI Critique */}
          {activeTab === 'Critique' && (
            <div className="space-y-4 animate-in fade-in">
              {mockResumeScore.critique.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border space-y-2 ${
                    item.type === 'positive'
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                      : 'bg-amber-950/20 border-amber-500/30 text-amber-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                      {item.type === 'positive' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                      )}
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-semibold">{item.message}</p>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                    <span className="font-bold text-indigo-400 block mb-1">AI Recommendation:</span>
                    {item.suggestion}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Keyword Density */}
          {activeTab === 'Keywords' && (
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 animate-in fade-in">
              <div>
                <h3 className="text-sm font-bold text-slate-100 mb-2 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Matched Keywords ({mockResumeScore.matchedKeywords.length})</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {mockResumeScore.matchedKeywords.map((kw, i) => (
                    <span key={i} className="text-xs px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold flex items-center gap-1">
                      ✓ {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-100 mb-2 flex items-center gap-2">
                  <X className="w-4 h-4 text-rose-400" />
                  <span>Missing High-Impact Keywords ({mockResumeScore.missingKeywords.length})</span>
                </h3>
                <p className="text-xs text-slate-400 mb-3">Add these keywords to your bullet points to boost your ATS match score above 90%.</p>
                <div className="flex flex-wrap gap-2">
                  {mockResumeScore.missingKeywords.map((kw, i) => (
                    <span key={i} className="text-xs px-3 py-1 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 font-semibold flex items-center gap-1">
                      + Add "{kw}"
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Interactive Editor */}
          {activeTab === 'Editor' && (
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-100">Live Resume Bullet Point Fixer</h3>
                <span className="text-[10px] text-indigo-400 font-bold">Auto-formatting Active</span>
              </div>
              <textarea
                rows={8}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-mono text-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none leading-relaxed"
              />
              <button
                onClick={handleReScan}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all"
              >
                Re-Score Edited Text
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
