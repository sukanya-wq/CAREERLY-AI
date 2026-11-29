import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, AssessmentResult, RoadmapWeek, ProjectRecommendation } from '../types';
import { CAREER_PROFILES } from '../data/careerData';

interface CareerContextType {
  profile: UserProfile;
  updateProfile: (newProfile: Partial<UserProfile>) => void;
  assessmentResults: AssessmentResult[];
  saveAssessmentResult: (result: AssessmentResult) => void;
  currentRoadmap: RoadmapWeek[] | null;
  generateRoadmap: (targetCareer: string, durationWeeks: number, weeklyHours: number) => Promise<void>;
  isGeneratingRoadmap: boolean;
  toggleTaskCompletion: (weekNum: number, taskId: string) => void;
  projects: ProjectRecommendation[];
  toggleProjectCompletion: (projectId: string) => void;
  resetProgress: () => void;
  calculateReadinessScore: (targetRoleTitle: string) => number;
  isLocalMode: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const defaultProfile: UserProfile = {
  name: 'Alex Johnson',
  degree: 'B.S. Computer Science',
  year: 'Junior (3rd Year)',
  interests: ['Artificial Intelligence', 'Web Development', 'Cloud Systems'],
  currentSkills: ['JavaScript', 'Python', 'HTML/CSS', 'Git'],
  experienceLevel: 'Intermediate',
  preferredCareer: 'AI/ML Engineer',
  weeklyHours: 12,
  targetDurationWeeks: 8,
  isOnboarded: false,
  streakDays: 5,
  badges: ['Early Adopter', 'AI Pathfinder']
};

const CareerContext = createContext<CareerContextType | undefined>(undefined);

export const CareerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('careerly_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return defaultProfile;
  });

  const [assessmentResults, setAssessmentResults] = useState<AssessmentResult[]>(() => {
    const saved = localStorage.getItem('careerly_assessments');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [currentRoadmap, setCurrentRoadmap] = useState<RoadmapWeek[] | null>(() => {
    const saved = localStorage.getItem('careerly_roadmap');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return null;
  });

  const [projects, setProjects] = useState<ProjectRecommendation[]>(() => {
    const saved = localStorage.getItem('careerly_projects');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    // Initialize default projects from career profiles
    const allProj: ProjectRecommendation[] = [];
    CAREER_PROFILES.forEach(c => {
      c.defaultProjects.forEach(p => {
        allProj.push({ ...p, completed: false });
      });
    });
    return allProj;
  });

  const [activeTab, setActiveTab] = useState<string>(() => {
    return profile.isOnboarded ? 'dashboard' : 'landing';
  });

  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState<boolean>(false);
  const isLocalMode = true; // LocalStorage persistence active

  useEffect(() => {
    localStorage.setItem('careerly_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('careerly_assessments', JSON.stringify(assessmentResults));
  }, [assessmentResults]);

  useEffect(() => {
    if (currentRoadmap) {
      localStorage.setItem('careerly_roadmap', JSON.stringify(currentRoadmap));
    }
  }, [currentRoadmap]);

  useEffect(() => {
    localStorage.setItem('careerly_projects', JSON.stringify(projects));
  }, [projects]);

  const updateProfile = (newProfile: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...newProfile, isOnboarded: true }));
  };

  const saveAssessmentResult = (result: AssessmentResult) => {
    setAssessmentResults(prev => [result, ...prev.filter(r => r.roleId !== result.roleId)]);
  };

  const generateRoadmap = async (targetCareer: string, durationWeeks: number, weeklyHours: number) => {
    setIsGeneratingRoadmap(true);
    try {
      const res = await fetch('/api/gemini/roadmap-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile,
          targetCareer,
          durationWeeks,
          weeklyHours,
          assessedSkills: assessmentResults
        })
      });
      if (!res.ok) throw new Error('Failed to generate roadmap from AI');
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        setCurrentRoadmap(data);
      } else {
        throw new Error('Invalid roadmap format');
      }
    } catch (err) {
      console.error('Roadmap generation error, falling back to smart built-in roadmap:', err);
      // Fallback robust roadmap generator
      const fallbackWeeks: RoadmapWeek[] = [];
      const totalWeeks = durationWeeks;
      for (let w = 1; w <= totalWeeks; w++) {
        fallbackWeeks.push({
          weekNumber: w,
          title: `Week ${w}: Core Competency & Hands-on Implementation`,
          objective: `Master essential principles and build applied components for ${targetCareer}.`,
          tasks: [
            { id: `t-${w}-1`, title: `Study foundational concepts for ${targetCareer}`, description: `Review official documentation, architecture patterns, and best practices.`, estimatedHours: Math.round(weeklyHours * 0.4), category: 'Learning', completed: false },
            { id: `t-${w}-2`, title: `Build applied milestone project module #${w}`, description: `Implement code components and run verification tests.`, estimatedHours: Math.round(weeklyHours * 0.6), category: 'Project', completed: false }
          ],
          deliverables: [`Working code module for Week ${w}`, `Self-assessment reflection notes`]
        });
      }
      setCurrentRoadmap(fallbackWeeks);
    } finally {
      setIsGeneratingRoadmap(false);
    }
  };

  const toggleTaskCompletion = (weekNum: number, taskId: string) => {
    if (!currentRoadmap) return;
    const updated = currentRoadmap.map(week => {
      if (week.weekNumber === weekNum) {
        return {
          ...week,
          tasks: week.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
        };
      }
      return week;
    });
    setCurrentRoadmap(updated);
  };

  const toggleProjectCompletion = (projectId: string) => {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, completed: !p.completed } : p));
  };

  const resetProgress = () => {
    localStorage.removeItem('careerly_profile');
    localStorage.removeItem('careerly_assessments');
    localStorage.removeItem('careerly_roadmap');
    localStorage.removeItem('careerly_projects');
    setProfile(defaultProfile);
    setAssessmentResults([]);
    setCurrentRoadmap(null);
    setProjects([]);
    setActiveTab('landing');
  };

  const calculateReadinessScore = (targetRoleTitle: string): number => {
    const assessment = assessmentResults.find(a => a.roleTitle.toLowerCase() === targetRoleTitle.toLowerCase());
    const roleProfile = CAREER_PROFILES.find(c => c.title.toLowerCase() === targetRoleTitle.toLowerCase());
    
    let baseScore = 40; // baseline
    if (assessment) {
      baseScore = Math.max(baseScore, assessment.score);
    }

    if (roleProfile && profile.currentSkills.length > 0) {
      const matchedSkills = roleProfile.requiredSkills.filter(rs => 
        profile.currentSkills.some(cs => cs.toLowerCase().includes(rs.name.toLowerCase().split('/')[0].trim()))
      );
      const skillMatchBonus = (matchedSkills.length / roleProfile.requiredSkills.length) * 35;
      baseScore = Math.min(98, Math.round(baseScore * 0.5 + skillMatchBonus + 20));
    }

    if (currentRoadmap) {
      const totalTasks = currentRoadmap.reduce((acc, w) => acc + w.tasks.length, 0);
      const completedTasks = currentRoadmap.reduce((acc, w) => acc + w.tasks.filter(t => t.completed).length, 0);
      if (totalTasks > 0) {
        const taskBonus = (completedTasks / totalTasks) * 15;
        baseScore = Math.min(99, Math.round(baseScore + taskBonus));
      }
    }

    return Math.min(99, Math.max(15, baseScore));
  };

  return (
    <CareerContext.Provider value={{
      profile,
      updateProfile,
      assessmentResults,
      saveAssessmentResult,
      currentRoadmap,
      generateRoadmap,
      isGeneratingRoadmap,
      toggleTaskCompletion,
      projects,
      toggleProjectCompletion,
      resetProgress,
      calculateReadinessScore,
      isLocalMode,
      activeTab,
      setActiveTab
    }}>
      {children}
    </CareerContext.Provider>
  );
};

export const useCareer = () => {
  const context = useContext(CareerContext);
  if (!context) throw new Error('useCareer must be used within a CareerProvider');
  return context;
};
