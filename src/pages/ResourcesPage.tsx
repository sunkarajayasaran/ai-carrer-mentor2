import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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
  Sparkles,
  Filter
} from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeType, setActiveType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (location.state?.searchQuery) {
      setSearchQuery(location.state.searchQuery);
      setActiveCategory('All');
    }
  }, [location.state]);

  const categories = [
    'All',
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
    { id: 'Courses', label: 'Courses', icon: GraduationCap },
    { id: 'Videos', label: 'Videos', icon: Video },
    { id: 'Notes', label: 'Notes', icon: FileText },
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
      description: 'Master backpropagation, CNNs, Transformers, LLM fine-tuning, and PyTorch architecture with Andrew Ng.',
      url: 'https://coursera.org'
    },
    {
      id: 'r2',
      title: 'Pinecone Vector Database Architecture Guide & RAG',
      category: 'AI',
      type: 'Notes',
      provider: 'Pinecone Academy',
      duration: '45 min read',
      rating: '4.8 ⭐',
      description: 'Comprehensive notes on HNSW indexing, distance metrics, hybrid search (BM25 + Dense Vectors), and RAG search pipelines.',
      url: 'https://pinecone.io'
    },
    {
      id: 'r3',
      title: 'Designing Data-Intensive Applications Masterclass',
      category: 'Programming',
      type: 'Books',
      provider: 'O\'Reilly Media',
      duration: 'Book',
      rating: '5.0 ⭐',
      description: 'The definitive guide to distributed system architecture, replication, partitioning, consensus, and database internals.',
      url: 'https://oreilly.com'
    },
    {
      id: 'r4',
      title: 'AWS Certified Solutions Architect Official Practice Test',
      category: 'Cloud',
      type: 'Practice Tests',
      provider: 'AWS Training',
      duration: '65 Questions',
      rating: '4.9 ⭐',
      description: 'Mock exam with detailed answer breakdowns for VPCs, S3, ECS, Kubernetes, and AWS Bedrock model deployment.',
      url: 'https://aws.amazon.com'
    },
    {
      id: 'r5',
      title: 'LangGraph & Autonomous Multi-Agent Workflows Series',
      category: 'AI',
      type: 'Videos',
      provider: 'YouTube Tech',
      duration: '3.5 Hours',
      rating: '4.9 ⭐',
      description: 'Step-by-step video tutorial constructing stateful autonomous AI agents with persistence, memory, and tool calling.',
      url: 'https://youtube.com'
    },
    {
      id: 'r6',
      title: 'Certified Ethical Hacker (CEH) Preparation & Penetration Labs',
      category: 'Cybersecurity',
      type: 'Certificates',
      provider: 'EC-Council',
      duration: '6 Months',
      rating: '4.7 ⭐',
      description: 'Penetration testing fundamentals, network vulnerability scanning, Kali Linux, and zero-day defense strategies.',
      url: 'https://eccouncil.org'
    },
    {
      id: 'r7',
      title: 'Full Stack React 19 & Next.js 15 Master Class',
      category: 'Programming',
      type: 'Courses',
      provider: 'Vercel Academy',
      duration: '6 Weeks',
      rating: '4.9 ⭐',
      description: 'Build high-performance web applications using React Server Components, TypeScript, Tailwind CSS, and Server Actions.',
      url: 'https://vercel.com'
    },
    {
      id: 'r8',
      title: 'Python for Data Science & Machine Learning Bootcamp',
      category: 'Data Science',
      type: 'Courses',
      provider: 'Udemy',
      duration: '25 Hours',
      rating: '4.8 ⭐',
      description: 'Learn NumPy, Pandas, Matplotlib, Seaborn, Scikit-Learn, and Machine Learning algorithms hands-on.',
      url: 'https://udemy.com'
    },
    {
      id: 'r9',
      title: 'UI/UX & Product Design Systems Engineering',
      category: 'UI/UX',
      type: 'Courses',
      provider: 'Figma Academy',
      duration: '8 Weeks',
      rating: '4.9 ⭐',
      description: 'Master glassmorphism, design tokens, micro-interactions, responsive auto-layout, and usability testing.',
      url: 'https://figma.com'
    },
    {
      id: 'r10',
      title: 'Kubernetes & Docker Microservices Certification',
      category: 'Cloud',
      type: 'Certificates',
      provider: 'Linux Foundation',
      duration: '3 Months',
      rating: '4.8 ⭐',
      description: 'Prepare for CKA certification with hands-on labs on container orchestration, ingress controllers, and Helm charts.',
      url: 'https://linuxfoundation.org'
    },
    {
      id: 'r11',
      title: 'AI Product Strategy & Generative Roadmap Masterclass',
      category: 'Business',
      type: 'Courses',
      provider: 'Reforge',
      duration: '4 Weeks',
      rating: '4.9 ⭐',
      description: 'Bridge business model strategy with LLM features, autonomous agent UX, pricing models, and ROI analytics.',
      url: 'https://reforge.com'
    },
    {
      id: 'r12',
      title: 'Digital Marketing & Growth Hacking with AI Tools',
      category: 'Digital Marketing',
      type: 'Courses',
      provider: 'HubSpot Academy',
      duration: '15 Hours',
      rating: '4.7 ⭐',
      description: 'Leverage AI for SEO optimization, content generation workflows, social analytics, and conversion rate optimization.',
      url: 'https://hubspot.com'
    }
  ];

  const filteredResources = mockResources.filter(res => {
    const matchesCategory = activeCategory === 'All' || res.category === activeCategory;
    const matchesType = activeType === 'All' || res.type === activeType;
    const matchesSearch = searchQuery.trim() === '' || 
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.provider.toLowerCase().includes(searchQuery.toLowerCase());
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
          <h1 className="text-3xl font-extrabold text-white">Learning Resources & Courses</h1>
          <p className="text-xs text-slate-400 mt-1">
            Discover curated courses, video tutorials, practice tests, books, and certificates across technical domains.
          </p>
        </div>

        {/* Global Filtered Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses, skills, or certifications..."
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-10 pr-9 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Active Filter Pill Signal */}
      {searchQuery && (
        <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-between text-xs">
          <span className="text-indigo-300 font-semibold flex items-center gap-2">
            <Filter className="w-4 h-4 text-indigo-400" />
            Showing search results for: <span className="font-extrabold text-white">"{searchQuery}"</span> ({filteredResources.length} Courses Found)
          </span>
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs font-bold text-indigo-400 hover:underline"
          >
            Clear Search
          </button>
        </div>
      )}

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
      {filteredResources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/60 shadow-xl transition-all flex flex-col justify-between space-y-4 group"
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
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 font-bold transition-all flex items-center gap-1.5 shadow-md shadow-indigo-600/20"
                >
                  <span>Explore Course</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <GraduationCap className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No Matching Courses Found</h3>
          <p className="text-xs text-slate-400">Try searching for keywords like "React", "AI", "Vector", "Python", or "Cloud".</p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('All'); setActiveType('All'); }}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 transition-all inline-block mt-2"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
};
