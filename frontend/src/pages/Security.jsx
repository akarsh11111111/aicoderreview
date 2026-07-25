import React, { useState } from 'react';
import { useSecurityIssues } from '../hooks/useAPI';
import { SeverityBadge, SkeletonCard, EmptyState } from '../components/CommonComponents';
import { Shield } from 'lucide-react';

export default function Security() {
  const [activeTab, setActiveTab] = useState('HIGH');
  const { data: allIssues, isLoading } = useSecurityIssues();

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-white mb-6">Security Center</h1>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  const issues = allIssues?.issues || [];
  const severities = ['HIGH', 'MEDIUM', 'LOW'];
  const filteredIssues = issues.filter((i) => i.severity === activeTab);

  const issueCounts = {
    HIGH: issues.filter((i) => i.severity === 'HIGH').length,
    MEDIUM: issues.filter((i) => i.severity === 'MEDIUM').length,
    LOW: issues.filter((i) => i.severity === 'LOW').length,
  };

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">🔐 Security Center</h1>
        <p className="text-gray-400">All security vulnerabilities across reviews</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { severity: 'HIGH', count: issueCounts.HIGH, color: 'bg-red-900 text-red-200' },
          { severity: 'MEDIUM', count: issueCounts.MEDIUM, color: 'bg-yellow-900 text-yellow-200' },
          { severity: 'LOW', count: issueCounts.LOW, color: 'bg-green-900 text-green-200' },
        ].map((item) => (
          <div key={item.severity} className={`${item.color} rounded-lg p-6 border border-opacity-20 border-white`}>
            <p className="text-sm opacity-75 mb-1">{item.severity} Severity</p>
            <p className="text-3xl font-bold">{item.count}</p>
            <p className="text-xs opacity-60 mt-1">Vulnerabilities</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="flex bg-gray-700 border-b border-gray-600">
          {severities.map((severity) => (
            <button
              key={severity}
              onClick={() => setActiveTab(severity)}
              className={`flex-1 px-4 py-3 font-medium transition-colors ${
                activeTab === severity
                  ? `text-white border-b-2 border-${severity === 'HIGH' ? 'red' : severity === 'MEDIUM' ? 'yellow' : 'green'}-400 -mb-px bg-gray-800`
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              {severity === 'HIGH' && '🔴'}
              {severity === 'MEDIUM' && '🟡'}
              {severity === 'LOW' && '🟢'}
              {` ${severity} (${issueCounts[severity]})`}
            </button>
          ))}
        </div>

        <div className="p-6">
          {filteredIssues.length > 0 ? (
            <div className="space-y-4">
              {filteredIssues.map((issue, idx) => (
                <div key={idx} className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-white font-semibold flex-1">{issue.issue}</h3>
                    <SeverityBadge severity={issue.severity} />
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                    {issue.repository && (
                      <p className="text-gray-400">
                        <span className="text-gray-500">Repository:</span> {issue.repository}
                      </p>
                    )}
                    {issue.file && (
                      <p className="text-gray-400">
                        <span className="text-gray-500">File:</span> {issue.file}:{issue.line}
                      </p>
                    )}
                  </div>

                  <p className="text-gray-300 mb-3">{issue.suggestion}</p>

                  {issue.pr_number && (
                    <a
                      href={`/reviews/${issue.pr_number}`}
                      className="inline-flex px-3 py-1 bg-cyan-600 hover:bg-cyan-700 text-white text-xs rounded transition-colors"
                    >
                      View PR →
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="No issues found" description={`All clear for ${activeTab} severity!`} icon={Shield} />
          )}
        </div>
      </div>
    </div>
  );
}
