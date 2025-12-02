'use client';

import { Learner, DashboardData } from '@/types';
import Image from 'next/image';

interface HeaderSnapshotProps {
  learner: Learner;
  kpis: DashboardData['kpis'];
}

export default function HeaderSnapshot({ learner, kpis }: HeaderSnapshotProps) {
  return (
    <div className="glass rounded-2xl shadow-xl p-6 mb-6 animate-fade-in border border-white/20">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Learner Info */}
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 p-1 shadow-lg">
            <div className="w-full h-full rounded-full bg-white p-0.5">
              {learner.avatar ? (
                <Image
                  src={learner.avatar}
                  alt={learner.name}
                  fill
                  className="object-cover rounded-full"
                />
              ) : (
                <div className="w-full h-full rounded-full flex items-center justify-center text-2xl font-bold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {learner.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome back, {learner.name}!
            </h1>
            <p className="text-gray-600 mt-1 text-lg">{learner.tagline || 'Keep up the great work! ✨'}</p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
        <KPICard label="Started" value={kpis.simulationsStarted} icon="📚" color="blue" />
        <KPICard label="Completed" value={kpis.simulationsCompleted} icon="✅" color="green" />
        <KPICard label="Avg Score" value={`${kpis.averageScore}%`} icon="🎯" color="purple" />
        <KPICard label="Completion Rate" value={`${kpis.completionRate}%`} icon="📊" color="indigo" />
        <KPICard label="Current Streak" value={`${kpis.currentStreak} days`} icon="🔥" color="orange" />
        <KPICard label="Learning Days" value={`${kpis.learningDaysThisWeek}/7`} icon="📅" color="pink" />
      </div>

      {/* Career Activation Rate */}
      <div className="mt-6 p-5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg text-white">Career Activation Rate</h3>
            <p className="text-sm text-blue-100 mt-1">
              Learners taking key career actions within 30 days of dashboard visit
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-extrabold text-white">{kpis.careerActivationRate}%</div>
            <div className="text-sm text-blue-100">30-day period</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KPICard({ 
  label, 
  value, 
  icon, 
  color = 'blue' 
}: { 
  label: string; 
  value: string | number; 
  icon: string;
  color?: 'blue' | 'green' | 'purple' | 'indigo' | 'orange' | 'pink';
}) {
  const colorClasses = {
    blue: 'from-blue-50 to-blue-100 border-blue-200 text-blue-700',
    green: 'from-green-50 to-green-100 border-green-200 text-green-700',
    purple: 'from-purple-50 to-purple-100 border-purple-200 text-purple-700',
    indigo: 'from-indigo-50 to-indigo-100 border-indigo-200 text-indigo-700',
    orange: 'from-orange-50 to-orange-100 border-orange-200 text-orange-700',
    pink: 'from-pink-50 to-pink-100 border-pink-200 text-pink-700',
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} rounded-xl p-4 border-2 hover-lift card-glow cursor-pointer smooth-transition`}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl drop-shadow-sm">{icon}</span>
        <span className="text-xs font-semibold uppercase tracking-wide">{label}</span>
      </div>
      <div className="text-3xl font-extrabold">{value}</div>
    </div>
  );
}

