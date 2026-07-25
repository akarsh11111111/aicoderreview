import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useReviewById, useReviewTimeline, useReviewAgents } from '../hooks/useAPI';
import { ScoreIndicator, IssueCard, SkeletonCard, EmptyState } from '../components/CommonComponents';
import { DiffViewer } from '../components/DiffViewer';
import { Timeline, AgentExecutionPanel } from '../components/Timeline';
import { AlertCircle } from 'lucide-react';

export default function ReviewDetails() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  
  const { data: review, isLoading } = useReviewById(id);
  const { data: timeline } = useReviewTimeline(id);
  const { data: agents } = useReviewAgents(id);

  if (isLoading) {
    return (
      <div>
        <SkeletonCard />
      </div>
    );
  }

  if (!review) {
    return <EmptyState title="Review not found" description="The review you're looking for doesn't exist" icon={AlertCircle} />;
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'security', label: `🔒 Security (${review.security?.length || 0})` },
    { id: 'smells', label: `👃 Smells (${review.smells?.length || 0})` },
    { id: 'naming', label: `📝 Naming (${review.naming?.length || 0})` },
    { id: 'practices', label: `⭐ Best Practices (${review.suggestions?.length || 0})` },
    { id: 'diff', label: 'Diff Viewer' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'agents', label: 'Agent Execution' },
  ];

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">{review.title}</h1>
            <p className="text-gray-400 mt-2">
              {review.repository} <span className="text-cyan-400">#{review.pr_number}</span>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <ScoreIndicator score={review.review_score} size="lg" />
            <div>
              <div className="text-right">
                <div className={`text-sm font-medium px-3 py-1 rounded ${
                  review.recommendation === 'APPROVE' ? 'bg-green-900 text-green-200' :
                  review.recommendation === 'REQUEST_CHANGES' ? 'bg-red-900 text-red-200' :
                  'bg-blue-900 text-blue-200'
                }`}>
                  {review.recommendation}
                </div>
                <p className="text-gray-400 text-xs mt-2">{review.processing_time}</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-gray-300 leading-relaxed">{review.summary}</p>
      </div>

      {/* Tabs */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="flex flex-wrap bg-gray-700 border-b border-gray-600">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-cyan-400 border-b-2 border-cyan-400 -mb-px bg-gray-800'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Status</p>
                  <p className="text-white font-semibold capitalize">{review.status}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Score</p>
                  <p className="text-white font-semibold">{review.review_score}/100</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Model</p>
                  <p className="text-white font-semibold text-xs">{review.model}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Processing Time</p>
                  <p className="text-white font-semibold">{review.processing_time}</p>
                </div>
              </div>
            </div>
          )}

          {/* Security Issues */}
          {activeTab === 'security' && (
            <div className="space-y-3">
              {review.security?.length > 0 ? (
                review.security.map((issue, idx) => (
                  <IssueCard key={idx} issue={issue} />
                ))
              ) : (
                <EmptyState title="No security issues" description="Great job! No security vulnerabilities detected" icon={AlertCircle} />
              )}
            </div>
          )}

          {/* Code Smells */}
          {activeTab === 'smells' && (
            <div className="space-y-3">
              {review.smells?.length > 0 ? (
                review.smells.map((issue, idx) => (
                  <IssueCard key={idx} issue={issue} />
                ))
              ) : (
                <EmptyState title="No code smells" description="Code quality looks good!" icon={AlertCircle} />
              )}
            </div>
          )}

          {/* Naming Issues */}
          {activeTab === 'naming' && (
            <div className="space-y-3">
              {review.naming?.length > 0 ? (
                review.naming.map((issue, idx) => (
                  <IssueCard key={idx} issue={issue} />
                ))
              ) : (
                <EmptyState title="No naming issues" description="Variable and function names are clear" icon={AlertCircle} />
              )}
            </div>
          )}

          {/* Best Practices */}
          {activeTab === 'practices' && (
            <div className="space-y-3">
              {review.suggestions?.length > 0 ? (
                review.suggestions.map((suggestion, idx) => (
                  <div key={idx} className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                    <p className="text-white">{suggestion.issue || suggestion}</p>
                  </div>
                ))
              ) : (
                <EmptyState title="No suggestions" description="Best practices are being followed" icon={AlertCircle} />
              )}
            </div>
          )}

          {/* Diff Viewer */}
          {activeTab === 'diff' && (
            <DiffViewer diff={review.diff} issues={[
              ...(review.security || []),
              ...(review.smells || []),
            ]} />
          )}

          {/* Timeline */}
          {activeTab === 'timeline' && (
            <Timeline events={timeline?.events || []} />
          )}

          {/* Agent Execution */}
          {activeTab === 'agents' && (
            <AgentExecutionPanel agents={agents?.agents || []} />
          )}
        </div>
      </div>
    </div>
  );
}
