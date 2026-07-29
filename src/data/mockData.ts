import type { UserProfile, RoadmapMilestone, CareerRole, ResumeScore, InterviewQuestion, JobApplication, ResourceArticle, ChatMessage } from '../types';

export const initialProfile: UserProfile = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
  title: 'Full Stack Developer',
  targetRole: 'Senior AI Solutions Architect',
  experienceLevel: 'Mid',
  readinessScore: 78,
  location: 'San Francisco, CA (Hybrid)',
  bio: 'Passionate developer expanding expertise into Cloud AI, Distributed Systems, and Large Language Model fine-tuning.',
  skills: [
    { name: 'TypeScript & React', currentScore: 90, targetScore: 95, category: 'Frontend' },
    { name: 'Node.js & Python', currentScore: 82, targetScore: 90, category: 'Backend' },
    { name: 'System Architecture', currentScore: 68, targetScore: 88, category: 'Architecture' },
    { name: 'AI & LLM Integration', currentScore: 60, targetScore: 85, category: 'AI/ML' },
    { name: 'Cloud Infrastructure (AWS)', currentScore: 72, targetScore: 85, category: 'DevOps' },
    { name: 'Prompt Engineering', currentScore: 80, targetScore: 92, category: 'AI/ML' }
  ]
};

export const mockCareerRoles: CareerRole[] = [
  {
    id: 'ai-architect',
    title: 'Senior AI Solutions Architect',
    category: 'Artificial Intelligence',
    avgSalary: '$185,000 - $240,000 / yr',
    growthRate: '+38% annual growth',
    demandLevel: 'Very High',
    description: 'Design enterprise scale AI solutions, manage model deployment infrastructure, and guide AI product strategy.',
    keySkills: ['Python / PyTorch', 'System Design', 'LLM Fine-tuning', 'AWS Bedrock / Azure AI', 'Vector DBs (Pinecone)'],
    topCompanies: ['Anthropic', 'OpenAI', 'Google Cloud', 'Microsoft', 'Databricks'],
    roadmapOverview: 'Transition from Full-Stack backend work into Vector retrieval engines, distributed model serving, and enterprise security.'
  },
  {
    id: 'staff-frontend',
    title: 'Staff Frontend Engineer',
    category: 'Engineering',
    avgSalary: '$175,000 - $220,000 / yr',
    growthRate: '+22% annual growth',
    demandLevel: 'High',
    description: 'Lead web architecture, perform design system governance, and optimize web app performance across massive user bases.',
    keySkills: ['React / Next.js', 'Web Performance Optimization', 'Micro-frontends', 'TypeScript', 'State Management'],
    topCompanies: ['Vercel', 'Stripe', 'Figma', 'Airbnb', 'Linear'],
    roadmapOverview: 'Focus on core web vitals, compiler internals, component library design, and frontend infrastructure.'
  },
  {
    id: 'product-manager-ai',
    title: 'AI Product Manager',
    category: 'Product Management',
    avgSalary: '$160,000 - $210,000 / yr',
    growthRate: '+42% annual growth',
    demandLevel: 'Very High',
    description: 'Bridge business strategy with cutting-edge AI research to launch generative AI features and autonomous agents.',
    keySkills: ['Product Strategy', 'User Research', 'Model Evaluation metrics', 'Agile Product Lifecycle', 'Data Analytics'],
    topCompanies: ['Meta', 'Perplexity AI', 'Salesforce', 'Notion', 'HubSpot'],
    roadmapOverview: 'Combine product analytics with AI user interaction paradigms, evaluation benchmarks, and ethical AI frameworks.'
  },
  {
    id: 'cloud-devops-lead',
    title: 'Principal Cloud & DevOps Architect',
    category: 'Infrastructure',
    avgSalary: '$170,000 - $230,000 / yr',
    growthRate: '+28% annual growth',
    demandLevel: 'High',
    description: 'Architect multi-cloud infrastructures, automate CI/CD pipelines, and ensure 99.99% availability for critical applications.',
    keySkills: ['Kubernetes / Docker', 'Terraform', 'AWS / GCP Cloud', 'CI/CD Pipelines', 'Cybersecurity'],
    topCompanies: ['AWS', 'HashiCorp', 'Cloudflare', 'Datadog', 'Snowflake'],
    roadmapOverview: 'Master container orchestration, infrastructure as code, zero-trust security policies, and cost governance.'
  }
];

export const mockMilestones: RoadmapMilestone[] = [
  {
    id: 'm1',
    title: 'Phase 1: Foundation & LLM API Fundamentals',
    level: 'Beginner',
    description: 'Master OpenAI, Anthropic, and LangChain APIs, structured output parsing, and embedding generation.',
    skillsAcquired: ['OpenAI SDK', 'Function Calling', 'RAG Basics'],
    estimatedWeeks: 3,
    completed: true,
    resources: [
      { name: 'DeepLearning.ai - Building Systems with ChatGPT API', url: '#', type: 'course' },
      { name: 'Official LangChain Documentation', url: '#', type: 'article' }
    ]
  },
  {
    id: 'm2',
    title: 'Phase 2: Vector Databases & Advanced Retrieval (RAG)',
    level: 'Intermediate',
    description: 'Implement semantic search, hybrid retrieval, Pinecone / Qdrant indexing, and re-ranking pipelines.',
    skillsAcquired: ['Vector Databases', 'Semantic Search', 'Hybrid Retrieval'],
    estimatedWeeks: 4,
    completed: true,
    resources: [
      { name: 'Pinecone Vector Academy', url: '#', type: 'course' },
      { name: 'RAG Triad Evaluation Guide', url: '#', type: 'article' }
    ]
  },
  {
    id: 'm3',
    title: 'Phase 3: Autonomous AI Agents & Multi-Agent Orchestration',
    level: 'Advanced',
    description: 'Build stateful multi-agent systems using LangGraph or AutoGen with tool integration and memory persistance.',
    skillsAcquired: ['LangGraph', 'Agentic Workflows', 'Tool Execution'],
    estimatedWeeks: 5,
    completed: false,
    resources: [
      { name: 'Building Production Autonomous Agents', url: '#', type: 'course' },
      { name: 'Agentic Workflow Patterns Reference', url: '#', type: 'article' }
    ]
  },
  {
    id: 'm4',
    title: 'Phase 4: Open-Source Model Fine-Tuning & Evaluation',
    level: 'Mastery',
    description: 'Fine-tune Llama 3 / Mistral with QLoRA, run local inference with Ollama, and implement automated benchmark suites.',
    skillsAcquired: ['Hugging Face', 'QLoRA', 'Model Benchmarking'],
    estimatedWeeks: 6,
    completed: false,
    resources: [
      { name: 'Fine-tuning Open Source Models Cookbook', url: '#', type: 'project' }
    ]
  }
];

export const mockResumeScore: ResumeScore = {
  overallScore: 84,
  atsCompatibility: 91,
  impactScore: 78,
  skillsScore: 86,
  formattingScore: 82,
  critique: [
    {
      category: 'Impact Metrics',
      type: 'warning',
      message: 'Some bullet points lack quantifiable business metrics.',
      suggestion: 'Add percentage increases or efficiency metrics (e.g., "Reduced page load time by 34%" instead of "Improved web performance").'
    },
    {
      category: 'ATS Keyword Alignment',
      type: 'positive',
      message: 'Excellent keyword density for Senior AI Solutions Architect roles.',
      suggestion: 'Your inclusion of Vector Databases and RAG pipelines matches 90% of job post queries.'
    },
    {
      category: 'Action Verbs',
      type: 'warning',
      message: 'Overused weak verbs like "worked on" or "helped".',
      suggestion: 'Replace with strong action verbs like "Spearheaded", "Architected", "Engineered", or "Orchestrated".'
    }
  ],
  matchedKeywords: ['React', 'TypeScript', 'Node.js', 'AWS', 'RAG', 'Vector Search', 'System Architecture', 'CI/CD'],
  missingKeywords: ['LangGraph', 'Kubernetes', 'GraphQL', 'Terraform', 'Pinecone']
};

export const mockInterviewQuestions: InterviewQuestion[] = [
  {
    id: 'iq1',
    role: 'Senior AI Solutions Architect',
    category: 'System Design',
    question: 'How would you design a scalable Retrieval-Augmented Generation (RAG) system handling 1 million daily queries?',
    starTip: 'Focus on caching strategies, vector index partitioning, hybrid search (keyword + semantic), and streaming response handling.',
    idealKeyPoints: [
      'Ingestion pipeline with chunking and embedding caching',
      'Vector DB indexing strategy (HNSW / IVF-PQ)',
      'Re-ranking model (Cohere Rerank) for precision',
      'Fallback strategy for LLM latency or rate limits'
    ]
  },
  {
    id: 'iq2',
    role: 'Senior AI Solutions Architect',
    category: 'Behavioral',
    question: 'Describe a scenario where an AI model output hallucinated in production. How did you diagnose and remediate it?',
    starTip: 'Use the STAR technique (Situation, Task, Action, Result) highlighting guardrails, prompt evaluation, and fallback rules.',
    idealKeyPoints: [
      'Clear context of the production issue and impact',
      'Immediate mitigation (guardrails, fallback output)',
      'Root cause analysis (temperature, bad retrieved context)',
      'Long-term prevention (automated eval suite)'
    ]
  },
  {
    id: 'iq3',
    role: 'Full Stack Developer',
    category: 'Technical',
    question: 'What are the main performance bottlenecks in React single-page applications and how do you resolve them?',
    starTip: 'Cover re-render optimization, code splitting, memoization, assets optimization, and virtualization.',
    idealKeyPoints: [
      'Unnecessary component re-renders (useMemo, React.memo)',
      'Bundle size reduction via dynamic imports / lazy loading',
      'Large list rendering using windowing/virtualization',
      'Optimizing Web Vitals (LCP, CLS, INP)'
    ]
  }
];

export const mockJobApplications: JobApplication[] = [
  {
    id: 'job-1',
    company: 'Anthropic',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
    title: 'AI Solutions Engineer',
    location: 'San Francisco, CA (Hybrid)',
    salary: '$190,000 - $230,000',
    stage: 'Interviewing',
    appliedDate: '2026-07-15',
    notes: 'Technical system design interview scheduled for Friday.',
    contactName: 'Sarah Jenkins (Recruiter)'
  },
  {
    id: 'job-2',
    company: 'Vercel',
    logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=100',
    title: 'Senior Developer Advocate - AI Tools',
    location: 'Remote',
    salary: '$180,000 - $210,000',
    stage: 'Applied',
    appliedDate: '2026-07-20',
    notes: 'Submitted customized resume and AI demo project video link.',
    contactName: 'Marcus Vance'
  },
  {
    id: 'job-3',
    company: 'OpenAI',
    logo: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=100',
    title: 'Solutions Architect - Platform',
    location: 'San Francisco, CA',
    salary: '$200,000 - $250,000',
    stage: 'Saved',
    appliedDate: '2026-07-25',
    notes: 'Need to tailor resume for enterprise API implementation focus.'
  },
  {
    id: 'job-4',
    company: 'Databricks',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=100',
    title: 'Lead Frontend Engineer',
    location: 'San Jose, CA',
    salary: '$185,000 - $220,000',
    stage: 'Offer',
    appliedDate: '2026-06-28',
    notes: 'Received initial offer package ($195k base + equity). Currently reviewing counter-proposal strategy with AI mentor.'
  }
];

export const mockResourceArticles: ResourceArticle[] = [
  {
    id: 'res-1',
    title: 'How to Negotiate Your Salary as a Senior AI Architect in 2026',
    category: 'Negotiation',
    readTime: '6 min read',
    author: 'Elena Rostova',
    summary: 'A step-by-step framework to leverage multiple offers, quantify AI business impact, and negotiate equity grants.',
    tags: ['Salary', 'Negotiation', 'Career Growth'],
    featured: true
  },
  {
    id: 'res-2',
    title: 'Mastering STAR Method for System Design & AI Technical Interviews',
    category: 'Interview',
    readTime: '9 min read',
    author: 'David Chen',
    summary: 'Breakdown of actual questions asked at tier-1 AI companies with model answer templates.',
    tags: ['Interview Prep', 'System Design', 'Behavioral'],
    featured: true
  },
  {
    id: 'res-3',
    title: 'Building a Standout AI Portfolio: 5 Projects Hiring Managers Love',
    category: 'Guide',
    readTime: '7 min read',
    author: 'Sophia Martinez',
    summary: 'Skip basic chatbot clones! Build production RAG search engines, multi-agent workflows, and benchmarking dashboards.',
    tags: ['Portfolio', 'Projects', 'AI'],
    featured: false
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: 'Hello Alex! I am your AI Career Mentor. I have analyzed your profile for **Senior AI Solutions Architect**. How can I help you accelerate your progress today?',
    timestamp: '10:00 AM',
    category: 'General'
  },
  {
    id: 'msg-2',
    sender: 'user',
    text: 'Can you help me prepare for my upcoming Anthropic interview regarding Vector Database scaling?',
    timestamp: '10:02 AM'
  },
  {
    id: 'msg-3',
    sender: 'ai',
    text: 'Absolutely! When interviewing at Anthropic or top AI infrastructure companies for Vector DB scaling, highlight these key dimensions:\n\n1. **Index Selection**: HNSW (High recall, high memory) vs IVF-PQ (Compressed, ultra-scalable).\n2. **Hybrid Search**: Combining BM25 keyword matching with dense vector embeddings using Reciprocal Rank Fusion (RRF).\n3. **Sharding & Partitioning**: Filtering metadata prior to vector lookup to reduce search space.\n\nWould you like to try a quick mock practice question on this topic?',
    timestamp: '10:03 AM',
    category: 'Interview Prep'
  }
];
