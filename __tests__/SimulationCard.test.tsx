import { render, screen } from '@testing-library/react';
import SimulationList from '@/components/SimulationList';
import { Simulation } from '@/types';

const mockSimulation: Simulation = {
  id: '1',
  title: 'Test Simulation',
  company: 'Test Company',
  role: 'Test Role',
  difficulty: 'Intermediate',
  status: 'in-progress',
  progress: 50,
  lastActivityDate: '2024-01-20',
  skills: ['skill1', 'skill2'],
  estimatedTime: 120,
};

describe('SimulationCard Component', () => {
  it('should render simulation information correctly', () => {
    render(
      <SimulationList 
        simulations={[mockSimulation]} 
        onSimulationClick={() => {}}
      />
    );

    expect(screen.getByText('Test Simulation')).toBeInTheDocument();
    expect(screen.getByText('Test Company')).toBeInTheDocument();
    expect(screen.getByText('Test Role')).toBeInTheDocument();
    expect(screen.getByText('Intermediate')).toBeInTheDocument();
  });

  it('should display progress bar for in-progress simulations', () => {
    render(
      <SimulationList 
        simulations={[mockSimulation]} 
        onSimulationClick={() => {}}
      />
    );

    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('should display score for completed simulations', () => {
    const completedSim: Simulation = {
      ...mockSimulation,
      status: 'completed',
      progress: 100,
      score: 85,
    };

    render(
      <SimulationList 
        simulations={[completedSim]} 
        onSimulationClick={() => {}}
      />
    );

    expect(screen.getByText('85%')).toBeInTheDocument();
  });

  it('should show empty state when no simulations', () => {
    render(
      <SimulationList 
        simulations={[]} 
        onSimulationClick={() => {}}
      />
    );

    expect(screen.getByText(/You haven't started any simulations yet/i)).toBeInTheDocument();
  });

  it('should filter simulations by selected skill', () => {
    const sim1: Simulation = {
      ...mockSimulation,
      id: '1',
      skills: ['skill1'],
    };
    const sim2: Simulation = {
      ...mockSimulation,
      id: '2',
      skills: ['skill2'],
    };

    render(
      <SimulationList 
        simulations={[sim1, sim2]} 
        selectedSkillId="skill1"
        onSimulationClick={() => {}}
      />
    );

    expect(screen.getByText('Test Simulation')).toBeInTheDocument();
    expect(screen.queryByText(/Showing simulations filtered by skill/i)).toBeInTheDocument();
  });
});

