// File: app/rfadmin/books/components/settings-tab.tsx
// Created: 2024-12-29
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Book Affiliate Settings
// CHANGES: Initial creation - manage affiliate tags globally

'use client';

import { useState, useEffect } from 'react';
import { Save, Loader2, ExternalLink, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface AffiliateConfig {
  amazon: {
    tag: string;
    notes: string;
  };
  audible: {
    tag: string;
    notes: string;
  };
}

export function SettingsTab() {
  const [config, setConfig] = useState<AffiliateConfig>({
    amazon: { tag: '', notes: '' },
    audible: { tag: '', notes: '' }
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [previewASIN, setPreviewASIN] = useState('B001GQ3E7W');

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/affiliate-config');
      const data = await response.json();
      setConfig({
        amazon: {
          tag: data.amazon?.tag || 'relationflips-20',
          notes: data.amazon?.notes || ''
        },
        audible: {
          tag: data.audible?.tag || 'relationflips-20',
          notes: data.audible?.notes || ''
        }
      });
    } catch (error) {
      console.error('Failed to load config:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/admin/affiliate-config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });

      if (response.ok) {
        alert('Affiliate settings saved successfully!');
      } else {
        throw new Error('Save failed');
      }
    } catch (error) {
      console.error('Failed to save config:', error);
      alert('Failed to save settings. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const generatePreviewLink = (provider: 'amazon' | 'audible') => {
    const tag = provider === 'amazon' ? config.amazon.tag : config.audible.tag;
    const baseUrl = provider === 'amazon' 
      ? 'https://www.amazon.com'
      : 'https://www.audible.com';
    return `${baseUrl}/dp/${previewASIN}?tag=${tag}`;
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <Loader2 className="w-12 h-12 text-coral-500 animate-spin mx-auto mb-4" />
        <p className="text-sm text-gray-600">Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="font-semibold text-blue-900 mb-1">
            Global Affiliate Configuration
          </h4>
          <p className="text-sm text-blue-800">
            These affiliate tags are used dynamically across the entire platform. 
            Changing them here will update all book links site-wide instantly.
          </p>
        </div>
      </div>

      {/* Amazon Associates */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-orange-100 rounded-lg">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726-1.547.41-3.068.615-4.553.615-3.435 0-6.646-.955-9.633-2.865-.476-.304-.738-.504-.785-.604-.048-.1-.027-.196.046-.29z"/>
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Amazon Associates</h3>
            <p className="text-sm text-gray-600">Primary affiliate tracking tag</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Affiliate Tag *
            </label>
            <input
              type="text"
              value={config.amazon.tag}
              onChange={(e) => setConfig(prev => ({
                ...prev,
                amazon: { ...prev.amazon, tag: e.target.value }
              }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              placeholder="relationflips-20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes (Internal)
            </label>
            <textarea
              value={config.amazon.notes}
              onChange={(e) => setConfig(prev => ({
                ...prev,
                amazon: { ...prev.amazon, notes: e.target.value }
              }))}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              placeholder="Primary Amazon Associates account..."
            />
          </div>

          {/* Preview */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-600 uppercase">Preview Link</span>
              <input
                type="text"
                value={previewASIN}
                onChange={(e) => setPreviewASIN(e.target.value)}
                className="px-2 py-1 text-xs border border-gray-300 rounded"
                placeholder="Test ASIN"
              />
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs bg-white px-3 py-2 rounded border border-gray-300 overflow-x-auto">
                {generatePreviewLink('amazon')}
              </code>
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(generatePreviewLink('amazon'), '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Audible */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10zm-1-8.414L7.707 10.5 6.293 11.914 11 16.621l8.707-8.707L18.293 6.5 11 13.793 9.707 12.5z"/>
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Audible Affiliate</h3>
            <p className="text-sm text-gray-600">Audiobook affiliate tracking</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Affiliate Tag *
            </label>
            <input
              type="text"
              value={config.audible.tag}
              onChange={(e) => setConfig(prev => ({
                ...prev,
                audible: { ...prev.audible, tag: e.target.value }
              }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              placeholder="relationflips-20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes (Internal)
            </label>
            <textarea
              value={config.audible.notes}
              onChange={(e) => setConfig(prev => ({
                ...prev,
                audible: { ...prev.audible, notes: e.target.value }
              }))}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              placeholder="Primary Audible affiliate account..."
            />
          </div>

          {/* Preview */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <span className="text-xs font-medium text-gray-600 uppercase block mb-2">
              Preview Link
            </span>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs bg-white px-3 py-2 rounded border border-gray-300 overflow-x-auto">
                {generatePreviewLink('audible')}
              </code>
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(generatePreviewLink('audible'), '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          size="lg"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Settings
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
