'use client';

import { useState, useEffect } from 'react';
import { WeddingDetails } from '@/types';

interface EditorClientProps {
  sessionId: string;
  initialData: WeddingDetails;
  hasExported: boolean;
  canExport: boolean;
}

export default function EditorClient({ sessionId, initialData, hasExported: initialHasExported, canExport: initialCanExport }: EditorClientProps) {
  const [weddingDetails, setWeddingDetails] = useState<WeddingDetails>(initialData);
  const [isSaving, setIsSaving] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [hasExported, setHasExported] = useState(initialHasExported);
  const [canExport, setCanExport] = useState(initialCanExport);
  const [showFullPreview, setShowFullPreview] = useState(false);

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
    if (!canExport) {
      alert('Export not allowed. You have already exported this invitation. Please contact us for additional exports.');
      return;
    }

    setIsExporting(true);
    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Export successful! Your invitation is ready.\n\nNote: This is a one-time export. Contact us for additional exports.');
        setHasExported(true);
        setCanExport(false);
      } else {
        if (data.requiresPermission) {
          alert(`${data.error}\n\nExported at: ${new Date(data.exportedAt).toLocaleString()}`);
        } else {
          alert(data.error || 'Export failed');
        }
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

  // Full Preview Component (Seamless Design)
  const FullPreviewComponent = () => (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-25 to-purple-50">
      <div className="max-w-md mx-auto bg-gradient-to-br from-orange-100 via-pink-50 to-purple-100 min-h-screen relative">
        <div className="p-6 space-y-6">
          
          {/* Religious Header */}
          {weddingDetails.hindiShloka && (
            <div className="text-center space-y-3 py-4">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white shadow-lg flex items-center justify-center">
                <img src="/images/ganesh.svg" alt="Ganesh" className="w-12 h-12" />
              </div>
              <div className="text-base font-bold text-orange-800" style={{ color: weddingDetails.accentTextColor }}>
                {weddingDetails.hindiShloka}
              </div>
              {weddingDetails.englishTranslation && (
                <div className="text-sm text-gray-700 italic px-4">
                  {weddingDetails.englishTranslation}
                </div>
              )}
            </div>
          )}

          {/* Wedding Invitation Message */}
          <div className="text-center space-y-4">
            <div className="text-sm uppercase tracking-wider text-gray-600 font-medium px-4">
              {weddingDetails.message}
            </div>
            
            {/* Couple Names with Family Info */}
            <div className="space-y-6">
              {/* Bride */}
              <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="text-3xl font-serif font-bold text-center" style={{ color: weddingDetails.textColor }}>
                  {weddingDetails.brideTitle && `${weddingDetails.brideTitle} `}{weddingDetails.brideName}
                </div>
                {(weddingDetails.brideFatherName || weddingDetails.brideMotherName) && (
                  <div className="text-sm text-gray-700 mt-2 text-center">
                    Daughter of {weddingDetails.brideFatherName && `${weddingDetails.brideFatherName}`}
                    {weddingDetails.brideFatherName && weddingDetails.brideMotherName && ' & '}
                    {weddingDetails.brideMotherName && `${weddingDetails.brideMotherName}`}
                  </div>
                )}
              </div>
              
              <div className="text-2xl font-light text-center" style={{ color: weddingDetails.accentTextColor }}>
                &
              </div>
              
              {/* Groom */}
              <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="text-3xl font-serif font-bold text-center" style={{ color: weddingDetails.textColor }}>
                  {weddingDetails.groomTitle && `${weddingDetails.groomTitle} `}{weddingDetails.groomName}
                </div>
                {(weddingDetails.groomFatherName || weddingDetails.groomMotherName) && (
                  <div className="text-sm text-gray-700 mt-2 text-center">
                    Son of {weddingDetails.groomFatherName && `${weddingDetails.groomFatherName}`}
                    {weddingDetails.groomFatherName && weddingDetails.groomMotherName && ' & '}
                    {weddingDetails.groomMotherName && `${weddingDetails.groomMotherName}`}
                  </div>
                )}
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="text-3xl py-2" style={{ color: weddingDetails.accentTextColor }}>
              ❈ ❋ ❈
            </div>
          </div>

          {/* Main Wedding Details */}
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 text-center space-y-3 shadow-lg">
            <div className="text-lg font-bold text-gray-800 uppercase tracking-wider">Wedding Ceremony</div>
            <div className="text-xl font-medium">
              {new Date(weddingDetails.weddingDate).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })}
            </div>
            <div className="text-base text-gray-700">{weddingDetails.weddingTime}</div>
            
            {/* Venue with Location Icon */}
            <div className="space-y-2 pt-2">
              <div className="font-semibold text-lg text-gray-800">{weddingDetails.weddingVenue}</div>
              {weddingDetails.weddingAddress && (
                <div className="text-sm text-gray-600">{weddingDetails.weddingAddress}</div>
              )}
              {weddingDetails.weddingLocationLink && (
                <a 
                  href={weddingDetails.weddingLocationLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1 rounded-full"
                >
                  📍 View Location
                </a>
              )}
            </div>
          </div>

          {/* Events */}
          {(weddingDetails.mehndiDate || weddingDetails.haldiDate || weddingDetails.cocktailDate || weddingDetails.receptionDate) && (
            <div className="space-y-4">
              <div className="text-center text-base font-bold text-gray-800 uppercase tracking-wider">
                ✨ Ceremonies ✨
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {/* Mehndi */}
                {weddingDetails.mehndiDate && (
                  <div className="bg-gradient-to-r from-yellow-200 to-orange-200 rounded-2xl p-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-orange-900 text-base">🌺 MEHNDI</div>
                        <div className="text-orange-800 text-sm">{new Date(weddingDetails.mehndiDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        {weddingDetails.mehndiTime && <div className="text-orange-700 text-sm">{weddingDetails.mehndiTime}</div>}
                        {weddingDetails.mehndiVenue && <div className="text-orange-800 font-medium text-sm">{weddingDetails.mehndiVenue}</div>}
                      </div>
                      {weddingDetails.mehndiLocationLink && (
                        <a href={weddingDetails.mehndiLocationLink} target="_blank" rel="noopener noreferrer" className="text-orange-700 hover:text-orange-900 text-lg">
                          📍
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Haldi */}
                {weddingDetails.haldiDate && (
                  <div className="bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-2xl p-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-yellow-900 text-base">🌻 HALDI</div>
                        <div className="text-yellow-800 text-sm">{new Date(weddingDetails.haldiDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        {weddingDetails.haldiTime && <div className="text-yellow-700 text-sm">{weddingDetails.haldiTime}</div>}
                        {weddingDetails.haldiVenue && <div className="text-yellow-800 font-medium text-sm">{weddingDetails.haldiVenue}</div>}
                      </div>
                      {weddingDetails.haldiLocationLink && (
                        <a href={weddingDetails.haldiLocationLink} target="_blank" rel="noopener noreferrer" className="text-yellow-700 hover:text-yellow-900 text-lg">
                          📍
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Cocktail */}
                {weddingDetails.cocktailDate && (
                  <div className="bg-gradient-to-r from-purple-200 to-pink-200 rounded-2xl p-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-purple-900 text-base">🍸 COCKTAIL</div>
                        <div className="text-purple-800 text-sm">{new Date(weddingDetails.cocktailDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        {weddingDetails.cocktailTime && <div className="text-purple-700 text-sm">{weddingDetails.cocktailTime}</div>}
                        {weddingDetails.cocktailVenue && <div className="text-purple-800 font-medium text-sm">{weddingDetails.cocktailVenue}</div>}
                      </div>
                      {weddingDetails.cocktailLocationLink && (
                        <a href={weddingDetails.cocktailLocationLink} target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:text-purple-900 text-lg">
                          📍
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Reception */}
                {weddingDetails.receptionDate && (
                  <div className="bg-gradient-to-r from-blue-200 to-indigo-200 rounded-2xl p-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-blue-900 text-base">🎉 RECEPTION</div>
                        <div className="text-blue-800 text-sm">{new Date(weddingDetails.receptionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                        {weddingDetails.receptionTime && <div className="text-blue-700 text-sm">{weddingDetails.receptionTime}</div>}
                        {weddingDetails.receptionVenue && <div className="text-blue-800 font-medium text-sm">{weddingDetails.receptionVenue}</div>}
                      </div>
                      {weddingDetails.receptionLocationLink && (
                        <a href={weddingDetails.receptionLocationLink} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 text-lg">
                          📍
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* RSVP Section */}
          {(weddingDetails.rsvpPhone || weddingDetails.rsvpEmail) && (
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 text-center space-y-3 shadow-lg">
              <div className="text-base font-bold text-gray-800 uppercase tracking-wider">
                💌 Please RSVP 💌
              </div>
              {weddingDetails.rsvpPhone && (
                <div className="text-sm text-gray-700">
                  📞 {weddingDetails.rsvpPhone}
                </div>
              )}
              {weddingDetails.rsvpEmail && (
                <div className="text-sm text-gray-700">
                  ✉️ {weddingDetails.rsvpEmail}
                </div>
              )}
            </div>
          )}

          {/* Footer Decoration */}
          <div className="text-center pt-4 pb-8">
            <div className="text-lg" style={{ color: weddingDetails.accentTextColor }}>
              ❋ ❈ ❋ ❈ ❋
            </div>
          </div>

        </div>
      </div>
    </div>
  );

  // Conditional rendering based on showFullPreview
  if (showFullPreview) {
    return <FullPreviewComponent />;
  }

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
                onClick={() => setShowFullPreview(!showFullPreview)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                {showFullPreview ? '← Back to Editor' : '📱 Full Preview'}
              </button>
              <button
                onClick={handleExport}
                disabled={isExporting || !canExport}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isExporting ? 'Exporting...' : !canExport ? (hasExported ? 'Already Exported (Contact for Re-export)' : 'Export Not Available') : 'Export Invitation'}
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
              
              <div className="space-y-6">
                {/* Bride Section */}
                <div className="bg-pink-50 rounded-lg p-4 space-y-4">
                  <h3 className="text-lg font-semibold text-pink-800 flex items-center gap-2">
                    👰 Bride Information
                  </h3>
                  
                  <div className="grid grid-cols-4 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                      <select
                        value={weddingDetails.brideTitle || ''}
                        onChange={(e) => handleChange('brideTitle', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="">Select</option>
                        <option value="Ms.">Ms.</option>
                        <option value="Miss">Miss</option>
                        <option value="Mrs.">Mrs.</option>
                      </select>
                    </div>
                    <div className="col-span-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Bride's Name</label>
                      <input
                        type="text"
                        value={weddingDetails.brideName}
                        onChange={(e) => handleChange('brideName', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Father's Name</label>
                      <input
                        type="text"
                        value={weddingDetails.brideFatherName || ''}
                        onChange={(e) => handleChange('brideFatherName', e.target.value)}
                        placeholder="Mr. Father Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mother's Name</label>
                      <input
                        type="text"
                        value={weddingDetails.brideMotherName || ''}
                        onChange={(e) => handleChange('brideMotherName', e.target.value)}
                        placeholder="Mrs. Mother Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Groom Section */}
                <div className="bg-blue-50 rounded-lg p-4 space-y-4">
                  <h3 className="text-lg font-semibold text-blue-800 flex items-center gap-2">
                    🤵 Groom Information
                  </h3>
                  
                  <div className="grid grid-cols-4 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                      <select
                        value={weddingDetails.groomTitle || ''}
                        onChange={(e) => handleChange('groomTitle', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="">Select</option>
                        <option value="Mr.">Mr.</option>
                        <option value="Dr.">Dr.</option>
                        <option value="Er.">Er.</option>
                        <option value="CA">CA</option>
                      </select>
                    </div>
                    <div className="col-span-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Groom's Name</label>
                      <input
                        type="text"
                        value={weddingDetails.groomName}
                        onChange={(e) => handleChange('groomName', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Father's Name</label>
                      <input
                        type="text"
                        value={weddingDetails.groomFatherName || ''}
                        onChange={(e) => handleChange('groomFatherName', e.target.value)}
                        placeholder="Mr. Father Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mother's Name</label>
                      <input
                        type="text"
                        value={weddingDetails.groomMotherName || ''}
                        onChange={(e) => handleChange('groomMotherName', e.target.value)}
                        placeholder="Mrs. Mother Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">📍 Google Maps Link</label>
                  <input
                    type="url"
                    value={weddingDetails.weddingLocationLink || ''}
                    onChange={(e) => handleChange('weddingLocationLink', e.target.value)}
                    placeholder="https://maps.google.com/search/venue+name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Copy Google Maps link for venue location</p>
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    value={weddingDetails.mehndiAddress || ''}
                    onChange={(e) => handleChange('mehndiAddress', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">📍 Location Link</label>
                  <input
                    type="url"
                    value={weddingDetails.mehndiLocationLink || ''}
                    onChange={(e) => handleChange('mehndiLocationLink', e.target.value)}
                    placeholder="https://maps.google.com/search/mehndi+venue"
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    value={weddingDetails.haldiAddress || ''}
                    onChange={(e) => handleChange('haldiAddress', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">📍 Location Link</label>
                  <input
                    type="url"
                    value={weddingDetails.haldiLocationLink || ''}
                    onChange={(e) => handleChange('haldiLocationLink', e.target.value)}
                    placeholder="https://maps.google.com/search/haldi+venue"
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    value={weddingDetails.cocktailAddress || ''}
                    onChange={(e) => handleChange('cocktailAddress', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">📍 Location Link</label>
                  <input
                    type="url"
                    value={weddingDetails.cocktailLocationLink || ''}
                    onChange={(e) => handleChange('cocktailLocationLink', e.target.value)}
                    placeholder="https://maps.google.com/search/cocktail+venue"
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    value={weddingDetails.receptionAddress || ''}
                    onChange={(e) => handleChange('receptionAddress', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">📍 Location Link</label>
                  <input
                    type="url"
                    value={weddingDetails.receptionLocationLink || ''}
                    onChange={(e) => handleChange('receptionLocationLink', e.target.value)}
                    placeholder="https://maps.google.com/search/reception+venue"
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

            {/* Religious Content */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">🕉️ Religious Content</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hindi Shloka / Verse</label>
                  <textarea
                    value={weddingDetails.hindiShloka || ''}
                    onChange={(e) => handleChange('hindiShloka', e.target.value)}
                    placeholder="गणपति बप्पा मोरया। श्री गणेशाय नमः।"
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">English Translation</label>
                  <textarea
                    value={weddingDetails.englishTranslation || ''}
                    onChange={(e) => handleChange('englishTranslation', e.target.value)}
                    placeholder="Lord Ganesha, remover of obstacles, we invoke your blessings."
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  />
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <img src="/images/ganesh.svg" alt="Ganesh" className="w-8 h-8" />
                    </div>
                    <div className="text-sm text-orange-800">
                      <div className="font-medium">🕉️ Ganesh Image</div>
                      <div className="text-xs">Static religious image (automatically included)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Live Preview */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">📱 Live Preview</h2>
              
              <div className="rounded-xl shadow-xl overflow-hidden aspect-[9/16] min-h-[700px] bg-gradient-to-br from-orange-100 via-pink-50 to-purple-100 relative">
                <div className="h-full overflow-y-auto scrollbar-hidden p-4 space-y-6" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  
                  {/* Religious Header */}
                  {weddingDetails.hindiShloka && (
                    <div className="text-center space-y-2 bg-white/20 backdrop-blur-sm rounded-lg p-3">
                      <div className="w-12 h-12 mx-auto mb-2 rounded-full overflow-hidden bg-white flex items-center justify-center">
                        <img src="/images/ganesh.svg" alt="Ganesh" className="w-8 h-8" />
                      </div>
                      <div className="text-sm font-bold text-orange-800" style={{ color: weddingDetails.accentTextColor }}>
                        {weddingDetails.hindiShloka}
                      </div>
                      {weddingDetails.englishTranslation && (
                        <div className="text-xs text-gray-700 italic">
                          {weddingDetails.englishTranslation}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Wedding Invitation Message */}
                  <div className="text-center space-y-3">
                    <div className="text-xs uppercase tracking-wider text-gray-600 font-medium">
                      {weddingDetails.message}
                    </div>
                    
                    {/* Couple Names with Family Info */}
                    <div className="space-y-4">
                      {/* Bride */}
                      <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3">
                        <div className="text-2xl font-serif font-bold" style={{ color: weddingDetails.textColor }}>
                          {weddingDetails.brideTitle && `${weddingDetails.brideTitle} `}{weddingDetails.brideName}
                        </div>
                        {(weddingDetails.brideFatherName || weddingDetails.brideMotherName) && (
                          <div className="text-xs text-gray-700 mt-1">
                            Daughter of {weddingDetails.brideFatherName && `${weddingDetails.brideFatherName}`}
                            {weddingDetails.brideFatherName && weddingDetails.brideMotherName && ' & '}
                            {weddingDetails.brideMotherName && `${weddingDetails.brideMotherName}`}
                          </div>
                        )}
                      </div>
                      
                      <div className="text-lg font-light" style={{ color: weddingDetails.accentTextColor }}>
                        &
                      </div>
                      
                      {/* Groom */}
                      <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3">
                        <div className="text-2xl font-serif font-bold" style={{ color: weddingDetails.textColor }}>
                          {weddingDetails.groomTitle && `${weddingDetails.groomTitle} `}{weddingDetails.groomName}
                        </div>
                        {(weddingDetails.groomFatherName || weddingDetails.groomMotherName) && (
                          <div className="text-xs text-gray-700 mt-1">
                            Son of {weddingDetails.groomFatherName && `${weddingDetails.groomFatherName}`}
                            {weddingDetails.groomFatherName && weddingDetails.groomMotherName && ' & '}
                            {weddingDetails.groomMotherName && `${weddingDetails.groomMotherName}`}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Decorative Element */}
                    <div className="text-2xl" style={{ color: weddingDetails.accentTextColor }}>
                      ❈ ❋ ❈
                    </div>
                  </div>

                  {/* Main Wedding Details */}
                  <div className="bg-white/30 backdrop-blur-sm rounded-lg p-4 text-center space-y-2">
                    <div className="text-sm font-bold text-gray-800">WEDDING CEREMONY</div>
                    <div className="text-base font-medium">
                      {new Date(weddingDetails.weddingDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                    <div className="text-sm text-gray-700">{weddingDetails.weddingTime}</div>
                    
                    {/* Venue with Location Icon */}
                    <div className="space-y-1">
                      <div className="font-semibold text-gray-800">{weddingDetails.weddingVenue}</div>
                      {weddingDetails.weddingAddress && (
                        <div className="text-xs text-gray-600">{weddingDetails.weddingAddress}</div>
                      )}
                      {weddingDetails.weddingLocationLink && (
                        <a 
                          href={weddingDetails.weddingLocationLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 mt-1"
                        >
                          📍 View Location
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Events Grid */}
                  {(weddingDetails.mehndiDate || weddingDetails.haldiDate || weddingDetails.cocktailDate || weddingDetails.receptionDate) && (
                    <div className="space-y-3">
                      <div className="text-center text-sm font-bold text-gray-800 uppercase tracking-wider">
                        ✨ Ceremonies ✨
                      </div>
                      
                      <div className="grid grid-cols-1 gap-3">
                        {/* Mehndi */}
                        {weddingDetails.mehndiDate && (
                          <div className="bg-gradient-to-r from-yellow-200 to-orange-200 rounded-lg p-3 text-xs">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-bold text-orange-900">🌺 MEHNDI</div>
                                <div className="text-orange-800">{new Date(weddingDetails.mehndiDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                                {weddingDetails.mehndiTime && <div className="text-orange-700">{weddingDetails.mehndiTime}</div>}
                                {weddingDetails.mehndiVenue && <div className="text-orange-800 font-medium">{weddingDetails.mehndiVenue}</div>}
                              </div>
                              {weddingDetails.mehndiLocationLink && (
                                <a href={weddingDetails.mehndiLocationLink} target="_blank" rel="noopener noreferrer" className="text-orange-700 hover:text-orange-900">
                                  📍
                                </a>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Haldi */}
                        {weddingDetails.haldiDate && (
                          <div className="bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-lg p-3 text-xs">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-bold text-yellow-900">🌻 HALDI</div>
                                <div className="text-yellow-800">{new Date(weddingDetails.haldiDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                                {weddingDetails.haldiTime && <div className="text-yellow-700">{weddingDetails.haldiTime}</div>}
                                {weddingDetails.haldiVenue && <div className="text-yellow-800 font-medium">{weddingDetails.haldiVenue}</div>}
                              </div>
                              {weddingDetails.haldiLocationLink && (
                                <a href={weddingDetails.haldiLocationLink} target="_blank" rel="noopener noreferrer" className="text-yellow-700 hover:text-yellow-900">
                                  📍
                                </a>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Cocktail */}
                        {weddingDetails.cocktailDate && (
                          <div className="bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg p-3 text-xs">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-bold text-purple-900">🍸 COCKTAIL</div>
                                <div className="text-purple-800">{new Date(weddingDetails.cocktailDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                                {weddingDetails.cocktailTime && <div className="text-purple-700">{weddingDetails.cocktailTime}</div>}
                                {weddingDetails.cocktailVenue && <div className="text-purple-800 font-medium">{weddingDetails.cocktailVenue}</div>}
                              </div>
                              {weddingDetails.cocktailLocationLink && (
                                <a href={weddingDetails.cocktailLocationLink} target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:text-purple-900">
                                  📍
                                </a>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Reception */}
                        {weddingDetails.receptionDate && (
                          <div className="bg-gradient-to-r from-blue-200 to-indigo-200 rounded-lg p-3 text-xs">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-bold text-blue-900">🎉 RECEPTION</div>
                                <div className="text-blue-800">{new Date(weddingDetails.receptionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                                {weddingDetails.receptionTime && <div className="text-blue-700">{weddingDetails.receptionTime}</div>}
                                {weddingDetails.receptionVenue && <div className="text-blue-800 font-medium">{weddingDetails.receptionVenue}</div>}
                              </div>
                              {weddingDetails.receptionLocationLink && (
                                <a href={weddingDetails.receptionLocationLink} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900">
                                  📍
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* RSVP Section */}
                  {(weddingDetails.rsvpPhone || weddingDetails.rsvpEmail) && (
                    <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4 text-center space-y-2">
                      <div className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                        💌 Please RSVP 💌
                      </div>
                      {weddingDetails.rsvpPhone && (
                        <div className="text-xs text-gray-700">
                          📞 {weddingDetails.rsvpPhone}
                        </div>
                      )}
                      {weddingDetails.rsvpEmail && (
                        <div className="text-xs text-gray-700">
                          ✉️ {weddingDetails.rsvpEmail}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Footer Decoration */}
                  <div className="text-center">
                    <div className="text-sm" style={{ color: weddingDetails.accentTextColor }}>
                      ❋ ❈ ❋ ❈ ❋
                    </div>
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
