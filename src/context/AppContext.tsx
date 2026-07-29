import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserProfile, JobApplication, RoadmapMilestone, ChatMessage, CareerRole } from '../types';
import { initialProfile, mockJobApplications, mockMilestones, mockChatMessages, mockCareerRoles } from '../data/mockData';

interface AppContextType {
  user: UserProfile;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  jobApplications: JobApplication[];
  addJobApplication: (app: Omit<JobApplication, 'id'>) => void;
  updateJobStage: (id: string, stage: JobApplication['stage']) => void;
  deleteJobApplication: (id: string) => void;
  milestones: RoadmapMilestone[];
  toggleMilestone: (id: string) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (text: string, sender?: 'user' | 'ai', category?: ChatMessage['category']) => void;
  targetRole: CareerRole;
  setTargetRole: (role: CareerRole) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(initialProfile);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [jobApplications, setJobApplications] = useState<JobApplication[]>(mockJobApplications);
  const [milestones, setMilestones] = useState<RoadmapMilestone[]>(mockMilestones);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [targetRole, setTargetRole] = useState<CareerRole>(mockCareerRoles[0]);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  // Sync dark class on documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const addJobApplication = (app: Omit<JobApplication, 'id'>) => {
    const newApp: JobApplication = {
      ...app,
      id: `job-${Date.now()}`
    };
    setJobApplications(prev => [newApp, ...prev]);
  };

  const updateJobStage = (id: string, stage: JobApplication['stage']) => {
    setJobApplications(prev =>
      prev.map(app => (app.id === id ? { ...app, stage } : app))
    );
  };

  const deleteJobApplication = (id: string) => {
    setJobApplications(prev => prev.filter(app => app.id !== id));
  };

  const toggleMilestone = (id: string) => {
    setMilestones(prev => {
      const updated = prev.map(m => (m.id === id ? { ...m, completed: !m.completed } : m));
      const completedCount = updated.filter(m => m.completed).length;
      const newScore = Math.min(100, Math.round(60 + (completedCount / updated.length) * 40));
      setUser(u => ({ ...u, readinessScore: newScore }));
      return updated;
    });
  };

  const addChatMessage = (text: string, sender: 'user' | 'ai' = 'user', category?: ChatMessage['category']) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      category
    };
    setChatMessages(prev => [...prev, newMsg]);

    if (sender === 'user') {
      setTimeout(() => {
        let aiReply = "I've analyzed your question based on your profile for " + targetRole.title + ". Let's create an actionable strategy to address this.";
        
        const lower = text.toLowerCase();
        if (lower.includes('interview') || lower.includes('question') || lower.includes('anthropic') || lower.includes('prep')) {
          aiReply = `For your interview prep as a **${targetRole.title}**, focus on articulating high-scale system decisions, measuring ROI, and using the STAR format. Would you like me to run a mock interview question?`;
        } else if (lower.includes('resume') || lower.includes('ats') || lower.includes('cv')) {
          aiReply = `Looking at your resume score (84/100), increasing your keyword metrics for **${targetRole.keySkills.slice(0, 3).join(', ')}** will significantly boost your ATS response rate. Check out our Resume Analyzer tool for detailed bullet points!`;
        } else if (lower.includes('salary') || lower.includes('raise') || lower.includes('offer')) {
          aiReply = `Target salary range for **${targetRole.title}** is currently **${targetRole.avgSalary}**. Make sure to highlight quantifiable engineering achievements and compete with multiple active applications.`;
        }

        setChatMessages(prev => [
          ...prev,
          {
            id: `msg-${Date.now() + 1}`,
            sender: 'ai',
            text: aiReply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            category: 'Career Advice'
          }
        ]);
      }, 1000);
    }
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        theme,
        toggleTheme,
        jobApplications,
        addJobApplication,
        updateJobStage,
        deleteJobApplication,
        milestones,
        toggleMilestone,
        chatMessages,
        addChatMessage,
        targetRole,
        setTargetRole,
        updateProfile,
        activeTab,
        setActiveTab,
        isAuthenticated,
        setIsAuthenticated
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
