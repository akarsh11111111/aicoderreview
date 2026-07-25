import React, { useState } from 'react';
import { useReviews } from '../hooks/useAPI';
import { SeverityBadge, StatusBadge, SkeletonCard, EmptyState, ProgressBar } from '../components/CommonComponents';
import { Search } from 'lucide-react';

export default function Reviews() {
  const [filters, setFilters] = useState({
    repository: '',
    severity: '',
    limit: 50,
    offset: 0,
  });

  const { data, isLoading } = useReviews(filters);
  const reviews = data?.reviews || [];

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, offset: 0 }));
  };

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-white mb-6">Reviews</h1>
        <div className="grid gap-4">
          {[...Array(5)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Code Reviews</h1>
        <p className="text-gray-400">Browse all AI-powered code reviews</p>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm text-gray-300 mb-2">Repository</label>
            <input
              type="text"
              placeholder="Search repo..."
              value={filters.repository}
              onChange={(e) => handleFilterChange('repository', e.target.value)}
              className="w-full bg-gray-700 text-white rounded px-3 py-2 text-sm border border-gray-600 focus:border-cyan-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Severity</label>
            <select
              value={filters.severity}
              onChange={(e) => handleFilterChange('severity', e.target.value)}
              className="w-full bg-gray-700 text-white rounded px-3 py-2 text-sm border border-gray-600 focus:border-cyan-500 focus:outline-none"
            >
              <option value="">All</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Results Per Page</label>
            <select
              value={filters.limit}
              onChange={(e) => handleFilterChange('limit', parseInt(e.target.value))}
              className="w-full bg-gray-700 text-white rounded px-3 py-2 text-sm border border-gray-600 focus:border-cyan-500 focus:outline-none"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      {reviews.length > 0 ? (
        <div className="space-y-3">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-all cursor-pointer"
              onClick={() => (window.location.href = `/reviews/${review._id}`)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg">{review.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">
                    {review.repository} <span className="text-cyan-400">#{review.pr_number}</span>
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className={`text-2xl font-bold ${
                      review.review_score >= 80 ? 'text-green-400' :
                      review.review_score >= 60 ? 'text-yellow-400' :
                      'text-red-400'
                    }`}>
                      {review.review_score}
                    </div>
                    <span className="text-gray-500">/100</span>
                  </div>
                </div>
              </div>

              {/* Score Progress */}
              <div className="mb-3">
                <ProgressBar
                  value={review.review_score}
                  color={review.review_score >= 80 ? 'green' : review.review_score >= 60 ? 'yellow' : 'red'}
                />
              </div>

              {/* Issues Summary */}
              <div className="flex items-center gap-4 text-sm">
                <div className="text-gray-400">
                  🔒 <span className="text-red-400 font-semibold">{review.security?.length || 0}</span> Security
                </div>
                <div className="text-gray-400">
                  👃 <span className="text-yellow-400 font-semibold">{review.smells?.length || 0}</span> Smells
                </div>
                <div className="text-gray-400">
                  📝 <span className="text-blue-400 font-semibold">{review.naming?.length || 0}</span> Naming
                </div>
                <div className="ml-auto text-gray-500">
                  {new Date(review.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState title="No reviews found" description="Try adjusting your filters" icon={Search} />
      )}
    </div>
  );
}
