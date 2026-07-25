import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

// KPI Card Component
export function KPICard({ title, value, subtitle, trend, icon: Icon, color = 'cyan' }) {
  const colorClasses = {
    cyan: 'from-cyan-500 to-cyan-600',
    red: 'from-red-500 to-red-600',
    green: 'from-green-500 to-green-600',
    yellow: 'from-yellow-500 to-yellow-600',
  };

  const trendIsPositive = trend >= 0;

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-all">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-white mt-2">{value}</p>
          {subtitle && <p className="text-gray-500 text-xs mt-1">{subtitle}</p>}
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 ${trendIsPositive ? 'text-green-400' : 'text-red-400'}`}>
              {trendIsPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span className="text-xs">{trendIsPositive ? '+' : ''}{trend}%</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={`bg-gradient-to-br ${colorClasses[color]} p-3 rounded-lg`}>
            <Icon size={24} className="text-white" />
          </div>
        )}
      </div>
    </div>
  );
}

// Severity Badge
export function SeverityBadge({ severity }) {
  const colors = {
    HIGH: 'bg-red-900 text-red-200 border-red-700',
    MEDIUM: 'bg-yellow-900 text-yellow-200 border-yellow-700',
    LOW: 'bg-green-900 text-green-200 border-green-700',
  };

  const icons = {
    HIGH: '🔴',
    MEDIUM: '🟡',
    LOW: '🟢',
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border ${colors[severity] || colors.LOW}`}>
      {icons[severity]} {severity}
    </span>
  );
}

// Status Badge
export function StatusBadge({ status }) {
  const colors = {
    completed: 'bg-green-900 text-green-200 border-green-700',
    pending: 'bg-blue-900 text-blue-200 border-blue-700',
    failed: 'bg-red-900 text-red-200 border-red-700',
  };

  return (
    <span className={`inline-flex px-2 py-1 rounded text-xs font-medium border ${colors[status] || colors.pending}`}>
      {status}
    </span>
  );
}

// Issue Card
export function IssueCard({ issue, onViewDiff }) {
  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-all">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <SeverityBadge severity={issue.severity} />
            {issue.file && <span className="text-xs text-gray-400">{issue.file}:{issue.line}</span>}
          </div>
          <h4 className="text-white font-medium mb-1">{issue.issue}</h4>
          <p className="text-gray-400 text-sm mb-3">{issue.suggestion}</p>
        </div>
        {onViewDiff && (
          <button
            onClick={onViewDiff}
            className="px-3 py-1 text-xs bg-cyan-600 hover:bg-cyan-700 text-white rounded transition-colors"
          >
            View
          </button>
        )}
      </div>
    </div>
  );
}

// Score Indicator
export function ScoreIndicator({ score, size = 'md' }) {
  const sizeClasses = {
    sm: 'w-12 h-12 text-lg',
    md: 'w-20 h-20 text-3xl',
    lg: 'w-32 h-32 text-5xl',
  };

  const getColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getGradient = (score) => {
    if (score >= 80) return 'from-green-900 to-green-800';
    if (score >= 60) return 'from-yellow-900 to-yellow-800';
    if (score >= 40) return 'from-orange-900 to-orange-800';
    return 'from-red-900 to-red-800';
  };

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${getGradient(score)} border-2 border-gray-700 flex items-center justify-center`}>
      <div className="text-center">
        <div className={`font-bold ${getColor(score)}`}>{score}</div>
        <div className="text-gray-300 text-xs">/100</div>
      </div>
    </div>
  );
}

// Loading Skeleton
export function SkeletonCard() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 animate-pulse">
      <div className="h-4 bg-gray-700 rounded w-1/3 mb-4"></div>
      <div className="h-8 bg-gray-700 rounded w-2/3 mb-4"></div>
      <div className="h-4 bg-gray-700 rounded w-1/2"></div>
    </div>
  );
}

// Empty State
export function EmptyState({ title, description, icon: Icon }) {
  return (
    <div className="text-center py-12">
      {Icon && <Icon size={48} className="mx-auto text-gray-600 mb-4" />}
      <h3 className="text-lg font-medium text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

// Progress Bar
export function ProgressBar({ value, max = 100, color = 'cyan' }) {
  const colorClasses = {
    cyan: 'bg-cyan-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
  };

  const percentage = (value / max) * 100;

  return (
    <div className="w-full bg-gray-700 rounded-full h-2">
      <div
        className={`h-2 rounded-full transition-all ${colorClasses[color]}`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
}
