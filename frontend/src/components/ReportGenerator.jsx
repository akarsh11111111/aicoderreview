import React, { useState } from 'react';
import { Download, FileText, Table, Calendar, Filter } from 'lucide-react';

export default function ReportGenerator() {
  const [showModal, setShowModal] = useState(false);
  const [reportFormat, setReportFormat] = useState('pdf');
  const [dateRange, setDateRange] = useState('7days');
  const [includeOptions, setIncludeOptions] = useState({
    security: true,
    smells: true,
    naming: true,
    practices: true,
    timeline: false,
  });

  const handleGenerateReport = () => {
    // In production, this would call your backend API
    const filename = `code-review-report-${new Date().toISOString().slice(0, 10)}.${reportFormat === 'pdf' ? 'pdf' : 'csv'}`;
    
    console.log('Generating report:', {
      format: reportFormat,
      dateRange,
      includeOptions,
    });
    
    // Simulate download
    alert(`Report "${filename}" would be generated and downloaded!`);
    setShowModal(false);
  };

  return (
    <>
      {/* Button */}
      <button
        onClick={() => setShowModal(true)}
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-medium transition-all shadow-lg"
      >
        <Download size={18} />
        Export Report
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-lg shadow-2xl border border-gray-700 max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Generate Report</h2>

            {/* Format Selection */}
            <div className="mb-6">
              <label className="block text-gray-300 font-medium mb-3">Report Format</label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: 'pdf', label: 'PDF', icon: FileText, desc: 'Professional document format' },
                  { id: 'csv', label: 'CSV', icon: Table, desc: 'Spreadsheet format' },
                ].map((format) => {
                  const Icon = format.icon;
                  return (
                    <button
                      key={format.id}
                      onClick={() => setReportFormat(format.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        reportFormat === format.id
                          ? 'border-cyan-500 bg-cyan-900/20'
                          : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                      }`}
                    >
                      <Icon size={24} className="mb-2 text-cyan-400" />
                      <p className="font-semibold text-white">{format.label}</p>
                      <p className="text-xs text-gray-400">{format.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date Range */}
            <div className="mb-6">
              <label className="block text-gray-300 font-medium mb-3 flex items-center gap-2">
                <Calendar size={16} /> Date Range
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 focus:border-cyan-500 focus:outline-none"
              >
                <option value="7days">Last 7 days</option>
                <option value="30days">Last 30 days</option>
                <option value="90days">Last 90 days</option>
                <option value="all">All time</option>
              </select>
            </div>

            {/* Include Options */}
            <div className="mb-6">
              <label className="block text-gray-300 font-medium mb-3 flex items-center gap-2">
                <Filter size={16} /> Include in Report
              </label>
              <div className="space-y-2">
                {[
                  { key: 'security', label: '🔒 Security Issues' },
                  { key: 'smells', label: '👃 Code Smells' },
                  { key: 'naming', label: '📝 Naming Issues' },
                  { key: 'practices', label: '⭐ Best Practices' },
                  { key: 'timeline', label: '⏱️ Execution Timeline' },
                ].map((option) => (
                  <label key={option.key} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeOptions[option.key]}
                      onChange={(e) =>
                        setIncludeOptions({
                          ...includeOptions,
                          [option.key]: e.target.checked,
                        })
                      }
                      className="w-4 h-4 rounded accent-cyan-500"
                    />
                    <span className="text-gray-300">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerateReport}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-medium transition-all"
              >
                Generate & Download
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
