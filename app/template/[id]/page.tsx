import { getTemplateById } from '@/lib/templates';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import TemplatePageClient from '@/components/TemplatePageClient';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TemplatePage({ params }: PageProps) {
  const { id } = await params;
  const template = getTemplateById(id);

  if (!template) {
    notFound();
  }

  //boolean for testing template without payment 
  const BYPASS_PAYMENT_FOR_TESTING = false; // Now requires login and payment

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

            <TemplatePageClient template={template} bypassPayment={BYPASS_PAYMENT_FOR_TESTING} />
          </div>
        </div>
      </div>
    </div>
  );
}
