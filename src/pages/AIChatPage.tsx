import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  Bookmark, 
  Copy, 
  Check, 
  Briefcase, 
  Mic, 
  FileText, 
  DollarSign
} from 'lucide-react';

export const AIChatPage: React.FC = () => {
  const { chatMessages, addChatMessage, targetRole, user } = useApp();
  const [inputText, setInputText] = useState('');
  const [activePersona, setActivePersona] = useState<'Coach' | 'Interviewer' | 'Resume' | 'Negotiator'>('Coach');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    addChatMessage(inputText, 'user');
    setInputText('');
  };

  const handlePromptClick = (text: string) => {
    addChatMessage(text, 'user');
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const personas = [
    { id: 'Coach', name: 'Career Coach', icon: Briefcase, color: 'text-indigo-400', desc: 'Strategy & Goal Planning' },
    { id: 'Interviewer', name: 'Tech Interviewer', icon: Mic, color: 'text-purple-400', desc: 'System Design & STAR Mock Tests' },
    { id: 'Resume', name: 'Resume Specialist', icon: FileText, color: 'text-blue-400', desc: 'ATS Keyword & Bullet Fixes' },
    { id: 'Negotiator', name: 'Offer Negotiator', icon: DollarSign, color: 'text-emerald-400', desc: 'Salary & Equity Scripting' },
  ];

  const quickPrompts = [
    'How do I structure my elevator pitch for Senior AI Architect?',
    'Give me a System Design interview mock question on RAG pipelines',
    'Review my salary counter-proposal script for $210k target',
    'What skills are missing for my 90% readiness target score?'
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 h-[calc(100vh-5rem)] flex flex-col font-sans">
      
      {/* Header & Persona Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800 flex-shrink-0">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Bot className="w-7 h-7 text-indigo-400" />
            <span>AI Career Mentor Chat</span>
          </h1>
          <p className="text-xs text-slate-400">
            Conversational mentor customized for <span className="text-indigo-300 font-semibold">{targetRole.title}</span>.
          </p>
        </div>

        {/* Personas Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0">
          {personas.map((p) => {
            const Icon = p.icon;
            const isSelected = activePersona === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActivePersona(p.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all flex-shrink-0 ${
                  isSelected
                    ? 'bg-slate-800 border border-indigo-500 text-white shadow-md'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${p.color}`} />
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Prompt Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 flex-shrink-0 no-scrollbar">
        <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 flex-shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Quick Prompts:
        </span>
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handlePromptClick(prompt)}
            className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-300 hover:bg-slate-700 hover:text-white text-xs whitespace-nowrap transition-all"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages Stream Container */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 bg-slate-900/60 border border-slate-800/80 rounded-3xl p-4 sm:p-6 shadow-inner">
        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isUser ? 'bg-indigo-600 text-white' : 'bg-gradient-to-tr from-purple-600 to-blue-600 text-white shadow-md'
              }`}>
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Content Bubble */}
              <div className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed space-y-2 relative group ${
                isUser
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none'
              }`}>
                <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-700/50 pb-1.5 mb-2">
                  <span className="font-semibold text-slate-300">
                    {isUser ? user.name : `AI Mentor (${activePersona})`}
                  </span>
                  <span>{msg.timestamp}</span>
                </div>

                <div className="whitespace-pre-wrap font-sans text-xs">
                  {msg.text}
                </div>

                {/* Message Toolbar */}
                {!isUser && (
                  <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-700/40 text-slate-400">
                    <button
                      onClick={() => handleCopy(msg.id, msg.text)}
                      className="p-1 hover:text-white transition-colors"
                      title="Copy response"
                    >
                      {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => toggleBookmark(msg.id)}
                      className="p-1 hover:text-white transition-colors"
                      title="Save response"
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${bookmarkedIds.includes(msg.id) ? 'text-amber-400 fill-amber-400' : ''}`} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {/* Chat Input Bar */}
      <form onSubmit={handleSend} className="relative flex-shrink-0">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Ask AI ${activePersona} about your career, interviews, or resume...`}
          className="w-full pl-5 pr-14 py-3.5 bg-slate-900 border border-slate-700 rounded-2xl text-slate-100 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-xl"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-40 transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
