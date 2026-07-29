import React, { useState } from 'react';
import { 
  Check, 
  Sparkles, 
  ChevronDown
} from 'lucide-react';

export const PricingPage: React.FC = () => {
  const [annualBilling, setAnnualBilling] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Can I switch or cancel my plan anytime?',
      a: 'Yes! You can upgrade, downgrade, or cancel your subscription at any time directly from your Settings page with zero penalty fees.'
    },
    {
      q: 'How realistic are the AI mock interview simulations?',
      a: 'Our AI model is fine-tuned on real interview questions and rubric scoring matrices used by Anthropic, OpenAI, Google, Meta, and top AI startups.'
    },
    {
      q: 'Is my uploaded resume data kept private?',
      a: 'Absolutely. All resume parsing and ATS analysis are processed with enterprise-grade AES-256 encryption. We never train public models on your personal documents.'
    }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Transparent Pricing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
          Invest in Your Career Acceleration
        </h1>
        <p className="text-slate-400 text-sm">
          Unlock unlimited AI interview prep, real-time ATS resume scoring, and custom salary negotiation scripts.
        </p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center space-x-3 pt-4">
          <span className={`text-xs font-bold ${!annualBilling ? 'text-white' : 'text-slate-400'}`}>Monthly Billing</span>
          <button
            onClick={() => setAnnualBilling(!annualBilling)}
            className="w-14 h-8 rounded-full bg-slate-800 border border-slate-700 p-1 relative transition-colors focus:outline-none"
          >
            <div className={`w-6 h-6 rounded-full bg-indigo-600 transition-transform ${annualBilling ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <span className={`text-xs font-bold flex items-center gap-1.5 ${annualBilling ? 'text-white' : 'text-slate-400'}`}>
            <span>Annual Billing</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-extrabold">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Tier 1: Free */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase text-slate-400">Free Tier</span>
            <h3 className="text-2xl font-extrabold text-white">Starter Explorer</h3>
            <div className="flex items-baseline space-x-1">
              <span className="text-4xl font-extrabold text-white">$0</span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>
            <p className="text-xs text-slate-400">Basic career roadmap and exploration for beginners.</p>

            <ul className="space-y-3 pt-4 text-xs text-slate-300 border-t border-slate-800">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>14 Career Path Roadmaps</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Basic Skills Diagnostic</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>5 AI Chat Messages / day</span></li>
              <li className="flex items-center space-x-2 text-slate-500"><span className="w-4 text-center">✕</span><span>1 Resume Scan / month</span></li>
            </ul>
          </div>

          <button className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-all">
            Get Started Free
          </button>
        </div>

        {/* Tier 2: Pro (Featured) */}
        <div className="p-8 rounded-3xl bg-gradient-to-b from-indigo-950/80 via-slate-900 to-purple-950/80 border-2 border-indigo-500 flex flex-col justify-between space-y-6 shadow-2xl relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-extrabold text-[10px] tracking-wider uppercase shadow-lg">
            Most Popular
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold uppercase text-indigo-400">Career Pro</span>
            <h3 className="text-2xl font-extrabold text-white">AI Mentor Pass</h3>
            <div className="flex items-baseline space-x-1">
              <span className="text-4xl font-extrabold text-white">
                ${annualBilling ? '19' : '24'}
              </span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>
            <p className="text-xs text-indigo-200">Everything needed to land senior roles and maximize offers.</p>

            <ul className="space-y-3 pt-4 text-xs text-slate-200 border-t border-slate-800">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Unlimited AI Mentor Chat</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Unlimited ATS Resume Scans</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Unlimited Mock Interviews</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Salary Negotiation Scripts</span></li>
            </ul>
          </div>

          <button className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs shadow-xl shadow-indigo-600/30 transition-all">
            Upgrade to Pro Pass
          </button>
        </div>

        {/* Tier 3: Executive */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase text-purple-400">Executive</span>
            <h3 className="text-2xl font-extrabold text-white">1-on-1 Coach Combo</h3>
            <div className="flex items-baseline space-x-1">
              <span className="text-4xl font-extrabold text-white">
                ${annualBilling ? '79' : '99'}
              </span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>
            <p className="text-xs text-slate-400">For Principal / VP level candidates needing expert human review.</p>

            <ul className="space-y-3 pt-4 text-xs text-slate-300 border-t border-slate-800">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Everything in Pro Pass</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Monthly 1-on-1 Human Coach Call</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-emerald-400" /><span>Custom Portfolio Review</span></li>
            </ul>
          </div>

          <button className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-all">
            Contact Sales
          </button>
        </div>

      </div>

      {/* FAQ Accordion Section */}
      <div className="max-w-3xl mx-auto space-y-6 pt-8">
        <h3 className="text-2xl font-extrabold text-white text-center">Frequently Asked Questions</h3>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 cursor-pointer"
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
            >
              <div className="flex items-center justify-between font-bold text-sm text-slate-100">
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </div>
              {openFaq === idx && (
                <p className="text-xs text-slate-400 leading-relaxed mt-3 pt-3 border-t border-slate-800">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
