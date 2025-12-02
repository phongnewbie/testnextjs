'use client';

import { Skill } from '@/types';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';

interface SkillsChartProps {
  skills: Skill[];
  selectedSkillId?: string;
  onSkillClick: (skillId: string | undefined) => void;
  chartType?: 'radar' | 'bar';
  showHeader?: boolean;
}

export default function SkillsChart({ 
  skills, 
  selectedSkillId, 
  onSkillClick,
  chartType = 'bar',
  showHeader = true
}: SkillsChartProps) {
  const chartData = skills.map(skill => ({
    name: skill.name,
    score: skill.score,
    proficiency: skill.proficiency,
    id: skill.id,
  }));

  return (
    <div className="glass rounded-xl p-6">
      {showHeader && (
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skills Overview</h2>
          <div className="flex gap-2">
            <button
              onClick={() => onSkillClick(undefined)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                !selectedSkillId
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Clear Filter
            </button>
          </div>
        </div>
      )}

      <div className="mb-4">
        <p className="text-sm text-gray-600">
          Click on a skill card below to filter simulations. Scores range from 0-100.
        </p>
      </div>

      <div className="w-full h-80 mt-4">
        {chartType === 'radar' ? (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid />
              <PolarAngleAxis 
                dataKey="name" 
                tick={{ fontSize: 12 }}
              />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis dataKey="name" type="category" width={150} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="score" fill="#3b82f6">
                {chartData.map((entry) => (
                  <Cell 
                    key={entry.id} 
                    fill={entry.id === selectedSkillId ? '#1d4ed8' : '#3b82f6'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Skill details list */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        {skills.map(skill => (
          <button
            key={skill.id}
            onClick={() => onSkillClick(skill.id === selectedSkillId ? undefined : skill.id)}
            className={`p-4 rounded-xl border-2 smooth-transition text-left hover-lift ${
              selectedSkillId === skill.id
                ? 'border-blue-600 bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg scale-105'
                : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
            }`}
          >
            <div className="text-sm font-bold text-gray-900 mb-1">{skill.name}</div>
            <div className="text-xs text-gray-600 font-medium mb-2">{skill.proficiency}</div>
            <div className="text-xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {skill.score}/100
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

