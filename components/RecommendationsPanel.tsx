'use client';

import { Recommendation } from '@/types';

interface RecommendationsPanelProps {
  recommendations: Recommendation[];
}

export default function RecommendationsPanel({ recommendations }: RecommendationsPanelProps) {
  const simulationRecs = recommendations.filter(r => r.type === 'simulation');
  const jobRecs = recommendations.filter(r => r.type === 'job');

  return (
    <div className="glass rounded-2xl shadow-xl p-6 animate-fade-in border border-white/20">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
        What should I do next? 🚀
      </h2>

      {/* Simulation Recommendations */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Recommended Simulations ({simulationRecs.length})
        </h3>
        
          {simulationRecs.length === 0 ? (
          <div className="text-center py-12 text-gray-500 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border-2 border-dashed border-gray-200">
            <div className="text-4xl mb-2">💡</div>
            <p>No simulation recommendations available</p>
          </div>
        ) : (
          <div className="space-y-4">
            {simulationRecs.map(rec => (
              <RecommendationCard key={rec.id} recommendation={rec} />
            ))}
          </div>
        )}
      </div>

      {/* Job Recommendations */}
      {jobRecs.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Job Recommendations ({jobRecs.length})
          </h3>
          <div className="space-y-4">
            {jobRecs.map(rec => (
              <RecommendationCard key={rec.id} recommendation={rec} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-800',
    Intermediate: 'bg-yellow-100 text-yellow-800',
    Advanced: 'bg-red-100 text-red-800',
  };

  return (
    <div className="border-2 border-gray-200 rounded-xl p-5 hover-lift smooth-transition bg-gradient-to-br from-blue-50 via-purple-50 to-white shadow-md card-glow">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{recommendation.title}</h4>
          {recommendation.company && (
            <p className="text-sm text-gray-600">{recommendation.company}</p>
          )}
          {recommendation.role && (
            <p className="text-xs text-gray-500 mt-1">{recommendation.role}</p>
          )}
        </div>
      </div>

      {recommendation.difficulty && (
        <div className="flex flex-wrap gap-2 mb-3">
          <span className={`text-xs px-2 py-1 rounded ${difficultyColors[recommendation.difficulty]}`}>
            {recommendation.difficulty}
          </span>
          {recommendation.estimatedTime && (
            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
              ~{recommendation.estimatedTime} min
            </span>
          )}
        </div>
      )}

      {recommendation.location && (
        <p className="text-sm text-gray-600 mb-2">📍 {recommendation.location}</p>
      )}

      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-4 mt-4 text-white shadow-lg">
        <p className="text-sm">
          <span className="font-bold">💡 Why recommended:</span> {recommendation.reason}
        </p>
      </div>

      <button className="mt-4 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl hover:shadow-lg smooth-transition text-sm font-bold hover:scale-105">
        {recommendation.type === 'simulation' ? '🎯 Start Simulation' : '👀 View Job'}
      </button>
    </div>
  );
}

