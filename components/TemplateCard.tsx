import { Template } from '@/types';
import Link from 'next/link';

interface TemplateCardProps {
  template: Template;
}

export default function TemplateCard({ template }: TemplateCardProps) {
  return (
    <Link 
      href={`/template/${template.id}`}
      className="group block rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-white"
    >
      <div className="relative aspect-[3/4] bg-gradient-to-br from-teal-400 to-teal-600">
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="text-center space-y-4 text-white">
            <div className="text-sm uppercase tracking-wider opacity-90">
              We Invite
            </div>
            <div className="text-4xl font-serif">
              Wedding
            </div>
            <div className="text-2xl">
              ❈
            </div>
            <div className="text-sm opacity-90">
              Preview Template
            </div>
            <div className="mt-8 grid grid-cols-2 gap-2 text-xs">
              <div className="bg-amber-100 text-amber-900 p-2 rounded">MEHNDI</div>
              <div className="bg-amber-100 text-amber-900 p-2 rounded">HALDI</div>
              <div className="bg-amber-100 text-amber-900 p-2 rounded">COCKTAIL</div>
              <div className="bg-amber-100 text-amber-900 p-2 rounded">RECEPTION</div>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>
      
      <div className="p-5 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg text-gray-900">{template.name}</h3>
          <span className="text-xs px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
            {template.category}
          </span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2">{template.description}</p>
      </div>
    </Link>
  );
}
