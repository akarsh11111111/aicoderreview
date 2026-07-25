import React from 'react';
import { useDashboard, useReviews } from '../hooks/useAPI';
import { KPICard, SkeletonCard, EmptyState } from '../components/CommonComponents';
import ReportGenerator from '../components/ReportGenerator';
import { BarChart3, AlertCircle, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const { data: dashboard, isLoading: dashLoading } = useDashboard();
  const { data: reviews, isLoading: reviewsLoading } = useReviews({ limit: 10 });

  if (dashLoading || reviewsLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-white mb-6">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  const stats = dashboard || {};
  const reviewsList = reviews?.reviews || [];

  return (
    <div className="space-y-8 animate-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Real-time code review analytics and insights</p>
        </div>
        <ReportGenerator />
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <KPICard
          title="PRs Reviewed"
          value={stats.total_prs || 0}
          icon={BarChart3}
          trend={stats.pr_trend || 0}
          color="cyan"
        />
        <KPICard
          title="Critical Issues"
          value={stats.critical_issues || 0}
          icon={AlertCircle}
          trend={stats.critical_trend}
          color="red"
        />
        <KPICard
          title="Avg Score"
          value={`${stats.average_score || 0}/100`}
          trend={stats.score_trend}
          color="green"
        />
        <KPICard
          title="Repositories"
          value={stats.total_repos || 0}
          subtitle="Active monitoring"
          color="yellow"
        />
        <KPICard
          title="Success Rate"
          value={`${stats.success_rate || 0}%`}
          icon={TrendingUp}
          color="green"
        />
        <KPICard
          title="Avg Response"
          value={`${stats.avg_time || 0}s`}
          subtitle="Processing time"
          color="cyan"
        />
      </div>

      {/* Recent Reviews */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-white">Recent Reviews</h2>
        </div>

        {reviewsList.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700 border-b border-gray-600">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300">Repository</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300">PR</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300">Score</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300">Issues</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-300">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {reviewsList.map((review) => (
                  <tr key={review._id} className="hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-3 text-sm text-white">{review.repository}</td>
                    <td className="px-6 py-3 text-sm text-cyan-400">#{review.pr_number}</td>
                    <td className="px-6 py-3 text-sm">
                      <span className="px-2 py-1 bg-green-900 text-green-200 rounded text-xs">completed</span>
                    </td>
                    <td className="px-6 py-3 text-sm">
                      <span className={`font-semibold ${review.review_score >= 80 ? 'text-green-400' : review.review_score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {review.review_score}/100
                      </span>
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-400">
                      🔒{review.security?.length || 0} 👃{review.smells?.length || 0}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-400">
                      {new Date(review.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-3 text-sm">
                      <a href={`/reviews/${review._id}`} className="text-cyan-400 hover:text-cyan-300">
                        View →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No reviews yet" description="Reviews will appear here once they are completed" icon={BarChart3} />
        )}
      </div>

      {/* Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Top Issue</h3>
          <p className="text-2xl font-bold text-red-400">Security Issues</p>
          <p className="text-gray-500 text-xs mt-1">Most common finding</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Code Smells</h3>
          <p className="text-2xl font-bold text-yellow-400">{stats.avg_smells || 0}</p>
          <p className="text-gray-500 text-xs mt-1">Average per review</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Top Repo</h3>
          <p className="text-2xl font-bold text-cyan-400">{stats.top_repo || 'N/A'}</p>
          <p className="text-gray-500 text-xs mt-1">Most reviewed</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Latest</h3>
          <p className="text-2xl font-bold text-green-400">✅ Ready</p>
          <p className="text-gray-500 text-xs mt-1">System healthy</p>
        </div>
      </div>
    </div>
  );
}
