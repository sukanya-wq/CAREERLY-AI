export interface UserProfile {
  name: string;
  degree: string;
  year: string;
  interests: string[];
  currentSkills: string[];
  experienceLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  preferredCareer: string;
  weeklyHours: number;
  targetDurationWeeks: number; // 4, 8, or 12
  isOnboarded: boolean;
  resumeText?: string;
  githubHandle?: string;
  streakDays: number;
  badges: string[];
}

export interface CareerProfile {
  id: string;
  title: string;
  category: string;
  description: string;
  salaryRange: string;
  demandScore: number; // 0-100
  requiredSkills: { name: string; weight: number }[]; // weight 1-5
  keyResponsibilities: string[];
  entryRequirements: string[];
  builtInQuestions: QuizQuestion[];
  defaultProjects: ProjectRecommendation[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  skillTag: string;
}

export interface AssessmentResult {
  roleId: string;
  roleTitle: string;
  date: string;
  score: number; // percentage 0-100
  totalQuestions: number;
  correctCount: number;
  skillBreakdown: { [skillName: string]: { correct: number; total: number } };
  answers: { [questionId: number]: number };
}

export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  category: string;
  completed: boolean;
}

export interface RoadmapWeek {
  weekNumber: number;
  title: string;
  objective: string;
  tasks: RoadmapTask[];
  deliverables: string[];
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  problem: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  skills: string[];
  techStack: string[];
  milestones: string[];
  expectedOutput: string;
  portfolioValue: string;
  completed?: boolean;
}

export interface JobOpening {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Internship' | 'Full-time' | 'Contract';
  salary: string;
  requiredSkills: string[];
  matchScore?: number;
  description: string;
}

export interface StudyPod {
  id: string;
  name: string;
  careerFocus: string;
  membersCount: number;
  activeTopic: string;
  recentActivity: string;
  joined?: boolean;
}

export interface InterviewFeedbackData {
  score: number;
  strengths: string[];
  missingConcepts: string[];
  improvedSampleAnswer: string;
  keyTips: string[];
}

export type ActiveTab = 
  | 'landing'
  | 'dashboard'
  | 'explorer'
  | 'assessment'
  | 'gaps'
  | 'roadmap'
  | 'projects'
  | 'jobs'
  | 'pods'
  | 'interview'
  | 'progress'
  | 'onboarding';
