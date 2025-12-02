'use client';

import { useState, useMemo, useCallback } from 'react';
import HeaderSnapshot from '@/components/HeaderSnapshot';
import SimulationList from '@/components/SimulationList';
import SkillsChart from '@/components/SkillsChart';
import RecommendationsPanel from '@/components/RecommendationsPanel';
import SimulationModal from '@/components/SimulationModal';
import SearchAndFilter from '@/components/SearchAndFilter';
import { ToastContainer } from '@/components/Toast';
import { useToast } from '@/hooks/useToast';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { mockDashboardData, calculateKPIs } from '@/data/mockData';
import { Simulation, DashboardData } from '@/types';
import { BarChart3, Radar } from 'lucide-react';

export default function Dashboard() {
  // State management
  const [selectedSkillId, setSelectedSkillId] = useState<string | undefined>(undefined);
  const [selectedSimulation, setSelectedSimulation] = useState<Simulation | null>(null);
  const [filteredSimulations, setFilteredSimulations] = useState<Simulation[]>(mockDashboardData.simulations);
  const [chartType, setChartType] = useState<'bar' | 'radar'>('bar');
  const [sortBy, setSortBy] = useState<'date' | 'progress' | 'score' | 'name'>('date');
  
  // Persist simulations to localStorage
  const [simulations, setSimulations] = useLocalStorage<Simulation[]>(
    'simulations',
    mockDashboardData.simulations
  );
  
  // Persist skills to localStorage
  const [skills, setSkills] = useLocalStorage(
    'skills',
    mockDashboardData.skills
  );
  
  const { toasts, showToast, removeToast } = useToast();

  // Calculate KPIs based on current simulations
  const kpis = useMemo(() => calculateKPIs(simulations), [simulations]);

  // Sort simulations
  const sortedSimulations = useMemo(() => {
    const sims = [...filteredSimulations];
    switch (sortBy) {
      case 'progress':
        return sims.sort((a, b) => b.progress - a.progress);
      case 'score':
        return sims.sort((a, b) => (b.score || 0) - (a.score || 0));
      case 'name':
        return sims.sort((a, b) => a.title.localeCompare(b.title));
      case 'date':
      default:
        return sims.sort((a, b) => {
          if (!a.lastActivityDate) return 1;
          if (!b.lastActivityDate) return -1;
          return new Date(b.lastActivityDate).getTime() - new Date(a.lastActivityDate).getTime();
        });
    }
  }, [filteredSimulations, sortBy]);

  // Handle skill click
  const handleSkillClick = useCallback((skillId: string | undefined) => {
    setSelectedSkillId(skillId);
    if (skillId) {
      const skill = skills.find((s: any) => s.id === skillId);
      if (skill) {
        showToast(`Filtering by ${skill.name} skill`, 'info');
      }
    }
  }, [skills, showToast]);

  // Handle simulation click - open modal
  const handleSimulationClick = useCallback((simulation: Simulation) => {
    setSelectedSimulation(simulation);
  }, []);

  // Update simulation progress
  const handleUpdateProgress = useCallback((id: string, progress: number) => {
    setSimulations((prev) =>
      prev.map((sim) => {
        if (sim.id === id) {
          const updated = {
            ...sim,
            progress,
            lastActivityDate: new Date().toISOString().split('T')[0],
            status: progress > 0 && progress < 100 ? 'in-progress' as const : sim.status,
          };
          
          // Update selected simulation if it's the one being updated
          if (selectedSimulation?.id === id) {
            setSelectedSimulation(updated);
          }
          
          return updated;
        }
        return sim;
      })
    );
    
    if (progress === 100) {
      showToast(`Progress updated to 100%! Ready to complete.`, 'success');
    } else {
      showToast(`Progress updated to ${progress}%`, 'info');
    }
  }, [setSimulations, selectedSimulation, showToast]);

  // Complete simulation
  const handleComplete = useCallback((id: string) => {
    setSimulations((prev) =>
      prev.map((sim) => {
        if (sim.id === id) {
          // Generate a random score between 70-100 if not already set
          const score = sim.score || Math.floor(Math.random() * 31) + 70;
          
          // Update skills based on simulation completion
          setSkills((prevSkills: any[]) =>
            prevSkills.map((skill) => {
              if (sim.skills.includes(skill.id)) {
                // Increase skill score by 5-15 points
                const increase = Math.floor(Math.random() * 11) + 5;
                const newScore = Math.min(100, skill.score + increase);
                const newProficiency = 
                  newScore >= 80 ? 'Advanced' :
                  newScore >= 60 ? 'Intermediate' : 'Beginner';
                
                return {
                  ...skill,
                  score: newScore,
                  proficiency: newProficiency,
                };
              }
              return skill;
            })
          );
          
          const completed = {
            ...sim,
            progress: 100,
            status: 'completed' as const,
            score,
            lastActivityDate: new Date().toISOString().split('T')[0],
          };
          
          // Update selected simulation
          if (selectedSimulation?.id === id) {
            setSelectedSimulation(completed);
          }
          
          return completed;
        }
        return sim;
      })
    );
    
    showToast('🎉 Simulation completed! Your skills have improved!', 'success');
  }, [setSimulations, setSkills, selectedSimulation, showToast]);

  // Start simulation
  const handleStartSimulation = useCallback((id: string) => {
    handleUpdateProgress(id, 1);
    showToast('Simulation started! Good luck!', 'info');
  }, [handleUpdateProgress, showToast]);

  return (
    <div className="min-h-screen">
      <ToastContainer toasts={toasts} onClose={removeToast} />
      
      {selectedSimulation && (
        <SimulationModal
          simulation={selectedSimulation}
          skills={skills}
          onClose={() => setSelectedSimulation(null)}
          onUpdateProgress={handleUpdateProgress}
          onComplete={handleComplete}
        />
      )}

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header Snapshot */}
        <HeaderSnapshot 
          learner={mockDashboardData.learner} 
          kpis={kpis} 
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Skills Chart with Toggle */}
            <div className="glass rounded-2xl shadow-xl p-6 mb-6 animate-fade-in border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Skills Overview</h2>
                <div className="flex items-center gap-2">
                  {selectedSkillId && (
                    <button
                      onClick={() => handleSkillClick(undefined)}
                      className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      Clear Filter
                    </button>
                  )}
                  <button
                    onClick={() => setChartType('bar')}
                    className={`p-2 rounded-lg transition-colors ${
                      chartType === 'bar'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    aria-label="Bar chart"
                    title="Bar Chart"
                  >
                    <BarChart3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setChartType('radar')}
                    className={`p-2 rounded-lg transition-colors ${
                      chartType === 'radar'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    aria-label="Radar chart"
                    title="Radar Chart"
                  >
                    <Radar className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <SkillsChart
                skills={skills}
                selectedSkillId={selectedSkillId}
                onSkillClick={handleSkillClick}
                chartType={chartType}
                showHeader={false}
              />
        </div>

            {/* Search and Filter */}
            <SearchAndFilter
              simulations={simulations}
              onFilterChange={setFilteredSimulations}
            />

            {/* Sort Options */}
            <div className="glass rounded-xl shadow-lg p-4 mb-6 border border-white/20">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="date">Last Activity</option>
                  <option value="progress">Progress</option>
                  <option value="score">Score</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>

            {/* Simulation List */}
            <SimulationList
              simulations={sortedSimulations}
              selectedSkillId={selectedSkillId}
              onSimulationClick={handleSimulationClick}
            />
          </div>

          {/* Right Column - Recommendations */}
          <div className="lg:col-span-1">
            <RecommendationsPanel recommendations={mockDashboardData.recommendations} />
          </div>
        </div>
      </div>
    </div>
  );
}
