/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CareerProvider, useCareer } from './context/CareerContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { CareerExplorer } from './components/CareerExplorer';
import { CareerExplorationGraph } from './components/CareerExplorationGraph';
import { AnalyticsGraphView } from './components/AnalyticsGraphView';
import { SkillAssessment } from './components/SkillAssessment';
import { SkillGapAnalysis } from './components/SkillGapAnalysis';
import { RoadmapView } from './components/RoadmapView';
import { ProjectHub } from './components/ProjectHub';
import { ResumeBuilder } from './components/ResumeBuilder';
import { JobMatcher } from './components/JobMatcher';
import { StudyPods } from './components/StudyPods';
import { InterviewLab } from './components/InterviewLab';
import { ProgressView } from './components/ProgressView';
import { OnboardingModal } from './components/OnboardingModal';
import { AIChatModal } from './components/AIChatModal';
import { PageLoader } from './components/PageLoader';

function MainContent() {
  const { activeTab, profile } = useCareer();
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);

  return (
    <>
      {loading && <PageLoader onComplete={() => setLoading(false)} />}
      
      <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
        <Navbar 
          onToggleSidebar={() => setSidebarOpen(prev => !prev)} 
          onOpenChat={() => setChatOpen(true)}
          onOpenOnboarding={() => setOnboardingOpen(true)}
        />

        <div className="flex-1 flex overflow-hidden">
          <Sidebar 
            isOpen={sidebarOpen} 
            onClose={() => setSidebarOpen(false)}
            onOpenOnboarding={() => setOnboardingOpen(true)}
          />

          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            {activeTab === 'landing' && <LandingPage onOpenOnboarding={() => setOnboardingOpen(true)} />}
            {activeTab === 'dashboard' && <Dashboard onOpenOnboarding={() => setOnboardingOpen(true)} />}
            {activeTab === 'graph' && <CareerExplorationGraph />}
            {activeTab === 'explorer' && <CareerExplorer />}
            {activeTab === 'assessment' && <SkillAssessment />}
            {activeTab === 'gaps' && <SkillGapAnalysis />}
            {activeTab === 'roadmap' && <RoadmapView />}
            {activeTab === 'projects' && <ProjectHub />}
            {activeTab === 'resume' && <ResumeBuilder />}
            {activeTab === 'jobs' && <JobMatcher />}
            {activeTab === 'pods' && <StudyPods />}
            {activeTab === 'analytics-graphs' && <AnalyticsGraphView />}
            {activeTab === 'interview' && <InterviewLab />}
            {activeTab === 'progress' && <ProgressView />}
          </main>
        </div>

        <OnboardingModal isOpen={onboardingOpen} onClose={() => setOnboardingOpen(false)} />
        <AIChatModal isOpen={chatOpen} onClose={() => setChatOpen(false)} />
      </div>
    </>
  );
}

export default function App() {
  return (
    <CareerProvider>
      <MainContent />
    </CareerProvider>
  );
}
