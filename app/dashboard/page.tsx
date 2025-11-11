'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface UserTemplate {
  _id: string;
  templateId: string;
  templateName: string;
  weddingDetails: any;
  purchasedAt: string;
  lastModified: string;
  isExported: boolean;
  shareableLink?: string;
}

export default function DashboardPage() {
  const [templates, setTemplates] = useState<UserTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchUserTemplates();
  }, []);

  const fetchUserTemplates = async () => {
    try {
      const response = await fetch('/api/user/templates');
      const data = await response.json();

      if (data.success) {
        setTemplates(data.templates);
      } else {
        setError('Failed to fetch templates');
      }
    } catch (error) {
      console.error('Fetch templates error:', error);
      setError('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleGenerateShareLink = async (templateId: string) => {
    try {
      const response = await fetch('/api/user/templates/share', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ templateId }),
      });

      const data = await response.json();
      
      if (data.success) {
        setTemplates(prev => 
          prev.map(t => 
            t._id === templateId 
              ? { ...t, shareableLink: data.shareableLink.replace('/invitation/', ''), isExported: true }
              : t
          )
        );
        
        // Copy link to clipboard
        navigator.clipboard.writeText(data.fullUrl);
        alert('Share link generated and copied to clipboard!');
      } else {
        alert('Failed to generate share link');
      }
    } catch (error) {
      console.error('Generate share link error:', error);
      alert('Something went wrong');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Browse Templates
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">{templates.length}</div>
            <div className="text-gray-600">Total Templates</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {templates.filter(t => t.isExported).length}
            </div>
            <div className="text-gray-600">Shared Invitations</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {templates.filter(t => !t.isExported).length}
            </div>
            <div className="text-gray-600">Draft Invitations</div>
          </div>
        </div>

        {/* Templates */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Your Wedding Invitations</h2>
            <Link
              href="/"
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              + Buy New Template
            </Link>
          </div>

          {templates.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">💌</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No invitations yet</h3>
              <p className="text-gray-600 mb-6">Create your first beautiful wedding invitation</p>
              <Link
                href="/"
                className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all"
              >
                Browse Templates
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template) => (
                <div key={template._id} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                  <div className="aspect-[3/4] bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg mb-4 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="text-center text-white space-y-2">
                        <div className="text-xs uppercase tracking-wider opacity-90">
                          {template.weddingDetails.message}
                        </div>
                        <div className="text-lg font-serif">
                          {template.weddingDetails.brideName}
                        </div>
                        <div className="text-sm">&</div>
                        <div className="text-lg font-serif">
                          {template.weddingDetails.groomName}
                        </div>
                        <div className="text-sm">
                          {formatDate(template.weddingDetails.weddingDate)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{template.templateName}</h3>
                      <p className="text-sm text-gray-600">
                        Purchased {formatDate(template.purchasedAt)}
                      </p>
                      {template.isExported && (
                        <p className="text-xs text-green-600 font-medium">✓ Shared</p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={`/edit/${template._id}`}
                        className="flex-1 py-2 px-3 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors text-center"
                      >
                        ✏️ Edit
                      </Link>
                      
                      {template.shareableLink ? (
                        <Link
                          href={`/invitation/${template.shareableLink}`}
                          className="flex-1 py-2 px-3 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors text-center"
                        >
                          👀 View
                        </Link>
                      ) : (
                        <button
                          onClick={() => handleGenerateShareLink(template._id)}
                          className="flex-1 py-2 px-3 bg-purple-500 text-white text-sm rounded-lg hover:bg-purple-600 transition-colors"
                        >
                          📤 Share
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}