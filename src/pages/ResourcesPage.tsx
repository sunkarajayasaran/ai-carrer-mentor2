import React, { useState } from 'react';
import { 
  BookOpen, 
  Video, 
  FileText, 
  GraduationCap, 
  CheckSquare, 
  Book, 
  Award, 
  Search, 
  ExternalLink,
  Sparkles
} from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('AI');
  const [activeType, setActiveType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'Programming',
    'Cybersecurity',
    'AI',
    'Machine Learning',
    'Cloud',
    'Data Science',
    'UI/UX',
    'Business',
    'Digital Marketing'
  ];

  const resourceTypes = [
    { id: 'All', label: 'All Resources', icon: Sparkles },
    { id: 'Videos', label: 'Videos', icon: Video },
    { id: 'Notes', label: 'Notes', icon: FileText },
    { id: 'Courses', label: 'Courses', icon: GraduationCap },
    { id: 'Practice Tests', label: 'Practice Tests', icon: CheckSquare },
    { id: 'Books', label: 'Books', icon: Book },
    { id: 'Certificates', label: 'Certificates', icon: Award }
  ];

  const mockResources = [
    {
      id: 'r1',
      title: 'Deep Learning & Neural Networks Specialization',
      category: 'AI',
      type: 'Courses',
      provider: 'DeepLearning.ai / Coursera',
      duration: '4 Months',
      rating: '4.9 ⭐',
      description: 'Master backpropagation, CNNs, Transformers, and LLM foundations with Andrew Ng.',
      url: '#'
    },
    {
      id: 'r2',
      title: 'Pinecone Vector Database Architecture Guide',
      category: 'AI',
      type: 'Notes',
      provider: 'Pinecone Docs',
      duration: '45 min read',
      rating: '4.8 ⭐',
      description: 'Comprehensive notes on HNSW indexing, distance metrics, and hybrid search RAG.',
      url: '#'
    },
    {
      id: 'r3',
      title: 'Designing Data-Intensive Applications',
      category: 'Programming',
      type: 'Books',
      provider: 'O\'Reilly Media',
      duration: 'Book',
      rating: '5.0 ⭐',
      description: 'The definitive guide to distributed systems, replication, partitioning, and consensus.',
      url: '#'
    },
    {
      id: 'r4',
      title: 'AWS Certified Solutions Architect Official Practice Test',
      category: 'Cloud',
      type: 'Practice Tests',
      provider: 'AWS Training',
      duration: '65 Questions',
      rating: '4.9 ⭐',
      description: 'Mock exam with detailed answer breakdowns for VPCs, S3, ECS, and Bedrock deployment.',
      url: '#'
    },
    {
      id: 'r5',
      title: 'LangGraph & Autonomous Multi-Agent Workflows Video Series',
      category: 'AI',
      type: 'Videos',
      provider: 'YouTube Tech',
      duration: '3.5 Hours',
      rating: '4.9 ⭐',
      description: 'Step-by-step video tutorial constructing stateful AI agents with memory and tools.',
      url: '#'
    },
    {
      id: 'r6',
      title: 'Certified Ethical Hacker (CEH) Preparation Hub',
      category: 'Cybersecurity',
      type: 'Certificates',
      provider: 'EC-Council',
      duration: '6 Months',
      rating: '4.7 ⭐',
      description: 'Penetration testing fundamentals, network scanning, and zero-day defense strategies.',
      url: '#'
    }
  ];

  const filteredResources = mockResources.filter(res => {
    const matchesCategory = activeCategory === 'All' || res.category === activeCategory;
    const matchesType = activeType === 'All' || res.type === activeType;
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || res.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesType && matchesSearch;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold mb-2">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span>AI Curriculum & Learning Hub</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Learning Resources</h1>
          <p className="text-xs text-slate-400 mt-1">
            Curated courses, video lectures, practice tests, books, and certificates across tech domains.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses, notes, tests..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Category Buttons */}
      <div className="space-y-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Domain Category:</span>
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap border transition-all ${
                activeCategory === cat
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Content Format Type Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-800 no-scrollbar">
        {resourceTypes.map((type) => {
          const Icon = type.icon;
          const isActive = activeType === type.id;
          return (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-2 ${
                isActive
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{type.label}</span>
            </button>
          );
        })}
      </div>

      {/* Resources Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 shadow-xl transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold">
                  {res.type}
                </span>
                <span className="text-amber-400 font-bold">{res.rating}</span>
              </div>

              <h3 className="text-base font-extrabold text-white group-hover:text-indigo-300 transition-colors">
                {res.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                {res.description}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-300">{res.provider}</p>
                <p className="text-[10px] text-slate-500">{res.duration}</p>
              </div>

              <a
                href={res.url}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 text-indigo-300 hover:bg-indigo-600 hover:text-white font-bold transition-all flex items-center gap-1.5"
              >
                <span>Access</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
