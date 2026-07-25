import React from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

export function Timeline({ events = [] }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={20} className="text-green-400" />;
      case 'pending':
        return <Clock size={20} className="text-blue-400" />;
      case 'error':
        return <AlertCircle size={20} className="text-red-400" />;
      default:
        return <Clock size={20} className="text-gray-400" />;
    }
  };

  return (
    <div className="space-y-4">
      {events.map((event, idx) => (
        <div key={idx} className="flex gap-4">
          {/* Timeline dot */}
          <div className="flex flex-col items-center">
            <div className="p-1">{getStatusIcon(event.status)}</div>
            {idx < events.length - 1 && <div className="w-0.5 h-8 bg-gray-700 my-2" />}
          </div>

          {/* Event content */}
          <div className="flex-1 pb-4">
            <h4 className="text-white font-medium">{event.name}</h4>
            {event.description && <p className="text-gray-400 text-sm mt-1">{event.description}</p>}
            <div className="flex items-center gap-4 mt-2">
              {event.timestamp && <span className="text-gray-500 text-xs">{new Date(event.timestamp).toLocaleTimeString()}</span>}
              {event.duration && <span className="text-gray-500 text-xs">⏱️ {event.duration}</span>}
              {event.details && <span className="text-gray-400 text-xs">{event.details}</span>}
            </div>
          </div>
        </div>
      ))}

      {events.length === 0 && (
        <div className="text-center py-8 text-gray-400">No events recorded</div>
      )}
    </div>
  );
}

export function AgentExecutionPanel({ agents = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {agents.map((agent, idx) => (
        <div key={idx} className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-all">
          <div className="flex items-start justify-between mb-3">
            <h4 className="font-semibold text-white">{agent.name}</h4>
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              agent.status === 'completed' ? 'bg-green-900 text-green-200' :
              agent.status === 'error' ? 'bg-red-900 text-red-200' :
              'bg-blue-900 text-blue-200'
            }`}>
              {agent.status === 'completed' ? '✅' : agent.status === 'error' ? '❌' : '⏳'} {agent.status}
            </span>
          </div>

          <div className="space-y-2 text-sm">
            {agent.issues_found !== undefined && (
              <div className="text-gray-400">
                <span className="text-cyan-400 font-medium">{agent.issues_found}</span> issues found
              </div>
            )}
            {agent.time_ms !== undefined && (
              <div className="text-gray-400">
                ⏱️ <span className="text-yellow-400 font-medium">{(agent.time_ms / 1000).toFixed(2)}s</span>
              </div>
            )}
            {agent.result && (
              <div className="text-gray-300 text-xs mt-2 italic">{agent.result}</div>
            )}
          </div>
        </div>
      ))}

      {agents.length === 0 && (
        <div className="col-span-full text-center py-8 text-gray-400">
          No agent data available
        </div>
      )}
    </div>
  );
}
