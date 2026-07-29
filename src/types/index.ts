export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  title: string;
  targetRole: string;
  experienceLevel: 'Entry' | 'Mid' | 'Senior' | 'Lead';
  readinessScore: number;
  location: string;
  skills: { name: string; currentScore: number; targetScore: number; category: string }[];
  bio: string;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Mastery';
  description: string;
  skillsAcquired: string[];
  estimatedWeeks: number;
  completed: boolean;
  resources: { name: string; url: string; type: 'course' | 'article' | 'project' }[];
}

export interface CareerRole {
  id: string;
  title: string;
  category: string;
  avgSalary: string;
  growthRate: string;
  demandLevel: 'Very High' | 'High' | 'Moderate';
  description: string;
  keySkills: string[];
  topCompanies: string[];
  roadmapOverview: string;
}

export interface ResumeScore {
  overallScore: number;
  atsCompatibility: number;
  impactScore: number;
  skillsScore: number;
  formattingScore: number;
  critique: {
    category: string;
    type: 'positive' | 'warning' | 'critical';
    message: string;
    suggestion: string;
  }[];
  matchedKeywords: string[];
  missingKeywords: string[];
}

export interface InterviewQuestion {
  id: string;
  role: string;
  category: 'Behavioral' | 'Technical' | 'Situational' | 'System Design';
  question: string;
  starTip: string;
  idealKeyPoints: string[];
}

export interface JobApplication {
  id: string;
  company: string;
  logo: string;
  title: string;
  location: string;
  salary: string;
  stage: 'Saved' | 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';
  appliedDate: string;
  notes: string;
  contactName?: string;
}

export interface ResourceArticle {
  id: string;
  title: string;
  category: 'Guide' | 'Negotiation' | 'Resume' | 'Interview' | 'Networking';
  readTime: string;
  author: string;
  summary: string;
  tags: string[];
  featured?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  category?: 'Career Advice' | 'Resume' | 'Interview Prep' | 'General';
}
