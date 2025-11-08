import { Template } from '@/types';

// Only one template for now - you can add more template designs later
// Each template will use the same editable fields, just different visual design
export const templates: Template[] = [
  {
    id: 'indian-wedding-1',
    name: 'Indian Wedding Invitation',
    description: 'Complete wedding invitation with multiple events - Mehndi, Haldi, Cocktail, Reception',
    category: 'Indian',
  },
];

export const getTemplateById = (id: string): Template | undefined => {
  return templates.find((template) => template.id === id);
};
