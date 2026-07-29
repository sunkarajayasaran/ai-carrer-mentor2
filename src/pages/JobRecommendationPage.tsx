import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  MapPin, 
  DollarSign, 
  Building, 
  CheckCircle2, 
  Send
} from 'lucide-react';

export const JobRecommendationPage: React.FC = () => {
  const { user, addJobApplication } = useApp();
  const [filterRemote, setFilterRemote] = useState(false);
  const [filterInternship, setFilterInternship] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);

  const mockRecommendedJobs = [
    {
      id: 'j1',
      title: 'Senior AI Solutions Architect',
      company: 'Anthropic',
      logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
      location: 'San Francisco, CA (Hybrid)',
      salary: '$190,000 - $240,000 / yr',
      matchScore: 96,
      isRemote: false,
      isInternship: false,
      experience: 'Senior (4+ Yrs)',
      matchingSkills: ['PyTorch', 'Vector Search', 'System Architecture', 'AWS Bedrock'],
      description: 'Lead AI systems design, build Pinecone RAG search pipelines, and partner with frontier research teams.'
    },
    {
      id: 'j2',
      title: 'Staff Full Stack Developer - AI Tools',
      company: 'Vercel',
      logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=100',
      location: 'Remote',
      salary: '$175,000 - $220,000 / yr',
      matchScore: 91,
      isRemote: true,
      isInternship: false,
      experience: 'Senior',
      matchingSkills: ['React 19', 'Next.js', 'TypeScript', 'Node.js'],
      description: 'Build Next.js AI SDK components, optimize Vercel AI gateway latency, and engage developer community.'
    },
    {
      id: 'j3',
      title: 'AI Engineering Fellow (Internship Track)',
      company: 'OpenAI',
      logo: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=100',
      location: 'San Francisco, CA (Onsite)',
      salary: '$110,000 - $130,000 (Prorated)',
      matchScore: 88,
      isRemote: false,
      isInternship: true,
      experience: 'Entry / Student',
      matchingSkills: ['Python', 'LLM Fine-tuning', 'Eval Frameworks'],
      description: 'Accelerated 6-month AI research fellowship working directly on agent benchmarks.'
    },
    {
      id: 'j4',
      title: 'Principal Cloud & DevOps Architect',
      company: 'Databricks',
      logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=100',
      location: 'Remote (US)',
      salary: '$180,000 - $230,000 / yr',
      matchScore: 84,
      isRemote: true,
      isInternship: false,
      experience: 'Lead',
      matchingSkills: ['Kubernetes', 'Terraform', 'AWS', 'Security'],
      description: 'Architect multi-tenant Kubernetes model serving infrastructure for enterprise analytics.'
    }
  ];

  const handleApply = (job: typeof mockRecommendedJobs[0]) => {
    addJobApplication({
      company: job.company,
      logo: job.logo,
      title: job.title,
      location: job.location,
      salary: job.salary,
      stage: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      notes: `Applied via AI Match score (${job.matchScore}%).`
    });
    setAppliedJobs(prev => [...prev, job.id]);
  };

  const filteredJobs = mockRecommendedJobs.filter(job => {
    if (filterRemote && !job.isRemote) return false;
    if (filterInternship && !job.isInternship) return false;
    return true;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold mb-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>AI Match Engine & Job Finder</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">AI Job Recommendations</h1>
          <p className="text-xs text-slate-400 mt-1">
            Personalized matches based on your verified skills, experience level, and career preferences.
          </p>
        </div>

        {/* Filter Toggles */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setFilterRemote(!filterRemote)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              filterRemote ? 'bg-indigo-600 border-indigo-500 text-white shadow' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Remote Jobs Only
          </button>

          <button
            onClick={() => setFilterInternship(!filterInternship)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              filterInternship ? 'bg-purple-600 border-purple-500 text-white shadow' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Internships Only
          </button>
        </div>
      </div>

      {/* User Profile Match Signal Card */}
      <div className="p-4 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-indigo-500/40" />
          <div>
            <h3 className="font-extrabold text-white text-base">{user.name}</h3>
            <p className="text-xs text-slate-400">Targeting <span className="text-indigo-300 font-bold">{user.targetRole}</span> ({user.experienceLevel} Level)</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold text-slate-400">Verified Skills:</span>
          <div className="flex flex-wrap gap-1.5">
            {user.skills.slice(0, 4).map((s, idx) => (
              <span key={idx} className="px-2.5 py-0.5 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[10px] font-bold">
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map((job) => {
          const isApplied = appliedJobs.includes(job.id);

          return (
            <div
              key={job.id}
              className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/60 shadow-xl transition-all space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-2xl object-cover border border-slate-700" />
                    <div>
                      <h3 className="font-extrabold text-base text-white">{job.title}</h3>
                      <p className="text-xs text-indigo-400 font-bold flex items-center gap-1">
                        <Building className="w-3.5 h-3.5" /> {job.company}
                      </p>
                    </div>
                  </div>

                  <div className="px-3 py-1 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-extrabold text-xs">
                    {job.matchScore}% Match
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {job.description}
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="text-slate-300 font-semibold truncate">{job.location}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span className="text-emerald-300 font-bold truncate">{job.salary}</span>
                  </div>
                </div>

                {/* Matching Skills */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Matching Skill Keywords:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {job.matchingSkills.map((sk, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-semibold text-[10px]">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Apply Footer */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-semibold">{job.experience}</span>
                <button
                  onClick={() => handleApply(job)}
                  disabled={isApplied}
                  className={`px-5 py-2 rounded-xl font-extrabold text-xs transition-all flex items-center space-x-2 ${
                    isApplied
                      ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25'
                  }`}
                >
                  {isApplied ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  <span>{isApplied ? 'Application Sent' : 'Quick AI Apply'}</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
