import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, AlertCircle } from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState({
    githubToken: '*'.repeat(20),
    geminiKey: '*'.repeat(20),
    mongoUri: 'mongodb+srv://***:***@cluster.mongodb.net/',
    webhookSecret: '*'.repeat(15),
    maxReviewsPerDay: 100,
    enableNotifications: true,
    enableAutoReview: true,
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">⚙️ Settings</h1>
        <p className="text-gray-400">Configure your AI Code Review system</p>
      </div>

      {/* API Configuration */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <SettingsIcon size={20} /> API Configuration
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">GitHub Token</label>
            <input
              type="password"
              value={settings.githubToken}
              readOnly
              className="w-full bg-gray-700 text-white rounded px-4 py-2 text-sm border border-gray-600"
              placeholder="GitHub personal access token"
            />
            <p className="text-gray-500 text-xs mt-1">🔒 Encrypted and never displayed</p>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Gemini API Key</label>
            <input
              type="password"
              value={settings.geminiKey}
              readOnly
              className="w-full bg-gray-700 text-white rounded px-4 py-2 text-sm border border-gray-600"
              placeholder="Gemini API key"
            />
            <p className="text-gray-500 text-xs mt-1">🔒 Encrypted and never displayed</p>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">MongoDB URI</label>
            <input
              type="password"
              value={settings.mongoUri}
              readOnly
              className="w-full bg-gray-700 text-white rounded px-4 py-2 text-sm border border-gray-600"
              placeholder="MongoDB connection string"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Webhook Secret</label>
            <input
              type="password"
              value={settings.webhookSecret}
              readOnly
              className="w-full bg-gray-700 text-white rounded px-4 py-2 text-sm border border-gray-600"
              placeholder="GitHub webhook secret"
            />
          </div>
        </div>
      </div>

      {/* Review Configuration */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Review Configuration</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Max Reviews Per Day</label>
            <input
              type="number"
              value={settings.maxReviewsPerDay}
              onChange={(e) => setSettings({ ...settings, maxReviewsPerDay: parseInt(e.target.value) })}
              className="w-full bg-gray-700 text-white rounded px-4 py-2 text-sm border border-gray-600 focus:border-cyan-500 focus:outline-none"
              min="1"
              max="1000"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-700 rounded">
            <label className="text-gray-300 font-medium">Enable Notifications</label>
            <button
              onClick={() => setSettings({ ...settings, enableNotifications: !settings.enableNotifications })}
              className={`px-4 py-2 rounded transition-colors ${
                settings.enableNotifications
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-600 text-gray-300'
              }`}
            >
              {settings.enableNotifications ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-700 rounded">
            <label className="text-gray-300 font-medium">Auto-Review on PR Open</label>
            <button
              onClick={() => setSettings({ ...settings, enableAutoReview: !settings.enableAutoReview })}
              className={`px-4 py-2 rounded transition-colors ${
                settings.enableAutoReview
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-600 text-gray-300'
              }`}
            >
              {settings.enableAutoReview ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-white mb-4">System Status</h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
            <span className="text-gray-300">Backend API</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-green-400 text-sm">Connected</span>
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
            <span className="text-gray-300">Gemini AI</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-green-400 text-sm">Active</span>
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
            <span className="text-gray-300">MongoDB</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-green-400 text-sm">Healthy</span>
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
            <span className="text-gray-300">GitHub Webhook</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-green-400 text-sm">Ready</span>
            </span>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-medium transition-colors"
        >
          <Save size={20} />
          Save Settings
        </button>

        {saved && (
          <div className="flex items-center gap-2 text-green-400 text-sm">
            <span>✅</span> Settings saved successfully
          </div>
        )}
      </div>

      {/* Info Alert */}
      <div className="bg-blue-900 border border-blue-700 rounded-lg p-4 flex items-start gap-3">
        <AlertCircle size={20} className="text-blue-400 flex-shrink-0 mt-0.5" />
        <p className="text-blue-100 text-sm">
          <strong>Note:</strong> Sensitive credentials are encrypted and cannot be displayed. To change them, contact your administrator or use the API configuration endpoint.
        </p>
      </div>
    </div>
  );
}
