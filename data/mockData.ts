import { DashboardData, Simulation, Skill, Recommendation } from '@/types';

// Mock Skills
export const mockSkills: Skill[] = [
  { id: 'data-analysis', name: 'Data Analysis', score: 75, proficiency: 'Intermediate' },
  { id: 'communication', name: 'Communication', score: 85, proficiency: 'Advanced' },
  { id: 'problem-solving', name: 'Problem Solving', score: 70, proficiency: 'Intermediate' },
  { id: 'stakeholder-management', name: 'Stakeholder Management', score: 60, proficiency: 'Beginner' },
  { id: 'domain-knowledge', name: 'Domain Knowledge', score: 80, proficiency: 'Advanced' },
  { id: 'project-management', name: 'Project Management', score: 65, proficiency: 'Intermediate' },
  { id: 'technical-skills', name: 'Technical Skills', score: 55, proficiency: 'Beginner' },
  { id: 'leadership', name: 'Leadership', score: 50, proficiency: 'Beginner' },
];

// Mock Simulations
export const mockSimulations: Simulation[] = [
  {
    id: '1',
    title: 'AI Product Manager',
    company: 'TechCorp',
    role: 'AI Product Manager',
    difficulty: 'Advanced',
    status: 'completed',
    progress: 100,
    lastActivityDate: '2024-01-15',
    score: 88,
    skills: ['communication', 'stakeholder-management', 'domain-knowledge'],
    estimatedTime: 180,
  },
  {
    id: '2',
    title: 'Data Analyst',
    company: 'DataWorks',
    role: 'Data Analyst',
    difficulty: 'Intermediate',
    status: 'in-progress',
    progress: 65,
    lastActivityDate: '2024-01-20',
    skills: ['data-analysis', 'problem-solving', 'technical-skills'],
    estimatedTime: 120,
  },
  {
    id: '3',
    title: 'Digital Marketing Executive',
    company: 'Shopee',
    role: 'Digital Marketing Executive',
    difficulty: 'Beginner',
    status: 'completed',
    progress: 100,
    lastActivityDate: '2024-01-10',
    score: 92,
    skills: ['communication', 'domain-knowledge'],
    estimatedTime: 90,
  },
  {
    id: '4',
    title: 'Campaign Marketing Executive',
    company: 'F&B Retail Co.',
    role: 'Campaign Marketing Executive',
    difficulty: 'Intermediate',
    status: 'in-progress',
    progress: 40,
    lastActivityDate: '2024-01-18',
    skills: ['communication', 'stakeholder-management', 'project-management'],
    estimatedTime: 150,
  },
  {
    id: '5',
    title: 'Product Manager',
    company: 'StartupX',
    role: 'Product Manager',
    difficulty: 'Advanced',
    status: 'not-started',
    progress: 0,
    lastActivityDate: '',
    skills: ['stakeholder-management', 'project-management', 'leadership'],
    estimatedTime: 200,
  },
  {
    id: '6',
    title: 'Business Analyst',
    company: 'Consulting Inc.',
    role: 'Business Analyst',
    difficulty: 'Intermediate',
    status: 'not-started',
    progress: 0,
    lastActivityDate: '',
    skills: ['data-analysis', 'communication', 'problem-solving'],
    estimatedTime: 140,
  },
];

// Mock Recommendations
export const mockRecommendations: Recommendation[] = [
  {
    id: 'rec1',
    type: 'simulation',
    title: 'Senior Product Manager',
    company: 'TechCorp',
    role: 'Senior Product Manager',
    difficulty: 'Advanced',
    estimatedTime: 240,
    reason: 'Improves your Stakeholder Management and Leadership skills',
    requiredSkills: ['stakeholder-management', 'leadership'],
  },
  {
    id: 'rec2',
    type: 'simulation',
    title: 'Data Scientist',
    company: 'DataWorks',
    role: 'Data Scientist',
    difficulty: 'Advanced',
    estimatedTime: 200,
    reason: 'Builds on your Data Analysis skills and adds Technical Skills',
    requiredSkills: ['data-analysis', 'technical-skills'],
  },
  {
    id: 'rec3',
    type: 'simulation',
    title: 'Project Coordinator',
    company: 'ProjectCo',
    role: 'Project Coordinator',
    difficulty: 'Beginner',
    estimatedTime: 100,
    reason: 'Improves your Project Management skills',
    requiredSkills: ['project-management'],
  },
  {
    id: 'rec4',
    type: 'job',
    title: 'Junior Product Manager',
    company: 'TechStartup',
    role: 'Product Manager',
    location: 'Remote',
    reason: 'Matches your completed simulations and skills',
    requiredSkills: ['communication', 'stakeholder-management'],
  },
];

// Mock Learner
export const mockLearner = {
  id: 'learner1',
  name: 'Kim Nguyen',
  avatar: 'data:image/jpeg;base64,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',
  tagline: 'Keep learning and growing! You\'re making great progress!',
};

// Complete Mock Dashboard Data
export const mockDashboardData: DashboardData = {
  learner: mockLearner,
  kpis: {
    simulationsStarted: 4,
    simulationsCompleted: 2,
    averageScore: 90,
    completionRate: 50,
    currentStreak: 7,
    learningDaysThisWeek: 5,
    careerActivationRate: 68,
  },
  simulations: mockSimulations,
  skills: mockSkills,
  recommendations: mockRecommendations,
};

// Helper function to get simulations by skill
export function getSimulationsBySkill(skillId: string, simulations: Simulation[]): Simulation[] {
  return simulations.filter(sim => sim.skills.includes(skillId));
}

// Helper function to get recommendations based on lowest skills
export function getRecommendationsByLowestSkills(
  skills: Skill[],
  allRecommendations: Recommendation[]
): Recommendation[] {
  const sortedSkills = [...skills].sort((a, b) => a.score - b.score);
  const lowestSkillIds = sortedSkills.slice(0, 3).map(s => s.id);
  
  return allRecommendations.filter(rec => {
    if (rec.type === 'simulation' && rec.requiredSkills) {
      return rec.requiredSkills.some(skillId => lowestSkillIds.includes(skillId));
    }
    return false;
  });
}

// Helper function to calculate KPIs from simulations
export function calculateKPIs(simulations: Simulation[]) {
  const started = simulations.filter(s => s.status !== 'not-started').length;
  const completed = simulations.filter(s => s.status === 'completed').length;
  const completedWithScores = simulations.filter(s => s.status === 'completed' && s.score !== undefined);
  const averageScore = completedWithScores.length > 0
    ? Math.round(completedWithScores.reduce((sum, s) => sum + (s.score || 0), 0) / completedWithScores.length)
    : 0;
  const completionRate = started > 0 ? Math.round((completed / started) * 100) : 0;
  
  // Calculate streak (simplified - check if there's activity in the last 7 days)
  const today = new Date();
  const last7Days = simulations.filter(s => {
    if (!s.lastActivityDate) return false;
    const activityDate = new Date(s.lastActivityDate);
    const diffTime = today.getTime() - activityDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  }).length;
  
  const currentStreak = Math.min(7, last7Days);
  const learningDaysThisWeek = Math.min(7, last7Days);
  
  // Career activation rate (simplified)
  const careerActivationRate = started > 0 ? Math.round((completed / simulations.length) * 100 * 0.8) : 0;

  return {
    simulationsStarted: started,
    simulationsCompleted: completed,
    averageScore,
    completionRate,
    currentStreak,
    learningDaysThisWeek,
    careerActivationRate,
  };
}

