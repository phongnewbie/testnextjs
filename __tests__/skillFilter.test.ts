import { getSimulationsBySkill } from '@/data/mockData';
import { Simulation } from '@/types';

describe('Skill Filtering Logic', () => {
  const mockSimulations: Simulation[] = [
    {
      id: '1',
      title: 'Test Simulation 1',
      company: 'Company A',
      role: 'Role A',
      difficulty: 'Beginner',
      status: 'completed',
      progress: 100,
      lastActivityDate: '2024-01-15',
      score: 90,
      skills: ['data-analysis', 'communication'],
    },
    {
      id: '2',
      title: 'Test Simulation 2',
      company: 'Company B',
      role: 'Role B',
      difficulty: 'Intermediate',
      status: 'in-progress',
      progress: 50,
      lastActivityDate: '2024-01-20',
      skills: ['data-analysis', 'problem-solving'],
    },
    {
      id: '3',
      title: 'Test Simulation 3',
      company: 'Company C',
      role: 'Role C',
      difficulty: 'Advanced',
      status: 'not-started',
      progress: 0,
      lastActivityDate: '',
      skills: ['communication', 'stakeholder-management'],
    },
  ];

  it('should filter simulations by skill ID', () => {
    const result = getSimulationsBySkill('data-analysis', mockSimulations);
    
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe('1');
    expect(result[1].id).toBe('2');
    expect(result.every(sim => sim.skills.includes('data-analysis'))).toBe(true);
  });

  it('should return empty array when no simulations match the skill', () => {
    const result = getSimulationsBySkill('non-existent-skill', mockSimulations);
    
    expect(result).toHaveLength(0);
  });

  it('should return all simulations when skill matches multiple', () => {
    const result = getSimulationsBySkill('communication', mockSimulations);
    
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe('1');
    expect(result[1].id).toBe('3');
  });
});

