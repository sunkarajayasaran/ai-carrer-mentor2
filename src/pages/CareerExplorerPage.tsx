import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockCareerRoles } from '../data/mockData';
import type { CareerRole } from '../types';
import { 
  Compass, 
  Search, 
  Building2, 
  CheckCircle2, 
  ArrowRight,
  Zap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CareerExplorerPage: React.FC = () => {
  const { setTargetRole, updateProfile, targetRole, setActiveTab } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeRoleModal, setActiveRoleModal] = useState<CareerRole | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const categories = ['All', 'Artificial Intelligence', 'Engineering', 'Product Management', 'Infrastructure'];

  const filteredRoles = mockCareerRoles.filter(role => {
    const matchesCat = selectedCategory === 'All' || role.category === selectedCategory;
    const matchesSearch = role.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          role.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleSelectRole = (role: CareerRole) => {
    setTargetRole(role);
    updateProfile({ targetRole: role.title });
    setToastMessage(`Target Role updated to "${role.title}"!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-emerald-600 text-white font-bold text-xs shadow-2xl flex items-center space-x-2 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-5 h-5" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <Compass className="w-8 h-8 text-indigo-400" />
            <span>Career Path Explorer</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Browse high-demand tech roles, compare salary distributions, and align your learning roadmap.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search roles or skills..."
            className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredRoles.map((role) => {
          const isCurrentTarget = targetRole.id === role.id;

          return (
            <div
              key={role.id}
              className={`p-6 rounded-3xl bg-slate-900 border transition-all flex flex-col justify-between space-y-4 ${
                isCurrentTarget ? 'border-indigo-500 ring-1 ring-indigo-500/50 shadow-2xl' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {role.category}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    role.demandLevel === 'Very High' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-blue-500/10 text-blue-400'
                  }`}>
                    {role.demandLevel} Demand
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-white">{role.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{role.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 font-semibold block">AVG SALARY</span>
                    <span className="font-bold text-slate-100">{role.avgSalary}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 font-semibold block">MARKET GROWTH</span>
                    <span className="font-bold text-emerald-400">{role.growthRate}</span>
                  </div>
                </div>

                {/* Key Skills */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] font-bold text-slate-400">KEY SKILLS DEMANDED:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {role.keySkills.map((sk, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 pt-4 border-t border-slate-800">
                <button
                  onClick={() => setActiveRoleModal(role)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700 transition-all"
                >
                  View Details
                </button>
                <button
                  onClick={() => handleSelectRole(role)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                    isCurrentTarget
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  }`}
                >
                  {isCurrentTarget ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Active Target</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Set as My Target</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Role Details Modal Drawer */}
      {activeRoleModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-xl w-full space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold text-indigo-400 uppercase">{activeRoleModal.category}</span>
                <h3 className="text-2xl font-extrabold text-white">{activeRoleModal.title}</h3>
              </div>
              <button
                onClick={() => setActiveRoleModal(null)}
                className="text-slate-400 hover:text-white font-bold text-sm p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div>
                <h4 className="font-bold text-slate-100 text-sm mb-1">Role Description</h4>
                <p className="leading-relaxed">{activeRoleModal.description}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-100 text-sm mb-1">Roadmap Overview</h4>
                <p className="leading-relaxed text-slate-400">{activeRoleModal.roadmapOverview}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-100 text-sm mb-2">Top Hiring Companies</h4>
                <div className="flex flex-wrap gap-2">
                  {activeRoleModal.topCompanies.map((c, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-semibold flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-indigo-400" /> {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3">
              <button
                onClick={() => setActiveRoleModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleSelectRole(activeRoleModal);
                  setActiveRoleModal(null);
                  setActiveTab('roadmap');
                  navigate('/roadmap');
                }}
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 flex items-center space-x-2"
              >
                <span>Set Target & Generate Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
