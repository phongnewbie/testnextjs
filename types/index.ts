export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type SimulationStatus = 'in-progress' | 'completed' | 'not-started';

export type Skill = {
  id: string;
  name: string;
  score: number; // 0-100
  proficiency: 'Beginner' | 'Intermediate' | 'Advanced';
};

export type Simulation = {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  role: string;
  difficulty: Difficulty;
  status: SimulationStatus;
  progress: number; // 0-100
  lastActivityDate: string;
  score?: number; // 0-100, only for completed
  skills: string[]; // Skill IDs
  estimatedTime?: number; // minutes
};

export type Recommendation = {
  id: string;
  type: 'simulation' | 'job';
  title: string;
  company?: string;
  role?: string;
  difficulty?: Difficulty;
  estimatedTime?: number;
  reason: string;
  requiredSkills?: string[];
  location?: string;
};

export type Learner = {
  id: string;
  name: string;
  avatar?: string;
  tagline?: string;
};

export type DashboardData = {
  learner: Learner;
  kpis: {
    simulationsStarted: number;
    simulationsCompleted: number;
    averageScore: number;
    completionRate: number;
    currentStreak: number;
    learningDaysThisWeek: number;
    careerActivationRate: number;
  };
  simulations: Simulation[];
  skills: Skill[];
  recommendations: Recommendation[];
};

