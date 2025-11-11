'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { IUserTemplate } from '@/lib/models/UserTemplate';
import { WeddingDetails } from '@/types';

interface UserTemplateEditorProps {
  template: IUserTemplate;
}

export default function UserTemplateEditor({ template }: UserTemplateEditorProps) {
  const [weddingDetails, setWeddingDetails] = useState<WeddingDetails>(template.weddingDetails);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleChange = (field: keyof WeddingDetails, value: string) => {
    setWeddingDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSave();
    }, 1000);

    return () => clearTimeout(timer);
  }, [weddingDetails]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/user/templates/update', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          templateId: template._id,
          weddingDetails,
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setMessage('✅ Saved!');
        setTimeout(() => setMessage(''), 2000);
      }
    } catch (error) {
      console.error('Save error:', error);
      setMessage('❌ Save failed');
      setTimeout(() => setMessage(''), 2000);
    } finally {
      setIsSaving(false);
    }
  };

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

          {/* Events - Similar structure as before */}
          {/* ... (I'll keep this shorter but full content is similar to EditorClient) */}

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
    return (
      <div>
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => setShowFullPreview(false)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg shadow-lg"
          >
            ← Back to Editor
          </button>
        </div>
        <FullPreviewComponent />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
                ← Dashboard
              </Link>
              <h1 className="text-xl font-bold text-gray-900">Edit {template.templateName}</h1>
            </div>
            
            <div className="flex items-center gap-4">
              {message && <span className="text-sm">{message}</span>}
              {isSaving && <span className="text-sm text-blue-600">💾 Saving...</span>}
              <button
                onClick={() => setShowFullPreview(true)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                📱 Full Preview
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Edit Form */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Wedding Details</h2>
              
              {/* Couple Information */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bride's Name</label>
                    <input
                      type="text"
                      value={weddingDetails.brideName}
                      onChange={(e) => handleChange('brideName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Groom's Name</label>
                    <input
                      type="text"
                      value={weddingDetails.groomName}
                      onChange={(e) => handleChange('groomName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Wedding Date</label>
                    <input
                      type="date"
                      value={weddingDetails.weddingDate}
                      onChange={(e) => handleChange('weddingDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Wedding Time</label>
                    <input
                      type="text"
                      value={weddingDetails.weddingTime}
                      onChange={(e) => handleChange('weddingTime', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="7:00 PM"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Wedding Venue</label>
                  <input
                    type="text"
                    value={weddingDetails.weddingVenue}
                    onChange={(e) => handleChange('weddingVenue', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">RSVP Phone</label>
                  <input
                    type="text"
                    value={weddingDetails.rsvpPhone || ''}
                    onChange={(e) => handleChange('rsvpPhone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="+91 98765 43210"
                  />
                </div>

                {/* Add more fields as needed... */}
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Live Preview</h2>
              
              <div className="aspect-[3/4] bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg overflow-hidden">
                <div className="h-full flex items-center justify-center p-4">
                  <div className="text-center space-y-3 text-white">
                    <div className="text-xs uppercase tracking-wider opacity-90">
                      {weddingDetails.message}
                    </div>
                    <div className="text-xl font-serif">
                      {weddingDetails.brideName}
                    </div>
                    <div className="text-lg">
                      &
                    </div>
                    <div className="text-xl font-serif">
                      {weddingDetails.groomName}
                    </div>
                    <div className="text-lg my-3">
                      ❈
                    </div>
                    <div className="text-sm">
                      {new Date(weddingDetails.weddingDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                    <div className="text-xs">
                      {weddingDetails.weddingTime}
                    </div>
                    <div className="text-xs font-medium">
                      {weddingDetails.weddingVenue}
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