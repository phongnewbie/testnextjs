import { getRecommendationsByLowestSkills } from '@/data/mockData';
import { Skill, Recommendation } from '@/types';

describe('Recommendation Logic', () => {
  const mockSkills: Skill[] = [
    { id: 'skill1', name: 'Skill 1', score: 90, proficiency: 'Advanced' },
    { id: 'skill2', name: 'Skill 2', score: 60, proficiency: 'Intermediate' },
    { id: 'skill3', name: 'Skill 3', score: 40, proficiency: 'Beginner' },
    { id: 'skill4', name: 'Skill 4', score: 30, proficiency: 'Beginner' },
  ];

  const mockRecommendations: Recommendation[] = [
    {
      id: 'rec1',
      type: 'simulation',
      title: 'Recommendation 1',
      reason: 'Improves skill2',
      requiredSkills: ['skill2'],
    },
    {
      id: 'rec2',
      type: 'simulation',
      title: 'Recommendation 2',
      reason: 'Improves skill3',
      requiredSkills: ['skill3'],
    },
    {
      id: 'rec3',
      type: 'simulation',
      title: 'Recommendation 3',
      reason: 'Improves skill1',
      requiredSkills: ['skill1'],
    },
    {
      id: 'rec4',
      type: 'simulation',
      title: 'Recommendation 4',
      reason: 'Improves skill4',
      requiredSkills: ['skill4'],
    },
  ];

  it('should return recommendations based on lowest skills', () => {
    const result = getRecommendationsByLowestSkills(mockSkills, mockRecommendations);
    
    // Should recommend based on lowest 3 skills: skill4 (30), skill3 (40), skill2 (60)
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(rec => rec.type === 'simulation')).toBe(true);
    
    // Should include recommendations for lowest skills
    const recommendedSkillIds = result.flatMap(rec => rec.requiredSkills || []);
    expect(recommendedSkillIds).toContain('skill4');
    expect(recommendedSkillIds).toContain('skill3');
  });

  it('should not include recommendations for highest skills', () => {
    const result = getRecommendationsByLowestSkills(mockSkills, mockRecommendations);
    
    const recommendedSkillIds = result.flatMap(rec => rec.requiredSkills || []);
    expect(recommendedSkillIds).not.toContain('skill1'); // Highest score (90)
  });

  it('should return empty array when no recommendations match lowest skills', () => {
    const noMatchRecommendations: Recommendation[] = [
      {
        id: 'rec1',
        type: 'simulation',
        title: 'Recommendation 1',
        reason: 'Improves skill1',
        requiredSkills: ['skill1'], // Only highest skill
      },
    ];
    
    const result = getRecommendationsByLowestSkills(mockSkills, noMatchRecommendations);
    expect(result).toHaveLength(0);
  });
});

