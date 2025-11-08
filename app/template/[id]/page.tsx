import { getTemplateById } from '@/lib/templates';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TemplatePage({ params }: PageProps) {
  const { id } = await params;
  const template = getTemplateById(id);

  if (!template) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Templates
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Template Preview */}
          <div className="sticky top-24">
            <div className="rounded-2xl shadow-2xl overflow-hidden aspect-[3/4] bg-gradient-to-br from-teal-400 to-teal-600">
              <div className="h-full flex items-center justify-center p-8">
                <div className="text-center space-y-6 text-white">
                  <div className="text-sm uppercase tracking-wider">
                    With the blessings of our families
                  </div>
                  <div className="text-5xl font-serif">
                    Bride Name
                  </div>
                  <div className="text-3xl">
                    &
                  </div>
                  <div className="text-5xl font-serif">
                    Groom Name
                  </div>
                  <div className="text-2xl my-4">
                    ❈
                  </div>
                  <div className="text-lg">
                    December 31, 2024
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-amber-100 text-amber-900 p-3 rounded-lg">
                      <div className="font-semibold">MEHNDI</div>
                      <div className="text-xs">Dec 29</div>
                    </div>
                    <div className="bg-amber-100 text-amber-900 p-3 rounded-lg">
                      <div className="font-semibold">HALDI</div>
                      <div className="text-xs">Dec 30</div>
                    </div>
                    <div className="bg-amber-100 text-amber-900 p-3 rounded-lg">
                      <div className="font-semibold">COCKTAIL</div>
                      <div className="text-xs">Dec 30</div>
                    </div>
                    <div className="bg-amber-100 text-amber-900 p-3 rounded-lg">
                      <div className="font-semibold">RECEPTION</div>
                      <div className="text-xs">Jan 1</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Template Details */}
          <div className="space-y-8">
            <div>
              <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                {template.category}
              </span>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{template.name}</h1>
              <p className="text-lg text-gray-600">{template.description}</p>
            </div>

            {/* Features */}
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

            {/* CTA Button - Links to API route that generates session */}
            <form action={`/api/generate-link`} method="POST" className="space-y-4">
              <input type="hidden" name="templateId" value={template.id} />
              <button 
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
              >
                Use This Template (Free)
              </button>
              <p className="text-sm text-gray-500 text-center">
                Get instant access to edit and customize this template
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
