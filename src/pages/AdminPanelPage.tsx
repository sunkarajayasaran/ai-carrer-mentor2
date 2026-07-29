import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  BookOpen, 
  Briefcase, 
  FileText, 
  BarChart2, 
  Award, 
  Bell, 
  CheckCircle2, 
  Trash2, 
  Plus
} from 'lucide-react';

export const AdminPanelPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'users' | 'courses' | 'jobs' | 'blogs' | 'certificates' | 'notifications'>('analytics');

  const mockUsers = [
    { id: 'u1', name: 'Alex Morgan', email: 'alex@example.com', role: 'Student', status: 'Active' },
    { id: 'u2', name: 'Sarah Jenkins', email: 'sarah@example.com', role: 'Candidate', status: 'Active' },
    { id: 'u3', name: 'David Chen', email: 'david@example.com', role: 'Admin', status: 'Active' }
  ];

  const mockPendingCertificates = [
    { id: 'cert1', student: 'Alex Morgan', course: 'Pinecone Vector Architecture', date: '2026-07-28' },
    { id: 'cert2', student: 'Priya Sharma', course: 'AWS Cloud AI Foundations', date: '2026-07-29' }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-bold mb-2">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            <span>Platform Administrative Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Admin Management Panel</h1>
          <p className="text-xs text-slate-400 mt-1">Manage users, course catalog, job postings, blog articles, certificate approvals, and analytics.</p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300">
          Role: System Administrator
        </div>
      </div>

      {/* Admin Tabs Bar */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-800 no-scrollbar">
        {[
          { id: 'analytics', label: 'View Analytics', icon: BarChart2 },
          { id: 'users', label: 'Manage Users', icon: Users },
          { id: 'courses', label: 'Manage Courses', icon: BookOpen },
          { id: 'jobs', label: 'Manage Jobs', icon: Briefcase },
          { id: 'blogs', label: 'Manage Blogs', icon: FileText },
          { id: 'certificates', label: 'Approve Certificates', icon: Award },
          { id: 'notifications', label: 'Broadcast Notifications', icon: Bell }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap border transition-all flex items-center space-x-2 ${
                isActive
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Total Registered Users</span>
              <p className="text-3xl font-black text-white">154,820</p>
              <p className="text-xs text-emerald-400 font-bold">+14% this month</p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Career Tests Completed</span>
              <p className="text-3xl font-black text-indigo-400">420,150</p>
              <p className="text-xs text-indigo-300 font-bold">96% Completion Rate</p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Active Job Postings</span>
              <p className="text-3xl font-black text-purple-400">1,240</p>
              <p className="text-xs text-purple-300 font-bold">Top Match: AI & Fullstack</p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Certificates Issued</span>
              <p className="text-3xl font-black text-emerald-400">18,920</p>
              <p className="text-xs text-emerald-300 font-bold">Verified on LinkedIn</p>
            </div>
          </div>
        </div>
      )}

      {/* Users Management */}
      {activeTab === 'users' && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl animate-in fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-white text-base">Platform Users</h3>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Add User
            </button>
          </div>

          <div className="divide-y divide-slate-800 text-xs">
            {mockUsers.map(u => (
              <div key={u.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">{u.name}</p>
                  <p className="text-slate-400 text-[11px]">{u.email}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-1 rounded-full bg-slate-800 text-indigo-300 font-bold text-[10px]">{u.role}</span>
                  <button className="text-rose-400 hover:text-rose-300"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certificate Approval Queue */}
      {activeTab === 'certificates' && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl animate-in fade-in">
          <h3 className="font-extrabold text-white text-base">Pending Certificate Approvals</h3>
          <div className="space-y-3">
            {mockPendingCertificates.map(cert => (
              <div key={cert.id} className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-white">{cert.course}</p>
                  <p className="text-slate-400 text-[11px]">Student: {cert.student} • Completed {cert.date}</p>
                </div>
                <button className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-500 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Approve & Issue
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
