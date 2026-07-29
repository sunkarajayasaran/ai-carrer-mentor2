import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { JobApplication } from '../types';
import { 
  Kanban, 
  Plus, 
  Building2, 
  MapPin, 
  DollarSign, 
  Trash2
} from 'lucide-react';

export const JobTrackerPage: React.FC = () => {
  const { jobApplications, updateJobStage, deleteJobApplication, addJobApplication } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New Job Form State
  const [company, setCompany] = useState('');
  const [title, setTitle] = useState('');
  const [salary, setSalary] = useState('');
  const [location] = useState('San Francisco, CA / Remote');
  const [stage, setStage] = useState<JobApplication['stage']>('Saved');

  const stages: JobApplication['stage'][] = ['Saved', 'Applied', 'Interviewing', 'Offer', 'Rejected'];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !title) return;

    addJobApplication({
      company,
      title,
      salary: salary || '$180,000 - $220,000',
      location,
      stage,
      appliedDate: new Date().toISOString().split('T')[0],
      notes: 'Added via AI Career Mentor Kanban Board.',
      logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100'
    });

    setCompany('');
    setTitle('');
    setSalary('');
    setShowAddModal(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <Kanban className="w-8 h-8 text-blue-400" />
            <span>Kanban Job Application Tracker</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Organize your career search pipeline from saved postings to offer negotiations.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Application</span>
        </button>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {stages.map((stg) => {
          const colJobs = jobApplications.filter(j => j.stage === stg);

          return (
            <div key={stg} className="bg-slate-900/90 border border-slate-800/80 rounded-3xl p-4 flex flex-col space-y-4 min-w-[240px]">
              
              {/* Column Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${
                    stg === 'Saved' ? 'bg-slate-400' :
                    stg === 'Applied' ? 'bg-blue-400' :
                    stg === 'Interviewing' ? 'bg-amber-400' :
                    stg === 'Offer' ? 'bg-emerald-400' : 'bg-rose-400'
                  }`} />
                  {stg}
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                  {colJobs.length}
                </span>
              </div>

              {/* Cards list */}
              <div className="space-y-3 flex-1">
                {colJobs.map((job) => (
                  <div
                    key={job.id}
                    className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700/70 hover:border-indigo-500/50 space-y-3 shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-xs text-white leading-snug">{job.title}</h4>
                        <p className="text-[11px] text-indigo-400 font-semibold flex items-center gap-1 mt-0.5">
                          <Building2 className="w-3 h-3" /> {job.company}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteJobApplication(job.id)}
                        className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                        title="Remove job"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[10px] text-slate-400 space-y-1">
                      <p className="flex items-center gap-1"><MapPin className="w-3 h-3 text-slate-500" /> {job.location}</p>
                      <p className="flex items-center gap-1 font-bold text-slate-300"><DollarSign className="w-3 h-3 text-emerald-400" /> {job.salary}</p>
                    </div>

                    {job.notes && (
                      <p className="text-[10px] text-slate-400 bg-slate-900/60 p-2 rounded-lg border border-slate-800 italic line-clamp-2">
                        "{job.notes}"
                      </p>
                    )}

                    {/* Move Stage Selector */}
                    <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between">
                      <span className="text-[9px] text-slate-500 font-bold uppercase">Move Stage</span>
                      <select
                        value={job.stage}
                        onChange={(e) => updateJobStage(job.id, e.target.value as any)}
                        className="bg-slate-900 border border-slate-700 text-[10px] text-slate-200 rounded-lg px-2 py-1 focus:outline-none"
                      >
                        {stages.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          );
        })}
      </div>

      {/* Add Job Application Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-white text-base">Add Job Application</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white font-bold text-sm">✕</button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Anthropic, Google"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Job Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. AI Solutions Engineer"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Target Salary</label>
                <input
                  type="text"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="e.g. $190,000 - $230,000"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Initial Stage</label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  {stages.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500 shadow-lg shadow-indigo-600/30"
                >
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
