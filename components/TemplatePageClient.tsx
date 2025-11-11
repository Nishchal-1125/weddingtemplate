'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import StripePaymentForm from '@/components/StripePaymentForm';
import { Template } from '@/types';

interface TemplatePageClientProps {
  template: Template;
  bypassPayment?: boolean;
}

export default function TemplatePageClient({ template, bypassPayment = false }: TemplatePageClientProps) {
  const [showPayment, setShowPayment] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isCreatingSession, setIsCreatingSession] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();

  // Check authentication status
  useEffect(() => {
    checkAuthentication();
  }, []);

  const checkAuthentication = async () => {
    try {
      const response = await fetch('/api/user/templates');
      setIsAuthenticated(response.status !== 401);
    } catch (error) {
      setIsAuthenticated(false);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const handlePaymentSuccess = (sessionId: string, editUrl: string) => {
    setSuccess(true);
    setTimeout(() => {
      router.push(editUrl);
    }, 2000);
  };

  const handlePaymentError = (errorMessage: string) => {
    setError(errorMessage);
    setTimeout(() => setError(''), 5000);
  };

  const handlePurchase = async () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    setIsCreatingSession(true);
    setError('');

    try {
      const response = await fetch('/api/user/purchase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ templateId: template.id }),
      });

      const data = await response.json();

      if (data.success) {
        setShowPayment(true);
      } else {
        setError(data.error || 'Failed to initiate purchase');
      }
    } catch (error) {
      console.error('Purchase initiation error:', error);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsCreatingSession(false);
    }
  };

  // Preview Component
  const PreviewComponent = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 flex justify-between items-center">
          <h3 className="text-xl font-bold">Preview Template</h3>
          <button 
            onClick={() => setShowPreview(false)}
            className="text-white hover:text-gray-200 text-2xl font-bold"
          >
            ×
          </button>
        </div>
        
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="bg-gradient-to-br from-orange-50 via-pink-25 to-purple-50">
            <div className="bg-gradient-to-br from-orange-100 via-pink-50 to-purple-100 min-h-screen relative">
              <div className="p-6 space-y-6">
                
                {/* Religious Header */}
                <div className="text-center space-y-3 py-4">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white shadow-lg flex items-center justify-center">
                    <img src="/images/ganesh.svg" alt="Ganesh" className="w-12 h-12" />
                  </div>
                  <div className="text-base font-bold text-orange-800">
                    श्री गणेशाय नमः
                  </div>
                  <div className="text-sm text-gray-700 italic px-4">
                    Salutations to Lord Ganesha
                  </div>
                </div>

                {/* Wedding Invitation Message */}
                <div className="text-center space-y-4">
                  <div className="text-sm uppercase tracking-wider text-gray-600 font-medium px-4">
                    With the blessings of our families
                  </div>
                  
                  {/* Couple Names */}
                  <div className="space-y-6">
                    {/* Bride */}
                    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                      <div className="text-3xl font-serif font-bold text-center text-purple-800">
                        Priya Sharma
                      </div>
                      <div className="text-sm text-gray-700 mt-2 text-center">
                        Daughter of Mr. Rajesh Sharma & Mrs. Sunita Sharma
                      </div>
                    </div>
                    
                    <div className="text-2xl font-light text-center text-purple-600">
                      &
                    </div>
                    
                    {/* Groom */}
                    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                      <div className="text-3xl font-serif font-bold text-center text-purple-800">
                        Arjun Gupta
                      </div>
                      <div className="text-sm text-gray-700 mt-2 text-center">
                        Son of Mr. Vinod Gupta & Mrs. Kavita Gupta
                      </div>
                    </div>
                  </div>
                  
                  {/* Decorative Element */}
                  <div className="text-3xl py-2 text-purple-600">
                    ❈ ❋ ❈
                  </div>
                </div>

                {/* Main Wedding Details */}
                <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 text-center space-y-3 shadow-lg">
                  <div className="text-lg font-bold text-gray-800 uppercase tracking-wider">Wedding Ceremony</div>
                  <div className="text-xl font-medium">
                    December 31, 2024
                  </div>
                  <div className="text-base text-gray-700">11:00 AM</div>
                  
                  {/* Venue */}
                  <div className="space-y-2 pt-2">
                    <div className="font-semibold text-lg text-gray-800">Grand Palace Banquet</div>
                    <div className="text-sm text-gray-600">123 Wedding Street, Delhi</div>
                    <div className="inline-flex items-center gap-1 text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      📍 View Location
                    </div>
                  </div>
                </div>

                {/* Events */}
                <div className="space-y-4">
                  <div className="text-center text-base font-bold text-gray-800 uppercase tracking-wider">
                    ✨ Ceremonies ✨
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {/* Mehndi */}
                    <div className="bg-gradient-to-r from-yellow-200 to-orange-200 rounded-2xl p-4 shadow-md">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-bold text-orange-900 text-base">🌺 MEHNDI</div>
                          <div className="text-orange-800 text-sm">Dec 29</div>
                          <div className="text-orange-700 text-sm">4:00 PM</div>
                          <div className="text-orange-800 font-medium text-sm">Sharma Residence</div>
                        </div>
                        <div className="text-orange-700 text-lg">📍</div>
                      </div>
                    </div>

                    {/* Haldi */}
                    <div className="bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-2xl p-4 shadow-md">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-bold text-yellow-900 text-base">🌻 HALDI</div>
                          <div className="text-yellow-800 text-sm">Dec 30</div>
                          <div className="text-yellow-700 text-sm">10:00 AM</div>
                          <div className="text-yellow-800 font-medium text-sm">Gupta Residence</div>
                        </div>
                        <div className="text-yellow-700 text-lg">📍</div>
                      </div>
                    </div>

                    {/* Cocktail */}
                    <div className="bg-gradient-to-r from-purple-200 to-pink-200 rounded-2xl p-4 shadow-md">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-bold text-purple-900 text-base">🍸 COCKTAIL</div>
                          <div className="text-purple-800 text-sm">Dec 30</div>
                          <div className="text-purple-700 text-sm">7:00 PM</div>
                          <div className="text-purple-800 font-medium text-sm">Hotel Taj</div>
                        </div>
                        <div className="text-purple-700 text-lg">📍</div>
                      </div>
                    </div>

                    {/* Reception */}
                    <div className="bg-gradient-to-r from-blue-200 to-indigo-200 rounded-2xl p-4 shadow-md">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-bold text-blue-900 text-base">🎉 RECEPTION</div>
                          <div className="text-blue-800 text-sm">Jan 1</div>
                          <div className="text-blue-700 text-sm">6:00 PM</div>
                          <div className="text-blue-800 font-medium text-sm">Grand Palace</div>
                        </div>
                        <div className="text-blue-700 text-lg">📍</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RSVP Section */}
                <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 text-center space-y-3 shadow-lg">
                  <div className="text-base font-bold text-gray-800 uppercase tracking-wider">
                    💌 Please RSVP 💌
                  </div>
                  <div className="text-sm text-gray-700">
                    📞 +91 98765 43210
                  </div>
                  <div className="text-sm text-gray-700">
                    ✉️ wedding@example.com
                  </div>
                </div>

                {/* Footer Decoration */}
                <div className="text-center pt-4 pb-8">
                  <div className="text-lg text-purple-600">
                    ❋ ❈ ❋ ❈ ❋
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 bg-gray-50 border-t">
          <div className="flex gap-3">
            <button 
              onClick={() => setShowPreview(false)}
              className="flex-1 py-2 px-4 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Close Preview
            </button>
            <button 
              onClick={() => {
                setShowPreview(false);
                bypassPayment ? handleBypassPayment() : setShowPayment(true);
              }}
              className="flex-1 py-2 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Start Editing
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Bypass payment for testing 
  const handleBypassPayment = async () => {
    if (isCreatingSession) return; 
    
    setIsCreatingSession(true);
    setError('');
    
    try {
      const response = await fetch('/api/create-test-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ templateId: template.id }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push(data.editUrl);
      } else {
        setError(data.error || 'Failed to create session');
      }
    } catch (error) {
      setError('Failed to create test session');
    } finally {
      setIsCreatingSession(false);
    }
  };

  return (
    <div>
      {showPreview && <PreviewComponent />}
      
      <div className="space-y-8">
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="font-semibold text-gray-900 mb-4">Editable Fields</h3>
          <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Couple names, dates & venues</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Multiple events (Mehndi, Haldi, Cocktail, Reception)</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Custom message & RSVP details</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Text color customization</span>
          </li>
        </ul>
      </div>

      {/*  Bypass Section for the payments  */}
      {bypassPayment ? (
        <div className="space-y-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <svg className="w-6 h-6 text-yellow-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="text-lg font-semibold text-yellow-900 mb-1">Testing Mode</h4>
                <p className="text-sm text-yellow-800">
                  Payment is bypassed for this template. Click below to directly access the editor.
                </p>
                <p className="text-xs text-yellow-700 mt-2">
             Remember to enable payment in production by removing the bypass flag!
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => setShowPreview(true)}
              className="flex-1 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
            >
              👀 Full Preview
            </button>
            <button
              onClick={handleBypassPayment}
              disabled={isCreatingSession}
              className="flex-1 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCreatingSession ? 'Creating...' : '✏️ Start Editing'}
            </button>
          </div>
        </div>
      ) : (
        // Normal Payment Flow
        <>
          {!showPayment ? (
            <div className="space-y-4">
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">One-Time Payment</h4>
                    <p className="text-sm text-gray-600">Complete customization access</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-purple-600">$10.99</div>
                    <div className="text-xs text-gray-500">Pay once, edit anytime</div>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Lifetime access to your template
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Edit anytime before export
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    High-quality export
                  </li>
                </ul>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPreview(true)}
                  className="flex-1 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                >
                  👀 Full Preview
                </button>
                {isCheckingAuth ? (
                  <div className="flex-1 py-4 bg-gray-400 text-white rounded-xl font-semibold text-lg text-center">
                    Loading...
                  </div>
                ) : isAuthenticated ? (
                  <button
                    onClick={handlePurchase}
                    disabled={isCreatingSession}
                    className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isCreatingSession ? '⏳ Processing...' : '💳 Buy Now $10.99'}
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] text-center"
                  >
                    🔐 Login to Buy
                  </Link>
                )}
              </div>
              
              <p className="text-xs text-center text-gray-500">
                Secure checkout powered by Stripe
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-lg">
              {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {error}
                </div>
              )}
              
              {success ? (
                <div className="py-8 text-center">
                  <div className="mb-4">
                    <svg
                      className="w-16 h-16 text-green-600 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Payment Successful! 🎉
                  </h3>
                  <p className="text-gray-600">
                    Redirecting you to edit your template...
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Complete Payment</h3>
                    <button
                      onClick={() => setShowPayment(false)}
                      className="text-sm text-gray-500 hover:text-gray-700"
                    >
                      ← Back
                    </button>
                  </div>
                  
                  <StripePaymentForm
                    templateId={template.id}
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                  />
                </>
              )}
            </div>
          )}
        </>
      )}
      </div>
    </div>
  );
}
