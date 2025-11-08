'use client';

import { useState, useEffect } from 'react';
import { WeddingDetails } from '@/types';

interface EditorClientProps {
  sessionId: string;
  initialData: WeddingDetails;
  hasDownloaded: boolean;
}

export default function EditorClient({ sessionId, initialData, hasDownloaded }: EditorClientProps) {
  const [weddingDetails, setWeddingDetails] = useState<WeddingDetails>(initialData);
  const [isSaving, setIsSaving] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleChange = (field: keyof WeddingDetails, value: string) => {
    setWeddingDetails(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/update-template', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          weddingDetails,
        }),
      });

      if (response.ok) {
        setTimeout(() => setIsSaving(false), 500);
      }
    } catch (error) {
      console.error('Save failed:', error);
      setIsSaving(false);
    }
  };

  const copyEditLink = () => {
    const editLink = `${window.location.origin}/edit/${sessionId}`;
    navigator.clipboard.writeText(editLink);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Export successful! Your invitation is ready.');
        window.location.reload(); // Refresh to show updated download status
      } else {
        alert(data.error || 'Export failed');
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed');
    } finally {
      setIsExporting(false);
    }
  };

  // Auto-save after changes
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSave();
    }, 1000);

    return () => clearTimeout(timer);
  }, [weddingDetails]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Edit Your Invitation</h1>
              <p className="text-sm text-gray-600">
                {isSaving ? 'Saving...' : 'All changes saved'}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={copyEditLink}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                {showCopied ? 'Copied!' : 'Copy Edit Link'}
              </button>
              <button
                onClick={handleExport}
                disabled={isExporting || hasDownloaded}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isExporting ? 'Exporting...' : hasDownloaded ? 'Already Downloaded (Contact for Re-download)' : 'Export Invitation'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Editor Panel */}
          <div className="space-y-6 h-fit">
            {/* Couple Details */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Couple Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bride's Name</label>
                  <input
                    type="text"
                    value={weddingDetails.brideName}
                    onChange={(e) => handleChange('brideName', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Groom's Name</label>
                  <input
                    type="text"
                    value={weddingDetails.groomName}
                    onChange={(e) => handleChange('groomName', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Wedding Message</label>
                  <textarea
                    value={weddingDetails.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Main Wedding */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Wedding Ceremony</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={weddingDetails.weddingDate}
                      onChange={(e) => handleChange('weddingDate', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                    <input
                      type="text"
                      value={weddingDetails.weddingTime}
                      onChange={(e) => handleChange('weddingTime', e.target.value)}
                      placeholder="7:00 PM"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
                  <input
                    type="text"
                    value={weddingDetails.weddingVenue}
                    onChange={(e) => handleChange('weddingVenue', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    value={weddingDetails.weddingAddress}
                    onChange={(e) => handleChange('weddingAddress', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Mehndi */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Mehndi Ceremony</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={weddingDetails.mehndiDate || ''}
                      onChange={(e) => handleChange('mehndiDate', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                    <input
                      type="text"
                      value={weddingDetails.mehndiTime || ''}
                      onChange={(e) => handleChange('mehndiTime', e.target.value)}
                      placeholder="6:00 PM"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
                  <input
                    type="text"
                    value={weddingDetails.mehndiVenue || ''}
                    onChange={(e) => handleChange('mehndiVenue', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Haldi */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Haldi Ceremony</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={weddingDetails.haldiDate || ''}
                      onChange={(e) => handleChange('haldiDate', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                    <input
                      type="text"
                      value={weddingDetails.haldiTime || ''}
                      onChange={(e) => handleChange('haldiTime', e.target.value)}
                      placeholder="10:00 AM"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
                  <input
                    type="text"
                    value={weddingDetails.haldiVenue || ''}
                    onChange={(e) => handleChange('haldiVenue', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Cocktail */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Cocktail Party</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={weddingDetails.cocktailDate || ''}
                      onChange={(e) => handleChange('cocktailDate', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                    <input
                      type="text"
                      value={weddingDetails.cocktailTime || ''}
                      onChange={(e) => handleChange('cocktailTime', e.target.value)}
                      placeholder="8:00 PM"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
                  <input
                    type="text"
                    value={weddingDetails.cocktailVenue || ''}
                    onChange={(e) => handleChange('cocktailVenue', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Reception */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Reception</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={weddingDetails.receptionDate || ''}
                      onChange={(e) => handleChange('receptionDate', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                    <input
                      type="text"
                      value={weddingDetails.receptionTime || ''}
                      onChange={(e) => handleChange('receptionTime', e.target.value)}
                      placeholder="7:00 PM"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
                  <input
                    type="text"
                    value={weddingDetails.receptionVenue || ''}
                    onChange={(e) => handleChange('receptionVenue', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* RSVP & Contact */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">RSVP & Contact</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">RSVP Phone</label>
                  <input
                    type="text"
                    value={weddingDetails.rsvpPhone || ''}
                    onChange={(e) => handleChange('rsvpPhone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">RSVP Email</label>
                  <input
                    type="email"
                    value={weddingDetails.rsvpEmail || ''}
                    onChange={(e) => handleChange('rsvpEmail', e.target.value)}
                    placeholder="rsvp@wedding.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Text Colors */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Text Colors</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Main Text Color</label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      value={weddingDetails.textColor}
                      onChange={(e) => handleChange('textColor', e.target.value)}
                      className="w-16 h-10 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={weddingDetails.textColor}
                      onChange={(e) => handleChange('textColor', e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Accent Text Color</label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      value={weddingDetails.accentTextColor}
                      onChange={(e) => handleChange('accentTextColor', e.target.value)}
                      className="w-16 h-10 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={weddingDetails.accentTextColor}
                      onChange={(e) => handleChange('accentTextColor', e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Preview - Sticky */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Live Preview</h2>
              
              <div className="rounded-xl shadow-xl overflow-hidden aspect-[3/4] bg-gradient-to-br from-teal-400 to-teal-600">
                <div className="h-full flex items-center justify-center p-6 overflow-y-auto">
                  <div className="text-center space-y-4 text-white w-full">
                    <div className="text-xs uppercase tracking-wider opacity-90">
                      {weddingDetails.message}
                    </div>
                    
                    <div className="text-3xl font-serif" style={{ color: weddingDetails.textColor }}>
                      {weddingDetails.brideName}
                    </div>
                    
                    <div className="text-xl" style={{ color: weddingDetails.accentTextColor }}>
                      &
                    </div>
                    
                    <div className="text-3xl font-serif" style={{ color: weddingDetails.textColor }}>
                      {weddingDetails.groomName}
                    </div>
                    
                    <div className="text-2xl my-3" style={{ color: weddingDetails.accentTextColor }}>
                      ❈
                    </div>
                    
                    <div className="text-base">
                      {new Date(weddingDetails.weddingDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                    
                    <div className="text-sm opacity-90">{weddingDetails.weddingTime}</div>
                    
                    <div className="text-sm pt-2">
                      <div className="font-semibold">{weddingDetails.weddingVenue}</div>
                    </div>

                    {/* Events */}
                    <div className="mt-6 grid grid-cols-2 gap-2 text-xs">
                      {weddingDetails.mehndiDate && (
                        <div className="bg-amber-100 text-amber-900 p-2 rounded">
                          <div className="font-semibold">MEHNDI</div>
                          <div className="text-xs">{new Date(weddingDetails.mehndiDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        </div>
                      )}
                      {weddingDetails.haldiDate && (
                        <div className="bg-amber-100 text-amber-900 p-2 rounded">
                          <div className="font-semibold">HALDI</div>
                          <div className="text-xs">{new Date(weddingDetails.haldiDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        </div>
                      )}
                      {weddingDetails.cocktailDate && (
                        <div className="bg-amber-100 text-amber-900 p-2 rounded">
                          <div className="font-semibold">COCKTAIL</div>
                          <div className="text-xs">{new Date(weddingDetails.cocktailDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        </div>
                      )}
                      {weddingDetails.receptionDate && (
                        <div className="bg-amber-100 text-amber-900 p-2 rounded">
                          <div className="font-semibold">RECEPTION</div>
                          <div className="text-xs">{new Date(weddingDetails.receptionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        </div>
                      )}
                    </div>

                    {/* RSVP */}
                    {weddingDetails.rsvpPhone && (
                      <div className="text-xs pt-4 opacity-90">
                        RSVP: {weddingDetails.rsvpPhone}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
