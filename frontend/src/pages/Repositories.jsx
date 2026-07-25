import React from 'react';
import { useRepositories } from '../hooks/useAPI';
import { SkeletonCard, EmptyState, ProgressBar } from '../components/CommonComponents';
import { Package } from 'lucide-react';

export default function Repositories() {
  const { data, isLoading } = useRepositories();

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-white mb-6">Repositories</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  const repos = data?.repositories || [];

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Repository Health</h1>
        <p className="text-gray-400">Monitor code quality across all repositories</p>
      </div>

      {repos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-all">
              <h3 className="text-white font-semibold text-lg mb-4">{repo.name}</h3>

              {/* Score */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400 text-sm">Health Score</span>
                  <span className={`text-2xl font-bold ${
                    repo.average_score >= 80 ? 'text-green-400' :
                    repo.average_score >= 60 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {repo.average_score}
                  </span>
                </div>
                <ProgressBar
                  value={repo.average_score}
                  color={repo.average_score >= 80 ? 'green' : repo.average_score >= 60 ? 'yellow' : 'red'}
                />
              </div>

              {/* Stats */}
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Reviews</span>
                  <span className="text-cyan-400 font-semibold">{repo.total_reviews}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>🔴 Critical</span>
                  <span className="text-red-400 font-semibold">{repo.critical_issues}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>🟡 High</span>
                  <span className="text-yellow-400 font-semibold">{repo.high_issues}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Medium</span>
                  <span className="text-gray-300 font-semibold">{repo.medium_issues}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-700">
                <p className="text-gray-500 text-xs">
                  Last review: {new Date(repo.last_review).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState title="No repositories found" description="Start monitoring repositories" icon={Package} />
      )}
    </div>
  );
}
