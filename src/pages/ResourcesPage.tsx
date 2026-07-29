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
  Filter,
  Layers
} from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const location = useLocation();
  const [activeEducationLevel, setActiveEducationLevel] = useState('All Levels');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeType, setActiveType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (location.state?.searchQuery) {
      setSearchQuery(location.state.searchQuery);
      setActiveCategory('All');
      setActiveEducationLevel('All Levels');
    }
  }, [location.state]);

  const educationLevels = [
    { id: 'All Levels', label: 'All Degrees & Levels' },
    { id: 'After UG / B.Tech', label: 'After UG / B.Tech / BCA' },
    { id: 'After PG / M.Tech', label: 'After PG / M.Tech / MCA' },
    { id: 'Certifications & Diplomas', label: 'Professional Certifications' },
    { id: 'Study Abroad / Higher Studies', label: 'Higher Studies & Study Abroad' }
  ];

  const categories = [
    'All',
    'AI & Machine Learning',
    'Full Stack & Web Dev',
    'Cloud & DevOps',
    'Data Science & Analytics',
    'Cybersecurity',
    'VLSI & Embedded Systems',
    'Product & MBA Tech',
    'UI/UX & Product Design',
    'Core Engineering to Tech Pivot'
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
    // --- AFTER UG / B.TECH ---
    {
      id: 'r1',
      title: 'Post-Graduate Program in Artificial Intelligence & Machine Learning',
      degreeLevel: 'After UG / B.Tech',
      category: 'AI & Machine Learning',
      type: 'Courses',
      provider: 'IIT Kanpur & Simplilearn',
      duration: '9 Months (Weekend Batch)',
      rating: '4.9 ⭐',
      description: 'Comprehensive PG diploma for B.Tech/UG graduates covering PyTorch, Computer Vision, Natural Language Processing, LLMs, and RAG Architecture.',
      url: 'https://simplilearn.com'
    },
    {
      id: 'r2',
      title: 'Full Stack Web Engineering & Cloud Systems Specialization',
      degreeLevel: 'After UG / B.Tech',
      category: 'Full Stack & Web Dev',
      type: 'Courses',
      provider: 'Vercel & Meta Academy',
      duration: '6 Months',
      rating: '4.9 ⭐',
      description: 'Ideal post-B.Tech/BCA course building production Next.js 15, React 19, TypeScript, PostgreSQL, and AWS serverless deployment skills.',
      url: 'https://meta.com'
    },
    {
      id: 'r3',
      title: 'Data Engineering & Big Data Systems Certification',
      degreeLevel: 'After UG / B.Tech',
      category: 'Data Science & Analytics',
      type: 'Certificates',
      provider: 'Databricks Academy',
      duration: '4 Months',
      rating: '4.8 ⭐',
      description: 'Hands-on Apache Spark, Delta Lake, Snowflake, and ETL pipeline engineering tailored for CS/ECE graduates.',
      url: 'https://databricks.com'
    },
    {
      id: 'r4',
      title: 'VLSI Chip Design & Embedded Systems Industrial Program',
      degreeLevel: 'After UG / B.Tech',
      category: 'VLSI & Embedded Systems',
      type: 'Courses',
      provider: 'IIT Madras Pravartak',
      duration: '6 Months',
      rating: '4.8 ⭐',
      description: 'Essential post-B.Tech ECE/EEE diploma in Verilog, SystemVerilog, FPGA prototyping, CMOS digital IC design, and RTOS.',
      url: 'https://iitm.ac.in'
    },
    {
      id: 'r5',
      title: 'Certified Ethical Hacker (CEH v12) & SOC Analyst Lab',
      degreeLevel: 'After UG / B.Tech',
      category: 'Cybersecurity',
      type: 'Certificates',
      provider: 'EC-Council',
      duration: '4 Months',
      rating: '4.7 ⭐',
      description: 'Network defense, threat intelligence, penetration testing labs, and SIEM monitoring for computer science & IT graduates.',
      url: 'https://eccouncil.org'
    },

    // --- AFTER PG / M.TECH ---
    {
      id: 'r6',
      title: 'Advanced AI Research & Model Fine-Tuning Fellowship',
      degreeLevel: 'After PG / M.Tech',
      category: 'AI & Machine Learning',
      type: 'Courses',
      provider: 'Stanford Online & DeepLearning.ai',
      duration: '6 Months',
      rating: '5.0 ⭐',
      description: 'Designed for M.Tech/M.Sc/Ph.D. holders. Focuses on QLoRA open-source Llama model fine-tuning, autonomous agent orchestration, and benchmarks.',
      url: 'https://stanford.edu'
    },
    {
      id: 'r7',
      title: 'Executive Chief Technology Officer (CTO) & System Architect Program',
      degreeLevel: 'After PG / M.Tech',
      category: 'Product & MBA Tech',
      type: 'Courses',
      provider: 'MIT Professional Education',
      duration: '9 Months',
      rating: '4.9 ⭐',
      description: 'Tailored for M.Tech/MCA/MBA graduates aspiring to CTO and VP of Engineering roles. Microservices, cloud governance, and engineering management.',
      url: 'https://mit.edu'
    },
    {
      id: 'r8',
      title: 'Quantitative Finance & High-Frequency Algorithmic Trading',
      degreeLevel: 'After PG / M.Tech',
      category: 'Data Science & Analytics',
      type: 'Courses',
      provider: 'WorldQuant University',
      duration: '1 Year',
      rating: '4.9 ⭐',
      description: 'Free accredited MSc track in Financial Engineering for M.Tech/M.Sc graduates specializing in stochastic calculus and Python quant trading.',
      url: 'https://wqu.edu'
    },

    // --- STUDY ABROAD / HIGHER STUDIES ---
    {
      id: 'r9',
      title: 'M.S. in Computer Science & Artificial Intelligence (USA / Germany)',
      degreeLevel: 'Study Abroad / Higher Studies',
      category: 'AI & Machine Learning',
      type: 'Courses',
      provider: 'TU Munich / CMU / UC Berkeley',
      duration: '2 Years Degree',
      rating: '5.0 ⭐',
      description: 'Comprehensive guide & GRE/IELTS prep for B.Tech/UG students applying to top global Master\'s programs in AI, Robotics, and Data Science.',
      url: 'https://tum.de'
    },
    {
      id: 'r10',
      title: 'M.S. in Cybersecurity & Cloud Defense Systems (UK / Canada)',
      degreeLevel: 'Study Abroad / Higher Studies',
      category: 'Cybersecurity',
      type: 'Courses',
      provider: 'University of Waterloo & Imperial College',
      duration: '1.5 - 2 Years',
      rating: '4.9 ⭐',
      description: 'Graduate degree path covering cryptography, zero-trust cloud infrastructure, and international cyber laws.',
      url: 'https://uwaterloo.ca'
    },

    // --- PROFESSIONAL CERTIFICATIONS & DIPLOMAS ---
    {
      id: 'r11',
      title: 'AWS Certified Solutions Architect Professional Certification',
      degreeLevel: 'Certifications & Diplomas',
      category: 'Cloud & DevOps',
      type: 'Certificates',
      provider: 'Amazon Web Services',
      duration: 'Self-Paced / Exam',
      rating: '4.9 ⭐',
      description: 'Gold-standard cloud architecture certification validating multi-cloud orchestration, migration, and disaster recovery.',
      url: 'https://aws.amazon.com'
    },
    {
      id: 'r12',
      title: 'Google Cloud Professional Machine Learning Engineer',
      degreeLevel: 'Certifications & Diplomas',
      category: 'AI & Machine Learning',
      type: 'Certificates',
      provider: 'Google Cloud',
      duration: 'Exam Track',
      rating: '4.9 ⭐',
      description: 'Validates ability to design, build, and productionize ML pipelines using Vertex AI, TensorFlow, and BigQuery ML.',
      url: 'https://cloud.google.com'
    },
    {
      id: 'r13',
      title: 'Core Engineering to Software Tech Pivot Bootcamp',
      degreeLevel: 'After UG / B.Tech',
      category: 'Core Engineering to Tech Pivot',
      type: 'Courses',
      provider: 'CareerPulse Tech Academy',
      duration: '6 Months intensive',
      rating: '4.8 ⭐',
      description: 'Specially structured for Mechanical, Civil, Chemical, and Electrical B.Tech graduates switching into Software Engineering roles.',
      url: 'https://careerpulse.ai'
    },
    {
      id: 'r14',
      title: 'UI/UX & Product Design Master Diploma',
      degreeLevel: 'After UG / B.Tech',
      category: 'UI/UX & Product Design',
      type: 'Courses',
      provider: 'Figma & DesignLab',
      duration: '4 Months',
      rating: '4.9 ⭐',
      description: 'Comprehensive UI design, design systems, glassmorphic UI components, user research, and portfolio building.',
      url: 'https://designlab.com'
    }
  ];

  const filteredResources = mockResources.filter(res => {
    const matchesLevel = activeEducationLevel === 'All Levels' || res.degreeLevel === activeEducationLevel;
    const matchesCategory = activeCategory === 'All' || res.category === activeCategory;
    const matchesType = activeType === 'All' || res.type === activeType;
    const matchesSearch = searchQuery.trim() === '' || 
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.degreeLevel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesCategory && matchesType && matchesSearch;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold mb-2">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span>AI Curriculum & Post-Graduate / Undergraduate Course Directory</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Post-UG / PG / B.Tech / M.Tech Course Directory</h1>
          <p className="text-xs text-slate-400 mt-1">
            Discover specialized diplomas, industrial certifications, master degrees, and career pivot programs tailored to your qualification.
          </p>
        </div>

        {/* Global Filtered Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search B.Tech, M.Tech, AI, VLSI, Cloud..."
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

      {/* Degree & Qualification Level Tabs */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <GraduationCap className="w-4 h-4 text-indigo-400" /> Select Qualification / Degree Level:
        </span>
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
          {educationLevels.map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => setActiveEducationLevel(lvl.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap border transition-all ${
                activeEducationLevel === lvl.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Domain Buttons */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-purple-400" /> Filter Domain:
        </span>
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                activeCategory === cat
                  ? 'bg-purple-600/20 border-purple-500 text-purple-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Active Filter Pill Signal */}
      {searchQuery && (
        <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-between text-xs">
          <span className="text-indigo-300 font-semibold flex items-center gap-2">
            <Filter className="w-4 h-4 text-indigo-400" />
            Showing results for: <span className="font-extrabold text-white">"{searchQuery}"</span> ({filteredResources.length} Courses Found)
          </span>
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs font-bold text-indigo-400 hover:underline"
          >
            Clear Search
          </button>
        </div>
      )}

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
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 font-bold">
                    {res.degreeLevel}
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
                  <p className="text-[10px] text-indigo-400 font-semibold">{res.category} • {res.duration}</p>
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
          <h3 className="text-base font-bold text-white">No Courses Found for Selected Level</h3>
          <p className="text-xs text-slate-400">Try switching qualification levels or resetting your search filter.</p>
          <button
            onClick={() => { setSearchQuery(''); setActiveEducationLevel('All Levels'); setActiveCategory('All'); setActiveType('All'); }}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 transition-all inline-block mt-2"
          >
            Reset All Filters
          </button>
        </div>
      )}

    </div>
  );
};
