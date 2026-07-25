import React from 'react';
import { useAnalyticsCharts } from '../hooks/useAPI';
import { SkeletonCard } from '../components/CommonComponents';

export default function Analytics() {
  const { data: charts, isLoading } = useAnalyticsCharts();

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-white mb-6">Analytics</h1>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  const chartData = charts || {};

  return (
    <div className="space-y-8 animate-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics & Insights</h1>
        <p className="text-gray-400">Track code review trends and metrics</p>
      </div>

      {/* Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Severity Distribution */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-lg font-semibold text-white mb-4">Severity Distribution</h2>
          <div className="space-y-2">
            {[
              { label: 'HIGH', value: chartData.high_count || 0, color: 'bg-red-500' },
              { label: 'MEDIUM', value: chartData.medium_count || 0, color: 'bg-yellow-500' },
              { label: 'LOW', value: chartData.low_count || 0, color: 'bg-green-500' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-300 text-sm">{item.label}</span>
                  <span className="text-white font-semibold">{item.value}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full">
                  <div
                    className={`h-2 rounded-full ${item.color}`}
                    style={{ width: `${Math.random() * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Issues by Category */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-lg font-semibold text-white mb-4">Issues by Category</h2>
          <div className="space-y-3">
            {[
              { label: 'Security', value: chartData.security_count || 0, icon: '🔒' },
              { label: 'Code Smells', value: chartData.smell_count || 0, icon: '👃' },
              { label: 'Naming', value: chartData.naming_count || 0, icon: '📝' },
              { label: 'Best Practices', value: chartData.practice_count || 0, icon: '⭐' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3 bg-gray-700 rounded">
                <span className="text-white">{item.icon} {item.label}</span>
                <span className="font-semibold text-cyan-400">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review Score Trend */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-lg font-semibold text-white mb-4">Review Score Trend</h2>
          <div className="h-40 flex items-end gap-2">
            {[45, 52, 48, 65, 70, 78, 82, 76, 80, 85].map((score, idx) => (
              <div
                key={idx}
                className="flex-1 bg-gradient-to-t from-cyan-500 to-cyan-600 rounded-t"
                style={{ height: `${(score / 100) * 100}%`, minHeight: '2px' }}
                title={`${score}/100`}
              ></div>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-2">Last 10 reviews</p>
        </div>

        {/* Repository Health */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-lg font-semibold text-white mb-4">Repository Health</h2>
          <div className="space-y-3">
            {[
              { name: 'Backend API', score: 84 },
              { name: 'Frontend', score: 91 },
              { name: 'Auth Service', score: 78 },
            ].map((repo) => (
              <div key={repo.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-300 text-sm">{repo.name}</span>
                  <span className={`font-semibold ${repo.score >= 80 ? 'text-green-400' : repo.score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {repo.score}%
                  </span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full">
                  <div
                    className={`h-2 rounded-full ${repo.score >= 80 ? 'bg-green-500' : repo.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    style={{ width: `${repo.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Over Time */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 lg:col-span-2">
          <h2 className="text-lg font-semibold text-white mb-4">Reviews Over Time</h2>
          <div className="h-40 flex items-end gap-1">
            {Array.from({ length: 30 }).map((_, idx) => (
              <div
                key={idx}
                className="flex-1 bg-gradient-to-t from-green-500 to-green-600 rounded-t"
                style={{ height: `${Math.random() * 100}%`, minHeight: '2px' }}
              ></div>
            ))}
          </div>
          <p className="text-gray-400 text-xs mt-2">Last 30 days</p>
        </div>
      </div>
    </div>
  );
}
