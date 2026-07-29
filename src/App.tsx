import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { AIChatWidget } from './components/common/AIChatWidget';

// Pages
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { AIChatPage } from './pages/AIChatPage';
import { CareerExplorerPage } from './pages/CareerExplorerPage';
import { AICareerTestPage } from './pages/AICareerTestPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { ResumeAnalyzerPage } from './pages/ResumeAnalyzerPage';
import { InterviewPrepPage } from './pages/InterviewPrepPage';
import { SkillGapPage } from './pages/SkillGapPage';
import { JobRecommendationPage } from './pages/JobRecommendationPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { UserProfilePage } from './pages/UserProfilePage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { PricingPage } from './pages/PricingPage';
import { SettingsPage } from './pages/SettingsPage';

const AppLayout: React.FC = () => {
  const location = useLocation();
  const isFullWidthPage = location.pathname === '/' || location.pathname === '/landing' || location.pathname === '/auth' || location.pathname === '/onboarding';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative">
      <Navbar />

      <div className="flex-1 flex w-full">
        {!isFullWidthPage && <Sidebar />}

        <main className="flex-1 overflow-x-hidden min-h-[calc(100vh-4rem)]">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/career-test" element={<AICareerTestPage />} />
            <Route path="/chat" element={<AIChatPage />} />
            <Route path="/explorer" element={<CareerExplorerPage />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/resume" element={<ResumeAnalyzerPage />} />
            <Route path="/interview" element={<InterviewPrepPage />} />
            <Route path="/skills" element={<SkillGapPage />} />
            <Route path="/jobs" element={<JobRecommendationPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/profile" element={<UserProfilePage />} />
            <Route path="/admin" element={<AdminPanelPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/settings" element={<SettingsPage />} />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>

      {/* Global Floating AI Assistant Widget */}
      <AIChatWidget />

      <Footer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <Router>
        <AppLayout />
      </Router>
    </AppProvider>
  );
}

export default App;
