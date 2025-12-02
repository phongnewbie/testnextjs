'use client';

import { Simulation, SimulationStatus } from '@/types';
import Image from 'next/image';

interface SimulationListProps {
  simulations: Simulation[];
  selectedSkillId?: string;
  onSimulationClick?: (simulation: Simulation) => void;
}

export default function SimulationList({ 
  simulations, 
  selectedSkillId,
  onSimulationClick 
}: SimulationListProps) {
  const filteredSimulations = selectedSkillId
    ? simulations.filter(sim => sim.skills.includes(selectedSkillId))
    : simulations;

  const groupedSimulations = {
    'in-progress': filteredSimulations.filter(s => s.status === 'in-progress'),
    'completed': filteredSimulations.filter(s => s.status === 'completed'),
    'not-started': filteredSimulations.filter(s => s.status === 'not-started'),
  };

  const statusLabels: Record<SimulationStatus, string> = {
    'in-progress': 'In Progress',
    'completed': 'Completed',
    'not-started': 'Not Started',
  };

  return (
    <div className="glass rounded-2xl shadow-xl p-6 animate-fade-in border border-white/20">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
        Active & Completed Simulations
      </h2>
      
      {selectedSkillId && (
        <div className="mb-4 p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white shadow-lg animate-fade-in">
          <span className="text-sm font-medium">
            ✨ Showing simulations filtered by skill
          </span>
        </div>
      )}

      {Object.entries(groupedSimulations).map(([status, sims]) => (
        <div key={status} className="mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></span>
            {statusLabels[status as SimulationStatus]} 
            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">
              {sims.length}
            </span>
          </h3>
          
          {sims.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border-2 border-dashed border-gray-200">
              <p className="text-lg">No {statusLabels[status as SimulationStatus].toLowerCase()} simulations</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sims.map(simulation => (
                <SimulationCard
                  key={simulation.id}
                  simulation={simulation}
                  onClick={() => onSimulationClick?.(simulation)}
                />
              ))}
            </div>
          )}
        </div>
      ))}

      {filteredSimulations.length === 0 && !selectedSkillId && (
        <div className="text-center py-16 text-gray-500">
          <div className="text-6xl mb-4">📚</div>
          <p className="text-xl font-semibold mb-2">You haven't started any simulations yet</p>
          <p className="text-sm">Explore our recommendations to get started! 🚀</p>
        </div>
      )}
    </div>
  );
}

function SimulationCard({ 
  simulation, 
  onClick 
}: { 
  simulation: Simulation; 
  onClick: () => void;
}) {
  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-800',
    Intermediate: 'bg-yellow-100 text-yellow-800',
    Advanced: 'bg-red-100 text-red-800',
  };

  return (
    <div
      onClick={onClick}
      className="border-2 border-gray-200 rounded-xl p-5 hover-lift cursor-pointer bg-white/80 backdrop-blur-sm card-glow smooth-transition group"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick();
        }
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 mb-1 text-lg group-hover:text-blue-600 smooth-transition">{simulation.title}</h4>
          <p className="text-sm text-gray-600 font-medium">{simulation.company}</p>
        </div>
        {simulation.companyLogo && (
          <div className="relative w-12 h-12 rounded overflow-hidden ml-2">
            <Image
              src={simulation.companyLogo}
              alt={simulation.company}
              fill
              className="object-cover"
            />
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <span className="text-xs px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full font-medium shadow-sm">
          {simulation.role}
        </span>
        <span className={`text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm ${difficultyColors[simulation.difficulty]}`}>
          {simulation.difficulty}
        </span>
        {simulation.estimatedTime && (
          <span className="text-xs px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full font-medium shadow-sm">
            ⏱️ ~{simulation.estimatedTime} min
          </span>
        )}
      </div>

      {simulation.status === 'completed' && simulation.score !== undefined && (
        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Score</span>
            <span className="font-semibold text-gray-900">{simulation.score}%</span>
          </div>
        </div>
      )}

      {simulation.progress > 0 && (
        <div className="mb-3">
          <div className="flex justify-between text-xs font-semibold text-gray-600 mb-2">
            <span>Progress</span>
            <span className="text-blue-600">{simulation.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full progress-bar shadow-sm"
              style={{ width: `${simulation.progress}%` }}
            />
          </div>
        </div>
      )}

      {simulation.lastActivityDate && (
        <p className="text-xs text-gray-500 mt-2">
          Last activity: {new Date(simulation.lastActivityDate).toLocaleDateString()}
        </p>
      )}
    </div>
  );
}

