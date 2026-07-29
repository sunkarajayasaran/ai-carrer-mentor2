import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Briefcase, 
  Award, 
  Target, 
  Globe, 
  BrainCircuit
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const OnboardingPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const { updateProfile, setActiveTab, user } = useApp();
  const navigate = useNavigate();

  // Form State
  const [currentRole, setCurrentRole] = useState(user.title);
  const [experienceLevel, setExperienceLevel] = useState(user.experienceLevel);
  const [targetRole, setTargetRole] = useState(user.targetRole);
  const [location, setLocation] = useState(user.location);
  const [selectedDomain, setSelectedDomain] = useState('Artificial Intelligence / ML');
  const [primaryGoal, setPrimaryGoal] = useState('Promote to Senior / Architect Role');

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Complete Onboarding
      updateProfile({
        title: currentRole,
        experienceLevel: experienceLevel as any,
        targetRole: targetRole,
        location: location
      });

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore fallback
      }

      setActiveTab('dashboard');
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 relative">
        
        {/* Step Indicator Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Career Assessment Wizard</span>
            </span>
            <span>Step {step} of 4</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Current Background */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-400" />
                <span>Tell us about your current position</span>
              </h3>
              <p className="text-xs text-slate-400">This helps us gauge your foundational technical skills.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Current Job Title</label>
                <input
                  type="text"
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  placeholder="e.g. Full Stack Developer, Software Engineer"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Experience Level</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {['Entry', 'Mid', 'Senior', 'Lead'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setExperienceLevel(lvl as any)}
                      className={`p-3 rounded-xl text-xs font-bold border transition-all ${
                        experienceLevel === lvl
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Work Location</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. San Francisco, CA (Hybrid / Remote)"
                    className="w-full pl-9 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Target Career Goals */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-400" />
                <span>Select Your Target Role & Domain</span>
              </h3>
              <p className="text-xs text-slate-400">Our AI model will craft a roadmap specifically for this position.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Role Title</label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Senior AI Solutions Architect"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Primary Domain Focus</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Artificial Intelligence / ML',
                    'Cloud Infrastructure & DevOps',
                    'Full Stack Engineering',
                    'Product Management'
                  ].map((dom) => (
                    <button
                      key={dom}
                      type="button"
                      onClick={() => setSelectedDomain(dom)}
                      className={`p-3 rounded-xl text-xs font-semibold text-left border transition-all flex items-center justify-between ${
                        selectedDomain === dom
                          ? 'bg-purple-600/30 border-purple-500 text-purple-200'
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span>{dom}</span>
                      {selectedDomain === dom && <CheckCircle2 className="w-4 h-4 text-purple-400" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Skill Self Assessment */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-blue-400" />
                <span>Rate Your Technical Core Confidence</span>
              </h3>
              <p className="text-xs text-slate-400">Rate your current proficiency across core domain competencies.</p>
            </div>

            <div className="space-y-4">
              {user.skills.slice(0, 4).map((skill, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
                    <span>{skill.name}</span>
                    <span className="text-indigo-400">{skill.currentScore}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={skill.currentScore}
                    readOnly
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Primary Objective */}
        {step === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-400" />
                <span>What is your #1 Career Goal right now?</span>
              </h3>
              <p className="text-xs text-slate-400">We will prioritize your dashboard modules to reflect this focus.</p>
            </div>

            <div className="space-y-3">
              {[
                'Promote to Senior / Architect Role',
                'Pass Impending AI & System Design Interviews',
                'Land $200k+ Offer at Tier-1 Tech Company',
                'Optimize Resume for High-Paying Remote Jobs'
              ].map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => setPrimaryGoal(goal)}
                  className={`w-full p-4 rounded-2xl text-xs font-bold text-left border transition-all flex items-center justify-between ${
                    primaryGoal === goal
                      ? 'bg-gradient-to-r from-indigo-900/60 to-purple-900/60 border-indigo-500 text-white shadow-lg'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700/60'
                  }`}
                >
                  <span>{goal}</span>
                  {primaryGoal === goal && <CheckCircle2 className="w-5 h-5 text-indigo-400" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Buttons Nav */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 border ${
              step === 1
                ? 'opacity-40 cursor-not-allowed border-slate-800 text-slate-600'
                : 'border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white text-xs font-bold hover:from-indigo-500 hover:to-blue-500 shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all"
          >
            <span>{step === 4 ? 'Generate My AI Career Plan' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
