'use client';

import { Simulation, Skill } from '@/types';
import { X } from 'lucide-react';

interface SimulationModalProps {
  simulation: Simulation | null;
  skills: Skill[];
  onClose: () => void;
  onUpdateProgress?: (id: string, progress: number) => void;
  onComplete?: (id: string) => void;
}

export default function SimulationModal({
  simulation,
  skills,
  onClose,
  onUpdateProgress,
  onComplete,
}: SimulationModalProps) {
  if (!simulation) return null;

  const simulationSkills = skills.filter(s => simulation.skills.includes(s.id));

  const handleProgressChange = (newProgress: number) => {
    if (newProgress >= 0 && newProgress <= 100) {
      onUpdateProgress?.(simulation.id, newProgress);
    }
  };

  const handleComplete = () => {
    if (simulation.progress === 100) {
      onComplete?.(simulation.id);
    } else {
      handleProgressChange(100);
      setTimeout(() => onComplete?.(simulation.id), 300);
    }
  };

  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-800',
    Intermediate: 'bg-yellow-100 text-yellow-800',
    Advanced: 'bg-red-100 text-red-800',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-5 flex items-start justify-between rounded-t-2xl shadow-lg">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-2">{simulation.title}</h2>
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm text-blue-100">{simulation.company}</span>
              <span className="text-sm text-blue-200">•</span>
              <span className="text-sm text-blue-100">{simulation.role}</span>
              <span className={`text-xs px-3 py-1 rounded-full font-semibold ${difficultyColors[simulation.difficulty]}`}>
                {simulation.difficulty}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="ml-4 p-2 hover:bg-white/20 rounded-full transition-colors text-white"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Progress Section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Progress</h3>
              <span className="text-2xl font-bold text-blue-600">{simulation.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${simulation.progress}%` }}
              />
            </div>
            
            {simulation.status === 'in-progress' && (
              <div className="flex gap-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={simulation.progress}
                  onChange={(e) => handleProgressChange(parseInt(e.target.value))}
                  className="flex-1"
                />
                <button
                  onClick={() => handleProgressChange(Math.max(0, simulation.progress - 10))}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl transition-all font-semibold hover:scale-105"
                >
                  -10%
                </button>
                <button
                  onClick={() => handleProgressChange(Math.min(100, simulation.progress + 10))}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl transition-all font-semibold hover:scale-105"
                >
                  +10%
                </button>
              </div>
            )}
          </div>

          {/* Score (if completed) */}
          {simulation.status === 'completed' && simulation.score !== undefined && (
            <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl p-5 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold text-lg">🎉 Final Score</span>
                <span className="text-4xl font-extrabold text-white">{simulation.score}%</span>
              </div>
            </div>
          )}

          {/* Skills */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Skills Developed</h3>
            <div className="flex flex-wrap gap-2">
              {simulationSkills.map(skill => (
                <div
                  key={skill.id}
                  className="px-4 py-3 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl shadow-sm"
                >
                  <div className="text-sm font-bold text-blue-900">{skill.name}</div>
                  <div className="text-xs text-blue-600 font-medium">{skill.proficiency}</div>
                  <div className="text-xs font-bold text-blue-700 mt-1">{skill.score}/100</div>
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600">Status</div>
              <div className="text-lg font-semibold text-gray-900 capitalize">
                {simulation.status.replace('-', ' ')}
              </div>
            </div>
            {simulation.estimatedTime && (
              <div>
                <div className="text-sm text-gray-600">Estimated Time</div>
                <div className="text-lg font-semibold text-gray-900">
                  {simulation.estimatedTime} minutes
                </div>
              </div>
            )}
            {simulation.lastActivityDate && (
              <div>
                <div className="text-sm text-gray-600">Last Activity</div>
                <div className="text-lg font-semibold text-gray-900">
                  {new Date(simulation.lastActivityDate).toLocaleDateString()}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            {simulation.status === 'in-progress' && (
              <>
                <button
                  onClick={handleComplete}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all font-bold hover:scale-105"
                >
                  {simulation.progress === 100 ? '🎉 Complete Simulation' : 'Complete Now'}
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-all font-semibold"
                >
                  Continue Later
                </button>
              </>
            )}
            {simulation.status === 'not-started' && (
              <button
                onClick={() => {
                  onUpdateProgress?.(simulation.id, 1);
                  onClose();
                }}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all font-bold hover:scale-105"
              >
                🚀 Start Simulation
              </button>
            )}
            {simulation.status === 'completed' && (
              <button
                onClick={onClose}
                className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all font-bold hover:scale-105"
              >
                🏆 View Certificate
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

