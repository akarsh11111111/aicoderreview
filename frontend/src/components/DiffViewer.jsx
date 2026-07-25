import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SeverityBadge } from './CommonComponents';

export function DiffViewer({ diff, issues = [] }) {
  const [expandedFiles, setExpandedFiles] = useState({});

  // Simple diff parser
  const parseDiff = (diffText) => {
    const files = {};
    let currentFile = null;
    let currentLines = [];
    const lines = diffText.split('\n');

    lines.forEach((line) => {
      if (line.startsWith('--- a/') || line.startsWith('+++ b/')) {
        if (currentFile && currentLines.length > 0) {
          files[currentFile] = currentLines;
        }
        const match = line.match(/\+\+\+ b\/(.+)/) || line.match(/--- a\/(.+)/);
        if (match) {
          currentFile = match[1];
          currentLines = [];
        }
      } else if (line.startsWith('@@')) {
        // Line number marker
        currentLines.push({ type: 'meta', content: line });
      } else if (line.startsWith('-')) {
        currentLines.push({ type: 'removed', content: line.substring(1) });
      } else if (line.startsWith('+')) {
        currentLines.push({ type: 'added', content: line.substring(1) });
      } else if (line.startsWith('\\')) {
        // No newline marker, skip
      } else {
        currentLines.push({ type: 'context', content: line });
      }
    });

    if (currentFile && currentLines.length > 0) {
      files[currentFile] = currentLines;
    }

    return files;
  };

  const files = parseDiff(diff || '');
  const fileNames = Object.keys(files);

  const getIssuesForLine = (fileName, lineNum) => {
    return issues.filter((issue) => issue.file === fileName && issue.line === lineNum);
  };

  const toggleFile = (fileName) => {
    setExpandedFiles((prev) => ({
      ...prev,
      [fileName]: !prev[fileName],
    }));
  };

  return (
    <div className="space-y-4">
      {fileNames.map((fileName) => (
        <div key={fileName} className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          {/* File Header */}
          <div
            onClick={() => toggleFile(fileName)}
            className="bg-gray-700 px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-gray-600 transition-colors"
          >
            <span className="text-white font-mono text-sm">{fileName}</span>
            <ChevronDown
              size={20}
              className={`transition-transform ${expandedFiles[fileName] ? 'rotate-180' : ''}`}
            />
          </div>

          {/* File Content */}
          {expandedFiles[fileName] && (
            <div className="bg-gray-900 overflow-x-auto">
              <table className="w-full font-mono text-sm">
                <tbody>
                  {files[fileName].map((line, idx) => {
                    const lineIssues = getIssuesForLine(fileName, idx + 1);
                    const bgColor = {
                      added: 'bg-green-950 bg-opacity-30',
                      removed: 'bg-red-950 bg-opacity-30',
                      meta: 'bg-gray-800 bg-opacity-50',
                      context: 'bg-transparent',
                    }[line.type];

                    const textColor = {
                      added: 'text-green-400',
                      removed: 'text-red-400',
                      meta: 'text-gray-500',
                      context: 'text-gray-300',
                    }[line.type];

                    return (
                      <tr key={`${fileName}-${idx}`} className={bgColor}>
                        <td className="text-gray-600 px-2 py-1 select-none text-right min-w-[50px] border-r border-gray-700">
                          {idx + 1}
                        </td>
                        <td className="px-4 py-1 flex items-start gap-2">
                          <span className={`flex-1 ${textColor} whitespace-pre-wrap break-words`}>
                            {line.type === 'removed' && <span className="text-red-400">- </span>}
                            {line.type === 'added' && <span className="text-green-400">+ </span>}
                            {line.content}
                          </span>
                          {lineIssues.length > 0 && (
                            <span className="text-lg" title={lineIssues.map((i) => i.issue).join(', ')}>
                              {lineIssues[0].severity === 'HIGH' ? '🔴' : lineIssues[0].severity === 'MEDIUM' ? '🟡' : '🟢'}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Issues for this file */}
          {expandedFiles[fileName] && issues.filter((i) => i.file === fileName).length > 0 && (
            <div className="bg-gray-800 border-t border-gray-700 p-4 space-y-2">
              <h4 className="text-white font-semibold text-sm">Issues in this file:</h4>
              {issues
                .filter((i) => i.file === fileName)
                .map((issue, idx) => (
                  <div key={idx} className="bg-gray-900 p-3 rounded border border-gray-700">
                    <div className="flex items-start gap-2 mb-1">
                      <SeverityBadge severity={issue.severity} />
                      <span className="text-xs text-gray-400">Line {issue.line}</span>
                    </div>
                    <p className="text-gray-300 text-sm">{issue.issue}</p>
                    <p className="text-gray-400 text-xs mt-2">💡 {issue.suggestion}</p>
                  </div>
                ))}
            </div>
          )}
        </div>
      ))}

      {fileNames.length === 0 && (
        <div className="bg-gray-800 rounded-lg p-8 text-center text-gray-400">No diff available</div>
      )}
    </div>
  );
}
